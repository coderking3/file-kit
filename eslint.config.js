import { defineConfig } from '@king3/eslint-config'

export default defineConfig(
  {
    typescript: true
  },
  {
    rules: {
      'no-console': 'off',
      'antfu/no-import-dist': 'off'
    }
  }
)
