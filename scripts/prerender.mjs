import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { renderHome, renderStory } from '../.ssr/entry-server.js'

const templatePath = new URL('../dist/index.html', import.meta.url)
const template = await readFile(templatePath, 'utf8')
const rootPlaceholder = '<div id="root"></div>'

if (!template.includes(rootPlaceholder)) {
  throw new Error('Unable to find the app root in the production HTML.')
}

function applyPage(html, { title, description, canonical, body }) {
  return html
    .replace(rootPlaceholder, `<div id="root">${body}</div>`)
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${description}" />`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${canonical}" />`,
    )
    .replace(
      /<meta property="og:url" content="[^"]*" \/>/,
      `<meta property="og:url" content="${canonical}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${title}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${description}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${title}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${description}" />`,
    )
    .replace(
      /"url": "https:\/\/householdstudio.com\/"/,
      `"url": "${canonical}"`,
    )
    .replace(
      /"description": "Your household is more than a calendar\.[^"]*"/,
      `"description": "${description}"`,
    )
}

const homeHtml = applyPage(template, {
  title: 'Household | Family Organizer &amp; Care for Aging Parents',
  description:
    'One calm place for family life. Household helps adult children and families coordinate care for aging parents, shared responsibilities, documents and plans.',
  canonical: 'https://householdstudio.com/',
  body: renderHome(),
})

const storyHtml = applyPage(template, {
  title: 'Our Story — household',
  description:
    'How Household began in Vero Beach: one calm place for family life, care for aging parents, and arriving prepared.',
  canonical: 'https://householdstudio.com/our-story',
  body: renderStory(),
})

await writeFile(templatePath, homeHtml)

const storyDir = new URL('../dist/our-story/', import.meta.url)
await mkdir(storyDir, { recursive: true })
await writeFile(new URL('index.html', storyDir), storyHtml)
await writeFile(new URL('../dist/our-story.html', import.meta.url), storyHtml)
