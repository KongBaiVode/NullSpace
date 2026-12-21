<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'

interface ImagePreview {
  src: string
  alt: string
}

const preview = ref<ImagePreview | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
const route = useRoute()

function openPreview(image: HTMLImageElement) {
  const src = image.currentSrc || image.src
  if (!src) return

  preview.value = {
    src,
    alt: image.alt || '图片预览'
  }
  document.documentElement.classList.add('image-lightbox-open')
  void nextTick(() => closeButton.value?.focus())
}

function closePreview() {
  preview.value = null
  document.documentElement.classList.remove('image-lightbox-open')
}

function handleDocumentClick(event: MouseEvent) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey
  ) {
    return
  }

  const target = event.target
  if (!(target instanceof HTMLImageElement) || !target.closest('.vp-doc')) {
    return
  }

  event.preventDefault()
  openPreview(target)
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closePreview()
}

watch(
  () => route.path,
  () => closePreview()
)

onMounted(() => {
  document.addEventListener('click', handleDocumentClick)
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleDocumentClick)
  window.removeEventListener('keydown', handleKeydown)
  document.documentElement.classList.remove('image-lightbox-open')
})
</script>

<template>
  <Teleport to="body">
    <Transition name="image-lightbox">
      <div
        v-if="preview"
        class="image-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="图片预览"
        @click="closePreview"
      >
        <button
          ref="closeButton"
          type="button"
          class="image-lightbox-close"
          aria-label="关闭图片预览"
          @click.stop="closePreview"
        >
          ×
        </button>
        <figure class="image-lightbox-figure">
          <img
            class="image-lightbox-image"
            :src="preview.src"
            :alt="preview.alt"
          />
          <figcaption v-if="preview.alt" class="image-lightbox-caption">
            {{ preview.alt }}
          </figcaption>
        </figure>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
:global(html.image-lightbox-open) {
  overflow: hidden;
}

:global(.vp-doc img) {
  cursor: zoom-in;
}

.image-lightbox {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(0, 0, 0, 0.88);
  backdrop-filter: blur(6px);
  cursor: zoom-out;
}

.image-lightbox-figure {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  max-width: 96vw;
  max-height: 94vh;
  margin: 0;
}

.image-lightbox-image {
  display: block;
  width: auto;
  height: auto;
  max-width: 94vw;
  max-height: calc(94vh - 56px);
  border-radius: 8px;
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.55);
  object-fit: contain;
}

.image-lightbox-caption {
  max-width: min(860px, 90vw);
  padding: 6px 12px;
  border-radius: 6px;
  background: rgba(20, 20, 24, 0.78);
  color: rgba(255, 255, 255, 0.88);
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
}

.image-lightbox-close {
  position: fixed;
  top: 18px;
  right: 20px;
  display: grid;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 999px;
  background: rgba(24, 24, 28, 0.82);
  color: #fff;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
  place-items: center;
  transition:
    background 0.2s ease,
    border-color 0.2s ease;
}

.image-lightbox-close:hover,
.image-lightbox-close:focus-visible {
  border-color: rgba(255, 255, 255, 0.6);
  background: rgba(60, 60, 68, 0.92);
  outline: none;
}

.image-lightbox-enter-active,
.image-lightbox-leave-active {
  transition: opacity 0.2s ease;
}

.image-lightbox-enter-from,
.image-lightbox-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .image-lightbox {
    padding: 12px;
  }

  .image-lightbox-image {
    max-width: 96vw;
    max-height: calc(94vh - 72px);
  }

  .image-lightbox-caption {
    font-size: 13px;
  }
}
</style>
