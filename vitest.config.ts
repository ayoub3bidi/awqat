import { defineConfig } from 'vitest/config'
import { WxtVitest } from 'wxt/testing/vitest-plugin'

export default defineConfig({
  plugins: [WxtVitest()],
  // Machine timezone differs from every test location, so a leaked machine-local day fails tests.
  test: { include: ['tests/**/*.test.ts'], env: { TZ: 'America/New_York' } },
})
