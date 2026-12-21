// 主题装配
// .vitepress/config.mts
import { defineConfig } from 'vitepress'
import { SITE_TITLE, SITE_DESCRIPTION, BASE, GITHUB_REPO } from './constants'
import { nav, sidebar } from './nav'

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  base: BASE,
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', href: `${BASE}favicon.jpg` }]
  ],
  themeConfig: {
    nav,
    outline: { level: [2, 3], label: '本页目录' },
    search: { provider: 'local' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    sidebar,
    socialLinks: GITHUB_REPO
      ? [{ icon: 'github', link: GITHUB_REPO }]
      : []
  }
})
