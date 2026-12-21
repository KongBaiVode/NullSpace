// 主题装配
// .vitepress/config.mts
import { defineConfig } from 'vitepress'
import {
  SITE_TITLE,
  SITE_DESCRIPTION,
  SITE_URL,
  SITE_AUTHOR,
  BASE,
  GITHUB_REPO
} from './constants'
import { nav, sidebar } from './nav'

function getPageUrl(relativePath: string): string {
  let route = relativePath.replace(/\\/g, '/').replace(/\.md$/, '')
  route = route.replace(/(^|\/)index$/, '$1')
  return new URL(route, new URL(BASE, SITE_URL)).href
}

const siteUrl = new URL(BASE, SITE_URL).href
const socialImage = new URL(`${BASE}favicon.jpg`, SITE_URL).href

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  base: BASE,
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: siteUrl
  },
  head: [
    ['link', { rel: 'icon', href: `${BASE}favicon.jpg` }],
    ['meta', { name: 'author', content: SITE_AUTHOR }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_TITLE }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'theme-color', content: '#1b1b1f' }]
  ],
  transformHead({ pageData, title, description }) {
    const pageUrl = getPageUrl(pageData.relativePath)
    const pageTitle = title || SITE_TITLE
    const pageDescription = description || SITE_DESCRIPTION

    return [
      ['link', { rel: 'canonical', href: pageUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { property: 'og:url', content: pageUrl }],
      ['meta', { property: 'og:image', content: socialImage }],
      ['meta', { property: 'og:image:alt', content: `${SITE_TITLE} 图标` }],
      ['meta', { name: 'twitter:card', content: 'summary' }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDescription }],
      ['meta', { name: 'twitter:image', content: socialImage }]
    ]
  },
  themeConfig: {
    nav,
    outline: { level: [2, 3], label: '本页目录' },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            displayDetails: '显示详细结果',
            resetButtonTitle: '清除搜索',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有找到相关结果',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
              selectKeyAriaLabel: '回车键',
              navigateUpKeyAriaLabel: '向上箭头',
              navigateDownKeyAriaLabel: '向下箭头',
              closeKeyAriaLabel: 'Esc 键'
            }
          }
        }
      }
    },
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
    skipToContentLabel: '跳转到正文',
    langMenuLabel: '切换语言',
    notFound: {
      title: '页面未找到',
      quote: '你访问的页面不存在，或者已经被移动。',
      linkLabel: '返回首页',
      linkText: '返回首页'
    },
    sidebar,
    socialLinks: GITHUB_REPO
      ? [{ icon: 'github', link: GITHUB_REPO }]
      : []
  }
})
