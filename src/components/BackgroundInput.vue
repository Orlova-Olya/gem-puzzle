<template>
  <label title="Добавить своё изображение" class="background-input">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="background-input__icon"
    >
      <path d="M21 11v8a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h8" />
      <path d="M8.5 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
      <path d="M21 15l-5-5L5 21" />
      <path d="M19 2v6" />
      <path d="M22 5h-6" />
    </svg>
    <input type="file" accept="image/x-png,image/jpeg" @input="handleInput" class="background-input__input" />
  </label>
</template>

<script>
export default {
  name: 'BackgroundInput',
  methods: {
    handleInput(event) {
      const reader = new FileReader()
      reader.readAsDataURL(event.target.files[0])
      reader.onload = event => {
        this.$emit('input', event.target.result)
      }
    }
  }
}
</script>

<style lang="scss">
.background-input {
  display: block;

  cursor: pointer;

  --icon-color: var(--blue);

  @media (hover: hover) {
    &:hover {
      --icon-color: var(--blue_middle);
    }
  }
  &__icon {
    display: block;

    transition-duration: 150ms;

    stroke: var(--icon-color);
  }
  &__input {
    display: none;
  }
}
</style>
