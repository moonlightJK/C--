import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { VantResolver } from 'unplugin-vue-components/resolvers' // 👈 关键修正：导入路径

export default {
  server:{
    port:5500,
  },
  plugins: [
    vue(),
    // 1. 自动导入 API (如 ref, reactive)
    AutoImport({
      resolvers: [VantResolver()],
    }),
    // 2. 自动导入组件
    Components({
      resolvers: [VantResolver()],
    }),
  ],
}