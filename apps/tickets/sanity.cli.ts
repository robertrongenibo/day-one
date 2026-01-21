import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  server: {
    port: 3334,
  },  app: {
    organizationId: 'oO09ulzWV',
    entry: './src/App.tsx',
    appId: 'zu2m2x9qzee6zmxt1g6fm5x0'  },
})
