import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'wxt'

export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  manifestVersion: 3,
  manifest: ({ browser }) => ({
    name: '__MSG_extName__',
    description: '__MSG_extDescription__',
    default_locale: 'en',
    permissions: ['storage', 'alarms', 'geolocation', 'notifications', 'scripting'],
    // Asked for only when the user turns on the adhan overlay, to draw it over the page.
    optional_host_permissions: ['<all_urls>'],
    icons: { 48: 'icon/48.png', 128: 'icon/128.png' },
    action: { default_icon: { 16: 'icon/next-fajr-16.png', 32: 'icon/next-fajr-32.png' } },
    ...(browser === 'firefox' && {
      browser_specific_settings: {
        gecko: {
          id: 'awqat@ayoub3bidi.me',
          strict_min_version: '140.0',
          data_collection_permissions: { required: ['locationInfo'] },
        },
      },
    }),
  }),
  vite: () => ({ plugins: [tailwindcss()] }),
  zip: { excludeSources: ['site/**', 'store/**', '*.html'] },
})
