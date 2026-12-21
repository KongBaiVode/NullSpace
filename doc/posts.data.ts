import { buildCategoryTree } from './.vitepress/utils'

export type { ArchiveArticle, ArchiveCategory } from './.vitepress/utils'

export default {
  watch: ['./posts/**/*.md'],
  load() {
    return buildCategoryTree()
  }
}
