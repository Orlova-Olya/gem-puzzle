<template>
  <div class="gem-puzzle">
    <div class="gem-puzzle__panel">
      <div class="gem-puzzle__setting-item-container">
        <CheckboxColorsScheme v-model="isDefaultColors" :disabled="imageUrl !== null" />
      </div>

      <PuzzlePartsSetting v-model:partsX="partsX" v-model:partsY="partsY" />

      <div class="gem-puzzle__setting-item-container">
        <ShuffleButton @click="shuffle" />
      </div>
    </div>

    <div
      class="gem-puzzle__puzzle-container"
      :class="isImage ? 'image' : 'numbers'"
      :style="{
        'background-image': this.imageUrl ? `url('${this.imageUrl}')` : 'unset',
        '--puzzle-border-width': puzzleBorderWidth + 'px'
      }"
    >
      <ul class="gem-puzzle__puzzle" :class="{ correct: isCorrect }" :style="puzzleStyle">
        <li
          v-for="number in partsNumber - 1"
          :key="number"
          class="gem-puzzle__puzzle-item"
          :class="isImage ? 'image' : 'numbers'"
          :style="setItemStyle(number)"
        >
          <button
            v-if="itemsOrder.indexOf(number) === itemsOrder.indexOf(partsNumber) - partsX"
            :disabled="isCorrect"
            class="gem-puzzle__move-button"
            @click="moveItem(-partsX)"
          >
            <span class="gem-puzzle__puzzle-item-number">{{ number }}</span>
          </button>
          <button
            v-else-if="itemsOrder.indexOf(number) === itemsOrder.indexOf(partsNumber) + 1"
            :disabled="isCorrect"
            class="gem-puzzle__move-button"
            @click="moveItem(1)"
          >
            <span class="gem-puzzle__puzzle-item-number">{{ number }}</span>
          </button>
          <button
            v-else-if="itemsOrder.indexOf(number) === itemsOrder.indexOf(partsNumber) + partsX"
            :disabled="isCorrect"
            class="gem-puzzle__move-button"
            @click="moveItem(partsX)"
          >
            <span class="gem-puzzle__puzzle-item-number">{{ number }}</span>
          </button>
          <button
            v-else-if="itemsOrder.indexOf(number) === itemsOrder.indexOf(partsNumber) - 1"
            :disabled="isCorrect"
            class="gem-puzzle__move-button"
            @click="moveItem(-1)"
          >
            <span class="gem-puzzle__puzzle-item-number">{{ number }}</span>
          </button>
          <span v-else class="gem-puzzle__puzzle-item-number">{{ number }}</span>
        </li>
      </ul>
    </div>

    <div class="gem-puzzle__bottom-container">
      <WinMessage v-if="isCorrect" />
      <button v-else class="gem-puzzle__button" title="Собрать" @click="setInRightOrder">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="48"
          width="48"
          viewBox="0 0 256 256.3"
          class="gem-puzzle__assemble-icon"
        >
          <path
            d="M243.2,1.4H11.5c-6,0-10.8,4.8-10.8,10.8v231.9c0,6,4.8,10.8,10.8,10.8h231.7c6,0,10.8-4.8,10.8-10.8V12.2  C254,6.2,249.2,1.4,243.2,1.4z M242,127.9h-30.2c-9.4-1.7-16.1-15.1-8.9-20.9c6.5-4.8,10.8-12.5,10.8-21.1  c0-14.4-11.5-25.9-25.9-25.9s-25.9,11.5-25.9,25.9c0,8.6,4.3,16.3,10.8,21.1c7.2,6,0.5,19.7-9.6,20.9h-35.8V92.1v-0.5  c0-9.8-13.7-17-19.4-10.1c-4.3,6-11.5,10.1-19.4,10.1c-13.2,0-24-10.8-24-24s10.8-24,24-24c8.2,0,15.1,4.1,19.4,10.1  c5.8,7,19.4-0.5,19.4-9.8V13.4H242V127.9z M12.7,128.4h30c9.4,1.7,16.1,15.1,8.9,20.9c-6.5,4.8-10.8,12.5-10.8,21.1  c0,14.4,11.5,25.9,25.9,25.9s25.9-11.5,25.9-25.9c0-8.6-4.3-16.3-10.8-21.1c-7.2-6-0.5-19.9,9.6-20.9h35.8v35.8v0.5  c0,9.8,13.7,17,19.4,10.1c4.3-6,11.5-10.1,19.4-10.1c13.2,0,24,10.8,24,24s-10.8,24-24,24c-8.2,0-15.1-4.1-19.4-10.1  c-5.8-7-19.4,0.5-19.4,9.8v30.5H12.7V128.4z"
          />
        </svg>
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GemPuzzle',
  props: {
    imageUrl: {
      type: String,
      default: null
    }
  },
  data: () => ({
    partsX: 4,
    partsY: 4,

    aspectRatio: 1,

    itemsOrder: [],

    isDefaultColors: true,
    colors: { default: 'orangered', wrong: 'red', right: 'green' },

    maxWidth: 0,
    maxHeight: 0,
    puzzleBorderWidth: 8
  }),
  watch: {
    imageUrl() {
      this.setPuzzle()
    },
    partsX() {
      this.setPuzzle()
    },
    partsY() {
      this.setPuzzle()
    }
  },

  computed: {
    partsNumber() {
      return this.partsX * this.partsY
    },
    isImage() {
      return this.imageUrl !== null
    },
    puzzleStyle() {
      const maxWidth = this.partsX * 100 < this.maxWidth ? this.partsX * 100 : this.maxWidth
      const maxHeight = this.partsY * 100 < this.maxHeight ? this.partsY * 100 : this.maxHeight
      const widthFromHeight = maxHeight * this.aspectRatio < maxWidth ? maxHeight * this.aspectRatio : maxWidth
      let width = maxWidth < widthFromHeight ? maxWidth : widthFromHeight
      const height = width / this.aspectRatio
      const fontSize = height / this.partsY / 3 + 'px'
      return {
        width: width + 'px',
        height: height + 'px',
        fontSize: fontSize
      }
    },
    buttonsList() {
      if (this.isCorrect) return []

      const emptyIndex = this.itemsOrder.indexOf(this.partsNumber)
      return [
        { side: 'top', moveTo: -this.partsX, enable: emptyIndex > this.partsX - 1 },
        { side: 'right', moveTo: 1, enable: (emptyIndex + 1) % this.partsX !== 0 },
        { side: 'bottom', moveTo: this.partsX, enable: emptyIndex < this.itemsOrder.length - this.partsX },
        { side: 'left', moveTo: -1, enable: (emptyIndex + this.partsX) % this.partsX !== 0 }
      ]
    },
    isCorrect() {
      return this.itemsOrder.every((order, index) => order === this.partsNumber || order === index + 1)
    }
  },
  methods: {
    shuffle() {
      let shuffledNumbers = []
      let inve = 0 //число инверсий
      do {
        shuffledNumbers = Array.from({ length: this.partsNumber - 1 }, (_, i) => i + 1).sort(() => {
          return 0.5 - Math.random()
        })
        shuffledNumbers = [...shuffledNumbers, this.partsNumber]

        inve = 0
        for (let i = 0; i < this.partsNumber - 1; i++) {
          for (let j = i + 1; j < this.partsNumber; j++) {
            inve += shuffledNumbers[i] > shuffledNumbers[j] ? 1 : 0
          }
        }
      } while (inve % 2 === 1)
      this.itemsOrder = shuffledNumbers
    },
    setAspectRatio() {
      if (!this.isImage) return (this.aspectRatio = this.partsX / this.partsY)

      const image = new Image()
      image.src = this.imageUrl
      image.onload = () => {
        this.aspectRatio = image.width / image.height
      }
    },
    setInRightOrder() {
      this.itemsOrder = Array.from({ length: this.partsNumber }, (_, i) => i + 1)
    },
    setItemStyle(number) {
      const index = this.itemsOrder.indexOf(number)
      if (this.isImage) {
        return {
          top: Math.floor(index / this.partsX) * (100 / this.partsY) + '%',
          left: Math.floor(index % this.partsX) * (100 / this.partsX) + '%',
          width: 100 / this.partsX + '%',
          height: 100 / this.partsY + '%',
          backgroundSize: `calc(100% * ${this.partsX}) calc(100% * ${this.partsY})`,
          backgroundPositionX: (100 / (this.partsX - 1)) * ((number - 1) % this.partsX) + '%',
          backgroundPositionY: (100 / (this.partsY - 1)) * Math.floor((number - 1) / this.partsX) + '%',
          backgroundImage: number !== this.partsNumber || this.isCorrect ? `url('${this.imageUrl}')` : 'none'
        }
      }
      return {
        top: Math.floor(index / this.partsX) * (100 / this.partsY) + '%',
        left: Math.floor(index % this.partsX) * (100 / this.partsX) + '%',
        width: 100 / this.partsX + '%',
        height: 100 / this.partsY + '%',
        '--color': this.getItemColor(number, index)
      }
    },
    getItemColor(number, index) {
      if (number === this.partsNumber) return 'transparent'
      if (this.isDefaultColors) return this.colors.default
      return number - 1 !== index ? this.colors.wrong : this.colors.right
    },

    moveItem(moveTo) {
      const emptyIndex = this.itemsOrder.indexOf(this.partsNumber)
      this.itemsOrder[emptyIndex] = this.itemsOrder[emptyIndex + moveTo]
      this.itemsOrder[emptyIndex + moveTo] = this.partsNumber
    },

    setWindowProperties(event = null) {
      const padding = parseFloat(window.getComputedStyle(document.querySelector('main')).paddingLeft)
      const screenWidth = event ? event.target.screen.width : window.innerWidth
      const screenHeight = event ? event.target.screen.height : window.innerHeight
      this.maxWidth = screenWidth - 2 * padding - 2 * this.puzzleBorderWidth
      this.maxHeight = screenHeight - 2 * padding - 2 * this.puzzleBorderWidth
    },

    setPuzzle() {
      this.shuffle()
      this.setAspectRatio()
    },
    handleResize() {
      this.setAspectRatio()

      this.setWindowProperties()
    }
  },

  mounted() {
    this.setPuzzle()

    this.setWindowProperties()
    window.addEventListener('resize', this.handleResize)
  },
  destroyed() {
    window.removeEventListener('resize', this.handleResize)
  }
}
</script>

