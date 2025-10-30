<template>
  <div class="input-background">
    <button title="Выбрать картинку" class="input-background__button" @click="openModal">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="input-background__button-icon"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    </button>

    <dialog ref="modal" class="input-background__modal" @click.self="closeModal">
      <div>
        <button
          title="Закрыть окно"
          class="input-background__button input-background__modal-button"
          @click="closeModal"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            class="input-background__button-icon"
          >
            <path d="M19,19,5,5M19,5,5,19" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
          </svg>
        </button>
        <ul class="input-background__list" :style="{ '--items-count': backgrounds.length }">
          <li v-for="(background, index) of backgrounds" :key="index" class="input-background__item">
            <button
              :title="'Выбрать картинку ' + background.title"
              class="input-background__background-button"
              :class="{ current: background.imageUrl === modelValue }"
              @click="setBackgroundImage(background.imageUrl)"
            >
              <img :src="background.imageUrl" :alt="background.title" class="input-background__background-image" />
            </button>
          </li>
        </ul>
      </div>
    </dialog>
  </div>
</template>

<script>
export default {
  name: 'BackgroundSelect',

  props: {
    modelValue: {
      type: String,
      default: null
    }
  },

  data: () => ({
    backgrounds: [
      { imageUrl: 'Karlson.jpg', title: 'Карлсон' },
      { imageUrl: 'Karlson2.jpg', title: 'Карлсон' },
      { imageUrl: 'Vovka.jpg', title: 'Вовка В Тридевятом Царстве' },
      { imageUrl: 'Nu-pogodi.jpg', title: 'Ну погоди!' },
      { imageUrl: 'Vinni.jpg', title: 'Винни пух' },
      { imageUrl: 'Cheburashka.jpg', title: 'Чебурашка' },
      { imageUrl: 'Snow-queen.jpg', title: 'Снежная королева' },
      { imageUrl: 'Bambi.jpg', title: 'Бэмби' },
      { imageUrl: 'Lolo.jpg', title: 'Приключения пингвиненка Лоло' },
      { imageUrl: 'Boniface.jpg', title: 'Каникулы Бонифация' },
      { imageUrl: 'The-Bremen-Town-Musicians.jpg', title: 'Бременские музыканты' },
      { imageUrl: 'Alionka.jpg', title: 'Алёнка' }
    ]
  }),

  methods: {
    openModal() {
      this.$refs.modal.showModal()
    },
    closeModal() {
      this.$refs.modal.close()
    },

    setBackgroundImage(imageUrl) {
      this.$emit('update:modelValue', imageUrl)
      this.closeModal()
    }
  }
}
</script>

<style lang="scss">
.input-background {
  &__button {
    display: flex;
    align-items: center;
    align-self: center;
    justify-content: center;

    transition-duration: 300ms;

    border: none;
    background: none;

    --icon-color: var(--blue);

    @media (hover: hover) {
      &:hover {
        --icon-color: var(--blue_middle);
      }
    }
  }
  &__button-icon {
    transition-duration: 150ms;

    stroke: var(--icon-color);
  }

  &__modal {
    margin: auto;
    padding: 16px;

    border: var(--modal-border-width) solid var(--blue);
    border-radius: 8px;

    --max-items-in-row: 4;
    --background-item-side-length: 90px;
    --background-items-gap: 12px;
    --modal-padding: 16px;
    --modal-border-width: 2px;
  }
  &__modal-button {
    margin: 0 auto 20px;
  }
  &__modal-button:not(:hover) &__button-icon {
    scale: 0.9;
  }

  &__list {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;

    max-width: calc(
      var(--max-items-in-row) * var(--background-item-side-length) + (var(--max-items-in-row) - 1) *
        var(--background-items-gap)
    );

    list-style: none;

    gap: var(--background-items-gap);
  }

  &__item {
    width: var(--background-item-side-length);
    height: var(--background-item-side-length);
  }
  &__background-button {
    display: flex;
    overflow: hidden;
    align-items: center;
    justify-content: center;

    width: 100%;
    height: 100%;

    transition-duration: 150ms;

    border: 2px solid var(--blue);
    border-radius: 8px;
    background: none;

    font-size: 20px;

    @media (hover: hover) {
      &:hover {
        transform: scale(1.125);
      }
    }
    &.current {
      transform: scale(1.125);

      border-color: var(--blue_middle);
    }
  }
  &__background-image {
    width: 100%;
    height: 100%;

    object-fit: cover;
  }
}
</style>
