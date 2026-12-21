import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { DefaultTheme } from 'vitepress'
import { categories, type CategoryDefinition } from './categories'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const postsRoot = path.resolve(__dirname, '..', 'posts')

export interface ArchiveArticle {
  title: string
  link: string
}

export interface ArchiveCategory {
  text: string
  path: string
  description?: string
  articles: ArchiveArticle[]
  children: ArchiveCategory[]
  articleCount: number
}

interface CatalogArticle extends ArchiveArticle {
  filename: string
  order: number
}

/** 根据分类清单和实际 Markdown 文件生成文章目录树 */
export function buildCategoryTree(
  definitions: CategoryDefinition[] = categories
): ArchiveCategory[] {
  return definitions.map(buildCategoryNode)
}

/** 为每个大类生成独立侧边栏，子分类默认折叠 */
export function generateSidebar(): DefaultTheme.Sidebar {
  const sidebar: Record<string, DefaultTheme.SidebarItem[]> = {}

  for (const category of buildCategoryTree()) {
    sidebar[`${category.path}/`] = [
      {
        text: category.text,
        collapsed: false,
        items: toSidebarItems(category)
      }
    ]
  }

  return sidebar
}

function buildCategoryNode(definition: CategoryDefinition): ArchiveCategory {
  const directory = path.resolve(postsRoot, definition.directory)
  const routePath = `/posts/${toPosix(definition.directory)}`
  const children = (definition.children ?? []).map(buildCategoryNode)
  const articles = readArticles(directory, routePath)
  const articleCount =
    articles.length + children.reduce((total, child) => total + child.articleCount, 0)

  return {
    text: definition.text,
    path: routePath,
    description: definition.description,
    articles,
    children,
    articleCount
  }
}

function readArticles(directory: string, routePath: string): ArchiveArticle[] {
  if (!fs.existsSync(directory)) return []

  return fs
    .readdirSync(directory, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'index.md'
    )
    .map((entry): CatalogArticle => {
      const content = fs.readFileSync(path.join(directory, entry.name), 'utf-8')
      const name = entry.name.replace(/\.md$/, '')

      return {
        title: extractTitle(content) ?? name,
        link: `${routePath}/${name}`,
        filename: entry.name,
        order: extractOrder(content, name)
      }
    })
    .sort(
      (a, b) =>
        a.order - b.order ||
        a.filename.localeCompare(b.filename, 'zh-CN', { numeric: true })
    )
    .map(({ title, link }) => ({ title, link }))
}

function toSidebarItems(category: ArchiveCategory): DefaultTheme.SidebarItem[] {
  return [
    ...category.articles.map(({ title, link }) => ({ text: title, link })),
    ...category.children.map((child) => ({
      text: child.text,
      collapsed: true,
      items: toSidebarItems(child)
    }))
  ]
}

function extractTitle(content: string): string | null {
  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (frontmatter) {
    const title = frontmatter[1].match(
      /^title:\s*["']?(.+?)["']?\s*$/m
    )
    if (title) return title[1].trim()
  }

  const h1 = content.match(/^#\s+(.+)$/m)
  return h1?.[1].trim() ?? null
}

function extractOrder(content: string, name: string): number {
  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (frontmatter) {
    const order = frontmatter[1].match(/^order:\s*(\d+)\s*$/m)
    if (order) return Number(order[1])
  }

  const filenameOrder = name.match(/^(\d+)(?:[.\-_、\s]|$)/)
  return filenameOrder ? Number(filenameOrder[1]) : Number.MAX_SAFE_INTEGER
}

function toPosix(value: string): string {
  return value.split(path.sep).join('/')
}
