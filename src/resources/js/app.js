import { createApp, h } from 'vue'
import { createInertiaApp } from '@inertiajs/vue3'
import { createPinia } from 'pinia'
import '../css/app.css'
const pinia = createPinia()
const pages = import.meta.glob('./Pages/**/*.vue')
createInertiaApp({
  resolve: name => {
    let page = pages[`./Pages/${name}.vue`]

    if (!page) {
      throw new Error(`Page not found: ${name}`)
    }

    return page()
  },
  setup({ el, App, props, plugin }) {
    createApp({ render: () => h(App, props) })
      .use(pinia)
      .use(plugin)
      .mount(el)
  },
})