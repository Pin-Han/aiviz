/**
 * Post-build prerender.
 *
 * The SPA sets its <meta> tags from JavaScript, which real browsers run and
 * social crawlers (Facebook, LINE, Twitter, Slack) do not. Every shared blog
 * link therefore rendered the generic homepage card.
 *
 * This writes one static HTML file per blog post — the same SPA shell with the
 * head rewritten and the article itself in <div id="root"> — so crawlers that
 * do not run JavaScript (GPTBot, ClaudeBot, PerplexityBot, social previews) get
 * the real title, tags and text. vercel.json rewrites /blog/:slug to these
 * files; the SPA still boots and replaces the static markup.
 *
 * It also generates dist/sitemap.xml and the "## Blog posts" section of
 * dist/llms.txt from the posts, so neither goes stale when a post is added.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import fm from 'front-matter'
import { marked } from 'marked'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const DIST = join(ROOT, 'dist')
const POSTS_DIR = join(ROOT, 'src/blog/posts')
const SITE = 'https://ai-vision-check-pink.vercel.app'

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/** Replace the content="" of a <meta> matched by attr/value, leaving the rest alone. */
function setMeta(html, attr, name, value) {
  const re = new RegExp(`(<meta ${attr}="${name}" content=")[^"]*(")`)
  if (!re.test(html)) throw new Error(`prerender: no <meta ${attr}="${name}"> in index.html`)
  return html.replace(re, `$1${esc(value)}$2`)
}

function setTitle(html, value) {
  return html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(value)}</title>`)
}

function setCanonical(html, url) {
  return html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(url)}$2`)
}

function setHreflang(html, hreflang, url) {
  const re = new RegExp(`(<link rel="alternate" hreflang="${hreflang}" href=")[^"]*(")`)
  return html.replace(re, `$1${esc(url)}$2`)
}

function setHtmlLang(html, lang) {
  return html.replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
}

function injectJsonLd(html, obj) {
  const block = `    <script type="application/ld+json">\n${JSON.stringify(obj, null, 2)}\n    </script>\n  </head>`
  return html.replace('</head>', block)
}

// --- Load posts (same slug convention as src/blog/posts.ts) ---
const posts = readdirSync(POSTS_DIR)
  .filter((f) => f.endsWith('.md'))
  .map((file) => {
    const slug = file.replace(/\.md$/, '')
    const { attributes, body } = fm(readFileSync(join(POSTS_DIR, file), 'utf-8'))
    return {
      slug,
      baseSlug: slug.replace(/\.(zh-TW|en)$/, ''),
      ...attributes,
      updated: attributes.updated ?? attributes.date,
      html: marked.parse(body, { async: false }),
    }
  })
  .sort((a, b) => (b.date > a.date ? 1 : -1))

/** Put static markup inside <div id="root">, replacing the homepage placeholder. */
function setRoot(html, inner) {
  const re = /(<div id="root">)[\s\S]*?(<\/div>\s*<noscript>)/
  if (!re.test(html)) throw new Error('prerender: could not find <div id="root"> before <noscript>')
  return html.replace(re, (_, open, close) => `${open}\n${inner}\n    ${close}`)
}

const WRAP = 'max-width:720px;margin:0 auto;padding:48px 16px;font-family:system-ui,sans-serif;line-height:1.7;color:#1c1917'

function postBody(post) {
  const isZh = post.lang === 'zh-TW'
  const related = posts
    .filter((p) => p.lang === post.lang && p.slug !== post.slug)
    .slice(0, 4)
    .map((p) => `<li><a href="/blog/${p.slug}">${esc(p.title)}</a></li>`)
    .join('')
  return `      <article style="${WRAP}">
        <p><a href="/blog">${isZh ? 'AIViz 部落格' : 'AIViz Blog'}</a></p>
        <h1>${esc(post.title)}</h1>
        <p><time datetime="${esc(post.date)}">${esc(post.date)}</time></p>
${post.html}
        <p><a href="/">${isZh ? '免費檢測你的商品頁能不能被 AI 搜尋找到' : 'Check if AI search can find your product page — free'}</a></p>
        ${related ? `<h2>${isZh ? '更多文章' : 'More posts'}</h2><ul>${related}</ul>` : ''}
      </article>`
}

function indexBody() {
  const section = (lang, heading) =>
    `<h2>${heading}</h2><ul>${posts
      .filter((p) => p.lang === lang)
      .map((p) => `<li><a href="/blog/${p.slug}">${esc(p.title)}</a> <time datetime="${esc(p.date)}">${esc(p.date)}</time><br>${esc(p.description)}</li>`)
      .join('')}</ul>`
  return `      <main style="${WRAP}">
        <h1>AIViz Blog</h1>
        ${section('zh-TW', '中文文章')}
        ${section('en', 'English posts')}
      </main>`
}

const shell = readFileSync(join(DIST, 'index.html'), 'utf-8')

