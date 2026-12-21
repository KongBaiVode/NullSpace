<script setup lang="ts">
import { data as categories } from '../../../posts.data'
import CategoryGroup from './CategoryGroup.vue'
</script>

<template>
  <div class="category-archive">
    <CategoryGroup
      v-for="category in categories"
      :key="category.path"
      :category="category"
      :depth="0"
    />
  </div>
</template>
