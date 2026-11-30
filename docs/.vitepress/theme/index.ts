import DefaultTheme from 'vitepress/theme'
import Pelicula from './Pelicula.vue'
import './custom.css'
import './cine.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Pelicula', Pelicula)
  }
}
