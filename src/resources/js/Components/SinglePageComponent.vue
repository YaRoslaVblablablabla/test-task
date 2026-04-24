<template>
    <main class="container mx-auto px-6 py-12">
 
      <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div class="p-8 md:p-12">
          <div class="mb-6">
            <span class="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold">
              {{  store.getSingleProduct?.category }}
            </span>
          </div>

          <h1 class="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {{  store.getSingleProduct?.name }}
          </h1>

          <div class="mb-8">
            <div class="flex items-baseline">
              <span class="text-4xl font-bold text-blue-600"> {{  store.getSingleProduct?.price }} ₽</span>
            </div>
            <p class="text-sm text-gray-500 mt-1">Цена указана с учетом НДС</p>
          </div>

          <div class="mb-10">
            <h2 class="text-xl font-semibold text-gray-700 mb-4"> {{  store.getSingleProduct?.description }}</h2>
          </div>

          <div class="border-t border-gray-200 pt-8 mb-10">
            <dl class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="flex border-b border-gray-100 pb-3">
                <dt class="w-1/3 text-gray-500">В наличии</dt>
                <span class="inline-flex items-center text-green-600">
                  <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  В наличии
                </span>           
              </div>
            </dl>
          </div>

          <div class="flex justify-center pt-6 border-t border-gray-200">
            <a 
                :href="store.getBaseUrl"
                class="inline-flex items-center px-8 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full font-semibold transition duration-200 shadow-md hover:shadow-lg"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
              </svg>
              Назад к каталогу
            </a>
          </div>
        </div>
      </div>

    </main>
</template>

<script setup>
import { onMounted } from 'vue';
import { mainStore } from '../stores/main'
import { usePage } from '@inertiajs/vue3'

const page = usePage()
const productId = page.props.id
let store = mainStore()

onMounted(() => store.fetchProduct(productId) )
</script>