function renderPost(post) {
  const url = `${SITE}/blog/${post.slug}`
  const alt = posts.find((p) => p.baseSlug === post.baseSlug && p.slug !== post.slug)
  const isZh = post.lang === 'zh-TW'

  let html = shell
  html = setHtmlLang(html, post.lang)
  html = setTitle(html, `${post.title} — AIViz Blog`)
  html = setMeta(html, 'name', 'description', post.description)
  html = setCanonical(html, url)

  // hreflang: point each locale at its own version, x-default at English
  const zhUrl = isZh ? url : alt ? `${SITE}/blog/${alt.slug}` : url
  const enUrl = isZh ? (alt ? `${SITE}/blog/${alt.slug}` : url) : url
  html = setHreflang(html, 'zh-TW', zhUrl)
  html = setHreflang(html, 'en', enUrl)
  html = setHreflang(html, 'x-default', enUrl)

  html = setMeta(html, 'property', 'og:type', 'article')
  html = setMeta(html, 'property', 'og:title', post.title)
  html = setMeta(html, 'property', 'og:description', post.description)
  html = setMeta(html, 'property', 'og:url', url)
  html = setMeta(html, 'property', 'og:locale', isZh ? 'zh_TW' : 'en_US')
  html = setMeta(html, 'property', 'og:locale:alternate', isZh ? 'en_US' : 'zh_TW')
  html = setMeta(html, 'property', 'og:image:alt', post.title)

  html = setMeta(html, 'name', 'twitter:title', post.title)
  html = setMeta(html, 'name', 'twitter:description', post.description)
  html = setMeta(html, 'name', 'twitter:image:alt', post.title)

  html = injectJsonLd(html, {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated,
    inLanguage: post.lang,
    keywords: (post.tags ?? []).join(', '),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: { '@type': 'Organization', name: 'AIViz', url: SITE },
    publisher: { '@type': 'Organization', name: 'AIViz', url: SITE },
    image: `${SITE}/og-image.png`,
  })

  html = setRoot(html, postBody(post))
  return html
}

function renderBlogIndex() {
  const url = `${SITE}/blog`
  const title = 'Blog — AIViz'
  const description =
    '關於 AI 搜尋可見度、結構化資料與 GEO 的實作筆記，寫給經營電商的人。Notes on AI search visibility, structured data and GEO for e-commerce.'

  let html = shell
  html = setTitle(html, title)
  html = setMeta(html, 'name', 'description', description)
  html = setCanonical(html, url)
  html = setHreflang(html, 'zh-TW', url)
  html = setHreflang(html, 'en', url)
  html = setHreflang(html, 'x-default', url)
  html = setMeta(html, 'property', 'og:title', title)
  html = setMeta(html, 'property', 'og:description', description)
  html = setMeta(html, 'property', 'og:url', url)
  html = setMeta(html, 'name', 'twitter:title', title)
  html = setMeta(html, 'name', 'twitter:description', description)
  html = setRoot(html, indexBody())
  return html
}

function renderSitemap() {
  const latest = posts.map((p) => p.updated).sort().at(-1)
  const entry = (loc, lastmod, alts = []) =>
    `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n` +
    alts.map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}" />\n`).join('') +
    `  </url>`
  const urls = [
    entry(`${SITE}/`, latest),
    entry(`${SITE}/about`, '2026-07-19'),
    entry(`${SITE}/blog`, latest),
    ...posts.map((p) => {
      const alt = posts.find((q) => q.baseSlug === p.baseSlug && q.slug !== p.slug)
      const alts = [[p.lang, `${SITE}/blog/${p.slug}`]]
      if (alt) alts.push([alt.lang, `${SITE}/blog/${alt.slug}`])
      return entry(`${SITE}/blog/${p.slug}`, p.updated, alts)
    }),
  ]
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
}

function renderLlmsTxt() {
  const src = readFileSync(join(DIST, 'llms.txt'), 'utf-8')
  const list = posts
    .map((p) => `- [${p.title}](${SITE}/blog/${p.slug}) (${p.lang}, ${p.date}) — ${p.description}`)
    .join('\n')
  const re = /## Blog posts\n[\s\S]*?(?=\n## )/
  if (!re.test(src)) throw new Error('prerender: no "## Blog posts" section in llms.txt')
  return src.replace(re, `## Blog posts\n\n${list}\n`)
}

mkdirSync(join(DIST, 'blog'), { recursive: true })
writeFileSync(join(DIST, 'blog.html'), renderBlogIndex())

for (const post of posts) {
  writeFileSync(join(DIST, 'blog', `${post.slug}.html`), renderPost(post))
}

writeFileSync(join(DIST, 'sitemap.xml'), renderSitemap())
writeFileSync(join(DIST, 'llms.txt'), renderLlmsTxt())

console.log(`prerendered ${posts.length} blog posts + blog index, sitemap.xml, llms.txt`)
