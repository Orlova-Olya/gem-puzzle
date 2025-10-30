<template>
  <div class="puzzle-parts-setting">
    <button
      title="+1 ряд"
      :disabled="partsY >= maxPartsNum"
      class="puzzle-parts-setting__parts-button"
      @click="$emit('update:partsY', this.partsY + 1)"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="puzzle-parts-setting__sign-icon" fill="none">
        <path
          xmlns="http://www.w3.org/2000/svg"
          d="M 7 15 a 1 1 0 1 0 2 0 v -6 h 6 a 1 1 0 1 0 0 -2 h -6 V 1 a 1 1 0 1 0 -2 0 v 6 H 1 a 1 1 0 0 0 0 2 h 6 v 6 z"
          class="puzzle-parts-setting__sign-icon-path"
        />
      </svg>
    </button>
    <button
      title="-1 столбец"
      :disabled="partsX <= minPartsNum"
      class="puzzle-parts-setting__parts-button"
      @click="$emit('update:partsX', this.partsX - 1)"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 2" fill="none" class="puzzle-parts-setting__sign-icon">
        <path d="M 7 2 h 8 a 1 1 0 1 0 0 -2 H 1 a 1 1 0 0 0 0 2 z" class="puzzle-parts-setting__sign-icon-path" />
      </svg>
    </button>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" fill="none" class="puzzle-parts-setting__parts-icon">
      <path
        d="M 4.9023 20.0664 L 15.5898 20.0664 C 18.5663 20.0664 20.0663 18.5664 20.0663 15.4727 L 20.0663 4.9961 C 20.0663 1.9023 18.5663 0.4258 15.5898 0.4258 L 4.9023 0.4258 C 1.9257 0.4258 0.4257 1.9023 0.4257 4.9961 L 0.4257 15.4727 C 0.4257 18.5664 1.9257 20.0664 4.9023 20.0664 Z M 28.4335 20.0664 L 39.0976 20.0664 C 42.0976 20.0664 43.5743 18.5664 43.5743 15.4727 L 43.5743 4.9961 C 43.5743 1.9023 42.0976 0.4258 39.0976 0.4258 L 28.4335 0.4258 C 25.457 0.4258 23.957 1.9023 23.957 4.9961 L 23.957 15.4727 C 23.957 18.5664 25.457 20.0664 28.4335 20.0664 Z Z Z M 4.9023 43.5742 L 15.5898 43.5742 C 18.5663 43.5742 20.0663 42.0977 20.0663 39.0039 L 20.0663 28.5039 C 20.0663 25.4336 18.5663 23.9336 15.5898 23.9336 L 4.9023 23.9336 C 1.9257 23.9336 0.4257 25.4336 0.4257 28.5039 L 0.4257 39.0039 C 0.4257 42.0977 1.9257 43.5742 4.9023 43.5742 Z M 28.4335 43.5742 L 39.0976 43.5742 C 42.0976 43.5742 43.5743 42.0977 43.5743 39.0039 L 43.5743 28.5039 C 43.5743 25.4336 42.0976 23.9336 39.0976 23.9336 L 28.4335 23.9336 C 25.457 23.9336 23.957 25.4336 23.957 28.5039 L 23.957 39.0039 C 23.957 42.0977 25.457 43.5742 28.4335 43.5742 Z Z M 28.4804 40.2695 C 27.6601 40.2695 27.2617 39.8477 27.2617 39.0039 L 27.2617 28.5274 C 27.2617 27.6602 27.6601 27.2383 28.4804 27.2383 L 39.0742 27.2383 C 39.871 27.2383 40.2695 27.6602 40.2695 28.5274 L 40.2695 39.0039 C 40.2695 39.8477 39.871 40.2695 39.0742 40.2695 Z"
      />
    </svg>
    <button
      title="+1 столбец"
      :disabled="partsX >= maxPartsNum"
      class="puzzle-parts-setting__parts-button"
      @click="$emit('update:partsX', this.partsX + 1)"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" class="puzzle-parts-setting__sign-icon">
        <path
          d="M 7 15 a 1 1 0 1 0 2 0 v -6 h 6 a 1 1 0 1 0 0 -2 h -6 V 1 a 1 1 0 1 0 -2 0 v 6 H 1 a 1 1 0 0 0 0 2 h 6 v 6 z"
          class="puzzle-parts-setting__sign-icon-path"
        />
      </svg>
    </button>
    <button
      title="-1 ряд"
      :disabled="partsY <= minPartsNum"
      class="puzzle-parts-setting__parts-button"
      @click="$emit('update:partsY', this.partsY - 1)"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 2" fill="none" class="puzzle-parts-setting__sign-icon">
        <path d="M 7 2 h 8 a 1 1 0 1 0 0 -2 H 1 a 1 1 0 0 0 0 2 z" class="puzzle-parts-setting__sign-icon-path" />
      </svg>
    </button>
  </div>
</template>

<script>
export default {
  name: 'PuzzlePartsSetting',
  props: {
    partsX: {
      type: Number,
      default: null
    },
    partsY: {
      type: Number,
      default: null
    }
  },
  data: () => ({
    minPartsNum: 3,
    maxPartsNum: 10
  }),

  methods: {
    partsNumberChange(changeX, changeY) {
      if (changeX !== 0) {
        this.$emit('update:partsX', this.partsX + +changeX)
      } else {
        this.$emit('update:partsY', this.partsY + +changeY)
      }
    }
  }
}
</script>

<style lang="scss">
.puzzle-parts-setting {
  display: flex;
  align-items: center;
  flex-wrap: wrap;

  width: var(--block-width);

  column-gap: var(--column-gap);
  row-gap: var(--row-gap);
  --parts-icon-width: 24px;
  --block-width: calc(2 * var(--parts-button-side-length) + 2 * var(--column-gap) + var(--parts-icon-width));
  --parts-button-side-length: 28px;

  @media (min-width: 1024px) {
    --column-gap: 8px;
    --row-gap: 4px;
  }
  @media (max-width: 1023px) {
    --column-gap: 4px;
    --row-gap: 0;
  }

  &__parts-button {
    display: flex;
    align-items: center;
    justify-content: center;

    width: var(--parts-button-side-length);
    height: var(--parts-button-side-length);

    transition-duration: 150ms;

    border: none;
    border-radius: 50%;
    background: none;

    &:not(:disabled) {
      --icon-color: var(--blue);
    }
    &:hover:not(:disabled) {
      background: var(--blue_surer-light);

      --icon-color: var(--blue_middle);
    }
    &:disabled {
      --icon-color: var(--blue_light);
    }

    &:first-child,
    &:last-child {
      margin: 0 calc((var(--block-width) - var(--parts-button-side-length)) / 2);
    }
  }
  &__sign-icon {
    display: block;

    width: calc(var(--parts-button-side-length) - 8px);
  }
  &__sign-icon-path {
    fill: var(--icon-color);
  }
  &__parts-icon {
    width: var(--parts-icon-width);

    fill: var(--blue);
  }
}
</style>
