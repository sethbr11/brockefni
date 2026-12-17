// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    rules: {
      // Prettier writes <img />, so don't ask for <img>
      'vue/html-self-closing': ['warn', { html: { void: 'any' } }],
    },
  },
  {
    files: ['app/commonplace/scenes/kit/**/*.vue'],
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  }
)
