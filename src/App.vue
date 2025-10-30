<template>
  <div class="app">
    <main class="gem-puzzle-page">
      <div class="gem-puzzle-page__panel">
        <BackgroundSelect v-model="imageUrl" />
        <ButtonNumbers @click="imageUrl = null" />
        <BackgroundInput @input="handleBackgroundInput" />
      </div>

      <GemPuzzle :imageUrl="imageUrl" />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
  data: () => ({
    imageUrl: null
  }),

  methods: {
    handleBackgroundInput(clientImage) {
      if (typeof clientImage === 'string') {
        this.imageUrl = clientImage
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.app {
  display: flex;
  flex-direction: column;

  height: 100%;
}
.gem-puzzle-page {
  display: flex;
  align-items: center;
  flex-direction: column;

  padding: var(--page-padding);

  gap: var(--page-gap);

  @media (min-width: 1280px) {
    --page-padding: 56px;
    --page-gap: 40px;
  }
  @media (max-width: 1279px) AND (min-width: 1024px) {
    --page-padding: 32px;
    --page-gap: 32px;
  }
  @media (max-width: 1023px) AND (min-width: 768px) {
    --page-padding: 16px;
    --page-gap: 24px;
  }
  @media (max-width: 767px) AND (min-width: 8px) {
    --page-padding: 12px;
    --page-gap: 20px;
  }

  &__panel {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;

    width: 216px;
  }
}
</style>
