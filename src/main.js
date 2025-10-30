import { createApp } from 'vue'
import App from './App.vue'

import './styles/common.scss'
import './styles/fonts.scss'
import './styles/variables.css'

import BackgroundInput from './components/BackgroundInput.vue'
import BackgroundSelect from './components/BackgroundSelect.vue'
import ButtonNumbers from './components/ButtonNumbers.vue'
import CheckboxColorsScheme from './components/CheckboxColorsScheme.vue'
import GemPuzzle from './components/GemPuzzle.vue'
import PuzzlePartsSetting from './components/PuzzlePartsSetting.vue'
import ShuffleButton from './components/ShuffleButton.vue'
import WinMessage from './components/WinMessage.vue'

const app = createApp(App)
app.component('BackgroundInput', BackgroundInput)
app.component('BackgroundSelect', BackgroundSelect)
app.component('ButtonNumbers', ButtonNumbers)
app.component('CheckboxColorsScheme', CheckboxColorsScheme)
app.component('GemPuzzle', GemPuzzle)
app.component('PuzzlePartsSetting', PuzzlePartsSetting)
app.component('ShuffleButton', ShuffleButton)
app.component('WinMessage', WinMessage)
app.mount('#app')
