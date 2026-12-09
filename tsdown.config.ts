import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['./src/cli.ts'],
  format: ['esm'],
  dts: false,
  shims: true,
  clean: true
})