<style lang="scss">
.gem-puzzle {
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;

  --color-mix: var(--white);

  &__panel {
    display: flex;
    align-items: center;
    justify-content: space-between;

    width: 208px;
  }

  &__setting-item-container {
    display: flex;
    justify-content: center;

    width: 40px;
  }

  &__button {
    align-self: center;

    border: none;
    background: none;

    &:not(:hover) {
      --icon-color: var(--blue);
    }
    &:hover {
      --icon-color: var(--blue_middle);
    }
  }
  &__button-icon-path {
    transition-duration: 150ms;

    stroke: var(--icon-color);
  }

  &__bottom-container {
    display: flex;
    align-items: center;

    min-height: 65px;
  }
  &__assemble-icon {
    display: block;

    transition-duration: 150ms;

    fill: var(--icon-color);
  }

  &__puzzle-container {
    margin: 12px 0 8px;

    border: var(--puzzle-border-width) solid var(--blue);
    border-radius: calc(var(--items-border-radius) + var(--puzzle-border-width));
    background-size: 100% 100%;

    &.numbers {
      @media (min-width: 768px) {
        --items-border-radius: 12px;
      }
      @media (max-width: 767px) {
        --items-border-radius: 8px;
      }
    }
    &.image {
      @media (min-width: 768px) {
        --items-border-radius: 0;
      }
      @media (max-width: 767px) {
        --items-border-radius: 0;
      }
    }
  }
  &__puzzle {
    position: relative;

    display: flex;
    overflow: hidden;
    flex-wrap: wrap;

    box-sizing: content-box;

    list-style: none;

    transition: all 0s;

    border-radius: var(--items-border-radius);
    background: var(--blue_surer-light);

    --item-move-duration: 300ms;

    &.correct {
      transition-delay: var(--item-move-duration);
      transition-duration: 300ms;

      background: transparent;
    }

    &-item {
      position: absolute;

      display: flex;
      align-items: center;
      justify-content: center;

      user-select: none;
      transition-duration: var(--item-move-duration);

      border-radius: var(--items-border-radius);

      &.numbers {
        background: color-mix(in srgb, var(--color), var(--color-mix));
        box-shadow: inset 0 0 2px 0 var(--color);
      }
      &.image,
      &.image * {
        color: var(--white);
        text-shadow: 0 0 4px var(--black_fake);
      }
    }
  }

  &__move-button {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 100%;
    height: 100%;

    transition-duration: 300ms;

    color: var(--black_fake);
    border: none;
    border-radius: inherit;
    background: none;
    box-shadow: inset 0 0 0 0 rgba(255, 255, 255, .5);

    font-size: inherit;

    &:hover:not(:disabled) {
      box-shadow: inset 0 0 0 8px rgba(255, 255, 255, .75);
    }
  }

  &__puzzle-item-number {
    transition-duration: 300ms;
  }
  &__puzzle-container.image &__puzzle.correct &__puzzle-item-number {
    opacity: 0;
  }
}

</style>
