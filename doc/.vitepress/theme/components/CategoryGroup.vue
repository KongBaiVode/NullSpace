<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import type { ArchiveCategory } from '../../../posts.data'

const props = defineProps<{
  category: ArchiveCategory
  depth: number
}>()

const isEmpty = computed(() => props.category.articleCount === 0)
const populatedChildren = computed(() =>
  props.category.children.filter((child) => child.articleCount > 0)
)
const plannedChildren = computed(() =>
  props.category.children.map((child) => child.text)
)
</script>

<template>
  <details class="category-group" :class="{ 'is-top': depth === 0 }">
    <summary class="category-summary">
      <span class="category-arrow" aria-hidden="true">›</span>
      <span class="category-title">{{ category.text }}</span>
      <span class="category-count" :class="{ 'is-building': isEmpty }">
        {{ isEmpty ? '建设中' : `${category.articleCount} 篇` }}
      </span>
    </summary>

    <div class="category-body">
      <p v-if="depth === 0 && category.description" class="category-description">
        {{ category.description }}
      </p>

      <ul v-if="category.articles.length" class="article-list">
        <li v-for="article in category.articles" :key="article.link">
          <a :href="withBase(article.link)">{{ article.title }}</a>
        </li>
      </ul>

      <div v-if="!isEmpty && populatedChildren.length" class="subcategories">
        <CategoryGroup
          v-for="child in populatedChildren"
          :key="child.path"
          :category="child"
          :depth="depth + 1"
        />
      </div>

      <div v-if="isEmpty && depth === 0" class="coming-soon">
        <p class="empty-state">内容正在整理，敬请期待。</p>
        <div v-if="plannedChildren.length" class="planned-tags">
          <span
            v-for="child in plannedChildren"
            :key="child"
            class="planned-tag"
          >
            {{ child }}
          </span>
        </div>
      </div>

      <p v-else-if="isEmpty" class="empty-state">内容整理中</p>
    </div>
  </details>
</template>

<style scoped>
.category-archive {
  display: grid;
  gap: 16px;
  margin-top: 28px;
}

.category-group {
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}

.category-group.is-top {
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
}

.category-summary {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  color: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: 600;
  user-select: none;
  cursor: pointer;
  list-style: none;
}

.category-group.is-top > .category-summary {
  padding: 17px 20px;
  font-size: 18px;
}

.category-summary::-webkit-details-marker {
  display: none;
}

.category-summary:hover .category-title {
  color: var(--vp-c-brand-1);
}

.category-arrow {
  display: inline-block;
  width: 14px;
  color: var(--vp-c-text-2);
  font-size: 22px;
  font-weight: 400;
  line-height: 1;
  text-align: center;
  transition: transform 0.2s ease;
}

.category-group[open] > .category-summary .category-arrow {
  transform: rotate(90deg);
}

.category-title {
  transition: color 0.2s ease;
}

.category-count {
  margin-left: auto;
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 500;
}

.category-count.is-building {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.category-body {
  padding: 0 14px 14px 38px;
}

.category-group.is-top > .category-body {
  padding: 0 20px 20px 44px;
}

.category-description {
  margin: 0 0 14px;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.7;
}

.article-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.article-list li {
  margin: 0;
}

.article-list a {
  display: block;
  padding: 9px 12px;
  border: 1px solid transparent;
  border-radius: 7px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
  line-height: 1.45;
  text-decoration: none;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;
}

.article-list a:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.subcategories {
  display: grid;
  gap: 8px;
  margin-top: 12px;
}

.category-group:not(.is-top) .subcategories {
  margin-top: 0;
}

.empty-state {
  margin: 0;
  color: var(--vp-c-text-3);
  font-size: 13px;
  line-height: 1.6;
}

.coming-soon {
  display: grid;
  gap: 10px;
}

.planned-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.planned-tag {
  padding: 3px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.6;
}

@media (max-width: 640px) {
  .article-list {
    grid-template-columns: 1fr;
  }

  .category-group.is-top > .category-summary {
    padding: 15px 16px;
  }

  .category-group.is-top > .category-body {
    padding: 0 14px 16px 26px;
  }
}
</style>
