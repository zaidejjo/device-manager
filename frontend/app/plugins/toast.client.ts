// plugins/toast.client.ts
import Toast from "vue-toastification"
import "vue-toastification/dist/index.css"

export default defineNuxtPlugin((nuxtApp) => {
  // نقوم بتسجيل المكتبة داخل سياق Vue الخاص بـ Nuxt
  nuxtApp.vueApp.use(Toast, {
    // يمكنك وضع الإعدادات الافتراضية هنا (مثل التوقيت أو مكان الظهور)
    position: "top-right",
    timeout: 3000,
  })
})