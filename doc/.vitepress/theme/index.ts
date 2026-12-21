import DefaultTheme from 'vitepress/theme'
import CategoryArchive from './components/CategoryArchive.vue'
import Layout from './Layout.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('CategoryArchive', CategoryArchive)
  }
}
