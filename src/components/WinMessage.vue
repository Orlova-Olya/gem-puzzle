<template>
  <div class="win-message">
    <div class="win-message__decor left"></div>
    <div class="win-message__text-block">Победа!</div>
    <div class="win-message__decor right"></div>
  </div>
</template>

<style lang="scss">
.win-message {
  display: flex;

  &__decor {
    flex-shrink: 0;
    width: 28px;
    background: var(--blue);

    &.left {
      margin-right: -1px;
      clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, calc(100% - 1px) 50%);
    }
    &.right {
      margin-left: -1px;
      clip-path: polygon(0 0, 100% 0, 1px 50%, 100% 100%, 0 100%);
    }
  }
  &__text-block {
    text-align: center;
    word-break: keep-all;
    flex-grow: 1;
    background: var(--blue);
    padding: 0 16px 4px;
    color: gold;
    text-shadow: 1px 1px 1px red;
    font-weight: bold;

    font-size: 52px;
  }
}
</style>
