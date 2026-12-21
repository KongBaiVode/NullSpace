import DefaultTheme from 'vitepress/theme'
import CategoryArchive from './components/CategoryArchive.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('CategoryArchive', CategoryArchive)
  }
}
