import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/") ||
            id.includes("node_modules/scheduler/")
          ) {
            return "vendor-react";
          }
          if (
            id.includes("node_modules/framer-motion/dist/es/components/AnimatePresence/") ||
            id.includes("node_modules/framer-motion/dist/es/components/LazyMotion/") ||
            id.includes("node_modules/framer-motion/dist/es/context/") ||
            id.includes("node_modules/framer-motion/dist/es/render/components/m/") ||
            id.includes("node_modules/framer-motion/dist/es/render/components/create-proxy") ||
            id.includes("node_modules/framer-motion/dist/es/motion/index.mjs") ||
            id.includes("node_modules/framer-motion/dist/es/motion/utils/") ||
            id.includes("node_modules/framer-motion/dist/es/motion/features/definitions") ||
            id.includes("node_modules/framer-motion/dist/es/motion/features/load-features") ||
            id.includes("node_modules/framer-motion/dist/es/render/dom/utils/") ||
            id.includes("node_modules/framer-motion/dist/es/render/dom/use-render") ||
            id.includes("node_modules/framer-motion/dist/es/render/html/") ||
            id.includes("node_modules/framer-motion/dist/es/render/svg/") ||
            id.includes("node_modules/framer-motion/dist/es/utils/is-browser") ||
            id.includes("node_modules/framer-motion/dist/es/utils/is-ref-object") ||
            id.includes("node_modules/framer-motion/dist/es/utils/use-composed-ref") ||
            id.includes("node_modules/framer-motion/dist/es/utils/use-constant") ||
            id.includes("node_modules/framer-motion/dist/es/utils/use-in-view") ||
            id.includes("node_modules/framer-motion/dist/es/utils/use-isomorphic-effect")
          ) {
            return "vendor-motion";
          }
        },
      },
    },
  },
})
