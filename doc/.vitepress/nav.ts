// nav 和 sidebar 的导出
// .vitepress/nav.ts
import type { DefaultTheme } from 'vitepress'
import { generateSidebar } from './utils'

export const nav = [
  { text: '首页', link: '/' },
  { text: '文章', link: '/posts/' },
  { text: '关于', link: '/about' }
] satisfies DefaultTheme.NavItem[]

export const sidebar = generateSidebar()
