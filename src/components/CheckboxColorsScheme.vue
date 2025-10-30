<template>
  <label
    title="Изменить цветовую схему"
    class="checkbox-colors-scheme"
    :class="{
      default: !modelValue,
      disabled: disabled
    }"
    :style="{
      '--color-default': 'orangered',
      '--color-wrong': 'red',
      '--color-right': 'green'
    }"
  >
    <input
      :value="modelValue"
      type="checkbox"
      :disabled="disabled"
      class="checkbox-colors-scheme__input"
      @change="$emit('update:modelValue', !this.modelValue)"
    />
  </label>
</template>

<script>
export default {
  name: 'CheckboxColorsScheme',
  props: {
    modelValue: {
      type: Boolean,
      required: true
    },
    disabled: {
      type: Boolean,
      required: true
    }
  }
}
</script>

<style lang="scss">
.checkbox-colors-scheme {
  position: relative;

  overflow: hidden;

  width: 36px;
  height: 36px;

  cursor: pointer;
  transition-duration: 150ms;
  transform: rotate(45deg);

  border: 2.5px solid var(--blue);
  border-radius: 2.5px 50% 50%;
  background: color-mix(in srgb, var(--color-default), var(--color-mix));

  &.disabled {
    opacity: 0.5;
  }

  &:hover:not(.disabled) {
    border-color: var(--blue_middle);
  }

  &::before {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;

    content: '';
    transition-duration: 150ms;

    opacity: 1;
    background: linear-gradient(
      color-mix(in srgb, var(--color-right), var(--color-mix)) 50%,
      color-mix(in srgb, var(--color-wrong), var(--color-mix)) 50%
    );
  }
  &.default::before {
    opacity: 0;
  }

  &__input {
    position: absolute;
    z-index: -1;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;

    pointer-events: none;

    opacity: 0;
  }
}
</style>
