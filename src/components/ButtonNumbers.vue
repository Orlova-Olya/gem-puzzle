<template>
  <button title="Цифры" class="numbers-button">
    <div class="numbers-button__number">1</div>
    <div class="numbers-button__number">2</div>
    <div class="numbers-button__number">3</div>
    <div class="numbers-button__circle"></div>
  </button>
</template>

<style lang="scss" scoped>
.numbers-button {
  display: flex;
  flex-wrap: wrap;

  width: calc(2 * var(--num-items-side-lenght) + var(--gap));

  border: none;
  background: none;

  gap: var(--gap);
  --gap: 3px;
  --num-items-side-lenght: 24px;
  --fill: var(--blue);

  @media (hover: hover) {
    &:hover {
      --fill: var(--blue_middle);
    }
  }

  &__number {
    display: flex;
    align-items: center;
    justify-content: center;

    width: var(--num-items-side-lenght);
    height: var(--num-items-side-lenght);
    padding-bottom: 2.5px;

    color: var(--fill);
    border: 4px solid var(--fill);
    border-radius: 10%;

    font-size: 20px;
    font-weight: bold;
    line-height: 50%;

    &:nth-child(3) {
      padding-bottom: 5px;
    }
  }
  &__circle {
    width: var(--num-items-side-lenght);
    height: var(--num-items-side-lenght);

    border: 4px solid var(--fill);
    border-radius: 50%;
    background-image: linear-gradient(
      135deg,
      transparent calc(50% - 2px),
      var(--fill) calc(50% - 2px) calc(50% + 2px),
      transparent calc(50% + 2px)
    );
  }
}
</style>
