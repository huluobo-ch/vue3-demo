import vue from '@vitejs/plugin-vue'
// vite.config.js
import { loadEnv, defineConfig } from "vite";

import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
import { ElementPlusResolver } from "unplugin-vue-components/resolvers";

import mockDevServerPlugin from "vite-plugin-mock-dev-server";
// import { vitePluginMockDevServer } from 'vite-plugin-mock-dev-server'
import UnoCSS from "unocss/vite";
import { resolve } from "path";
import { name, version, engines, dependencies, devDependencies } from "./package.json";
// 平台的名称、版本、运行所需的 node 版本、依赖、构建时间的类型提示
const __APP_INFO__ = {
  pkg: { name, version, engines, dependencies, devDependencies },
  buildTimestamp: Date.now(),
};
const pathSrc = resolve(__dirname, "src");

// https://vitejs.dev/config/
export default defineConfig( ({mode}) => {
  const env = loadEnv(mode, process.cwd());
  return {
    resolve: {
      // 配置路径别名
      alias: {
        '@': pathSrc, // 将 @ 指向 src 目录
      },
      // 配置可省略的文件扩展名
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue'],
      // 配置模块目录（较少用）
      // modules: ['node_modules']
    },
    css: {
      // 确保没有错误的预处理器配置
      preprocessorOptions: {
        scss: {
          // api: "modern-compiler",
          // 正确配置全局变量（如有），避免语法错误
          // additionalData: `@import "@/styles/variables.scss";` // 注意分号结尾
        }
      }
    },
    // 在这里可以添加更多配置
    server: {
      port: +env.VITE_APP_PORT || 3000, // 修改开发服务器端口
      open: true, // 启动后自动打开浏览器
      proxy: {
        // 配置代理，解决跨域问题
        // '/api': {
        //   target: 'http://localhost:8080', // 你的后端服务地址
        //   changeOrigin: true,
        //   rewrite: (path) => path.replace(/^\/api/, ''),
        // },
        // 代理 /dev-api 的请求
        [env.VITE_APP_BASE_API]: {
          changeOrigin: true,
          // 代理目标地址：https://api.youlai.tech
          target: env.VITE_APP_API_URL,
          rewrite: (path) => path.replace(new RegExp("^" + env.VITE_APP_BASE_API), ""),
        },
      },
    },
    plugins: [
      vue(),
      // env.VITE_MOCK_DEV_SERVER === "true" ? // 使用命名导出的插件
      // vitePluginMockDevServer({
      //   mockPath: './mock',
      //   enable: true
      // }) : null,
      env.VITE_MOCK_DEV_SERVER === "true" ? mockDevServerPlugin() : null,
      UnoCSS(),
      // 自动导入配置 https://github.com/sxzz/element-plus-best-practices/blob/main/vite.config.ts
      AutoImport({
        // 导入 Vue 函数，如：ref, reactive, toRef 等
        imports: ["vue", "@vueuse/core", "pinia", "vue-router", "vue-i18n"],
        resolvers: [
          // 导入 Element Plus函数，如：ElMessage, ElMessageBox 等
          ElementPlusResolver({ importStyle: "sass" }),
        ],
        eslintrc: {
          enabled: false,
          filepath: "./.eslintrc-auto-import.json",
          globalsPropValue: true,
        },
        vueTemplate: true,
        // 导入函数类型声明文件路径 (false:关闭自动生成)
        dts: false,
      }),
      Components({
        resolvers: [
          // 导入 Element Plus 组件
          ElementPlusResolver({ importStyle: "sass" }),
        ],
        // 指定自定义组件位置(默认:src/components)
        dirs: ["src/components", "src/**/components"],
        // 导入组件类型声明文件路径 (false:关闭自动生成)
        dts: false,
      }),
    ],
    // 预加载项目必需的组件
    // optimizeDeps: {
    //   include: [
    //     "vue",
    //     "vue-router",
    //     "element-plus",
    //     "pinia",
    //     "axios",
    //     "@vueuse/core",
    //     "codemirror-editor-vue3",
    //     "default-passive-events",
    //     "exceljs",
    //     "path-to-regexp",
    //     "echarts/core",
    //     "echarts/renderers",
    //     "echarts/charts",
    //     "echarts/components",
    //     "vue-i18n",
    //     "nprogress",
    //     "sortablejs",
    //     "qs",
    //     "path-browserify",
    //     "@stomp/stompjs",
    //     "@element-plus/icons-vue",
    //     "element-plus/es",
    //     "element-plus/es/locale/lang/en",
    //     "element-plus/es/locale/lang/zh-cn",
    //     "element-plus/es/components/alert/style/index",
    //     "element-plus/es/components/avatar/style/index",
    //     "element-plus/es/components/backtop/style/index",
    //     "element-plus/es/components/badge/style/index",
    //     "element-plus/es/components/base/style/index",
    //     "element-plus/es/components/breadcrumb-item/style/index",
    //     "element-plus/es/components/breadcrumb/style/index",
    //     "element-plus/es/components/button/style/index",
    //     "element-plus/es/components/card/style/index",
    //     "element-plus/es/components/checkbox-group/style/index",
    //     "element-plus/es/components/checkbox/style/index",
    //     "element-plus/es/components/col/style/index",
    //     "element-plus/es/components/color-picker/style/index",
    //     "element-plus/es/components/config-provider/style/index",
    //     "element-plus/es/components/date-picker/style/index",
    //     "element-plus/es/components/descriptions-item/style/index",
    //     "element-plus/es/components/descriptions/style/index",
    //     "element-plus/es/components/dialog/style/index",
    //     "element-plus/es/components/divider/style/index",
    //     "element-plus/es/components/drawer/style/index",
    //     "element-plus/es/components/dropdown-item/style/index",
    //     "element-plus/es/components/dropdown-menu/style/index",
    //     "element-plus/es/components/dropdown/style/index",
    //     "element-plus/es/components/empty/style/index",
    //     "element-plus/es/components/form-item/style/index",
    //     "element-plus/es/components/form/style/index",
    //     "element-plus/es/components/icon/style/index",
    //     "element-plus/es/components/image-viewer/style/index",
    //     "element-plus/es/components/image/style/index",
    //     "element-plus/es/components/input-number/style/index",
    //     "element-plus/es/components/input-tag/style/index",
    //     "element-plus/es/components/input/style/index",
    //     "element-plus/es/components/link/style/index",
    //     "element-plus/es/components/loading/style/index",
    //     "element-plus/es/components/menu-item/style/index",
    //     "element-plus/es/components/menu/style/index",
    //     "element-plus/es/components/message-box/style/index",
    //     "element-plus/es/components/message/style/index",
    //     "element-plus/es/components/notification/style/index",
    //     "element-plus/es/components/option/style/index",
    //     "element-plus/es/components/pagination/style/index",
    //     "element-plus/es/components/popover/style/index",
    //     "element-plus/es/components/progress/style/index",
    //     "element-plus/es/components/radio-button/style/index",
    //     "element-plus/es/components/radio-group/style/index",
    //     "element-plus/es/components/radio/style/index",
    //     "element-plus/es/components/row/style/index",
    //     "element-plus/es/components/scrollbar/style/index",
    //     "element-plus/es/components/select/style/index",
    //     "element-plus/es/components/skeleton-item/style/index",
    //     "element-plus/es/components/skeleton/style/index",
    //     "element-plus/es/components/step/style/index",
    //     "element-plus/es/components/steps/style/index",
    //     "element-plus/es/components/sub-menu/style/index",
    //     "element-plus/es/components/switch/style/index",
    //     "element-plus/es/components/tab-pane/style/index",
    //     "element-plus/es/components/table-column/style/index",
    //     "element-plus/es/components/table/style/index",
    //     "element-plus/es/components/tabs/style/index",
    //     "element-plus/es/components/tag/style/index",
    //     "element-plus/es/components/text/style/index",
    //     "element-plus/es/components/time-picker/style/index",
    //     "element-plus/es/components/timeline-item/style/index",
    //     "element-plus/es/components/timeline/style/index",
    //     "element-plus/es/components/tooltip/style/index",
    //     "element-plus/es/components/tree-select/style/index",
    //     "element-plus/es/components/tree/style/index",
    //     "element-plus/es/components/upload/style/index",
    //     "element-plus/es/components/watermark/style/index",
    //   ],
    // },
    build: {
      // 构建相关配置
      // outDir: 'dist', // 输出目录
      // assetsDir: 'assets', // 静态资源目录
      chunkSizeWarningLimit: 2000, // 消除打包大小超过500kb警告
      minify: "terser", // Vite 2.6.x 以上需要配置 minify: "terser", terserOptions 才能生效
      terserOptions: {
        compress: {
          keep_infinity: true, // 防止 Infinity 被压缩成 1/0，这可能会导致 Chrome 上的性能问题
          drop_console: true, // 生产环境去除 console
          drop_debugger: true, // 生产环境去除 debugger
        },
        format: {
          comments: false, // 删除注释
        },
      },
      rollupOptions: {
        output: {
          // manualChunks: {
          //   "vue-i18n": ["vue-i18n"],
          // },
          // 用于从入口点创建的块的打包输出格式[name]表示文件名,[hash]表示该文件内容hash值
          entryFileNames: "js/[name].[hash].js",
          // 用于命名代码拆分时创建的共享块的输出命名
          chunkFileNames: "js/[name].[hash].js",
          // 用于输出静态资源的命名，[ext]表示文件扩展名
          assetFileNames: (assetInfo) => {
            const info = assetInfo.name.split(".");
            let extType = info[info.length - 1];
            // console.log('文件信息', assetInfo.name)
            if (/\.(mp4|webm|ogg|mp3|wav|flac|aac)(\?.*)?$/i.test(assetInfo.name)) {
              extType = "media";
            } else if (/\.(png|jpe?g|gif|svg)(\?.*)?$/.test(assetInfo.name)) {
              extType = "img";
            } else if (/\.(woff2?|eot|ttf|otf)(\?.*)?$/i.test(assetInfo.name)) {
              extType = "fonts";
            }
            return `${extType}/[name].[hash].[ext]`;
          },
        },
      },
    },
    define: {
      __APP_INFO__: JSON.stringify(__APP_INFO__),
    },
    // 预览服务配置（解决无法访问问题）
    preview: {
      port: 4173, // 预览服务端口（默认 4173）
      open: true, // 启动预览时自动打开浏览器
      host: '0.0.0.0', // 允许外部访问（如同一局域网内其他设备）
      strictPort: true, // 端口被占用时直接退出，避免自动切换端口
      headers: {
        'Cache-Control': 'no-cache' // 禁用缓存，确保预览最新构建结果
      }
    }
  }
})