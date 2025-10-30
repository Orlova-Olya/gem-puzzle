<template>
  <button title="Перемешать" class="shuffle-button" :style="{ rotate: rotate + 'deg' }" @click="rotate -= 180">
    <svg xmlns="http://www.w3.org/2000/svg" height="36" viewBox="0 0 17 20" fill="none" class="shuffle-button__icon">
      <path
        d="M 10.5 14 H 15.5 V 19 M 6.5 6 H 1.5 V 1 M 15.9176 7.0034 C 15.3569 5.6157 14.4181 4.413 13.208 3.5322 C 11.9979 2.6514 10.5652 2.1275 9.0723 2.0205 C 7.5794 1.9135 6.0861 2.2274 4.7627 2.9266 C 3.4393 3.6258 2.3388 4.6825 1.5859 5.9761 M 1.082 12.9971 C 1.6427 14.3848 2.5815 15.5874 3.7916 16.4682 C 5.0017 17.3491 6.4359 17.8723 7.9288 17.9793 C 9.4217 18.0863 10.9138 17.7725 12.2371 17.0732 C 13.5605 16.374 14.6603 15.3175 15.4131 14.0239"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="shuffle-button__icon-path"
      />
    </svg>
  </button>
</template>

<script>
export default {
  data: () => ({
    rotate: 0
  })
}
</script>

<style lang="scss">
.shuffle-button {
  --icon-color: var(--blue);

  align-self: center;

  border: none;
  background: none;
  transition-duration: 300ms;

  width: 36px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (hover: hover) {
    &:hover {
      --icon-color: var(--blue_middle);
      transform: rotate(-45deg);
    }
  }

  &__icon {
    display: block;
  }
  &__icon-path {
    transition-duration: 150ms;

    stroke: var(--icon-color);
  }
}
</style>
