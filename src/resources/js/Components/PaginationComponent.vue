<template>
<div class="bg-white border-2 border-zinc-100 w-2/3 mx-auto my-3 p-5 rounded-xl shadow hover:shadow-lg transition">
    <div class="flex items-center justify-between">
        <!-- Информация о страницах -->
        <div class="text-sm text-gray-500">
            Показано <span class="font-semibold text-gray-700">{{ store.getFrom }}-{{ store.getTo }}</span> из <span class="font-semibold text-gray-700">{{ store.getTotalProducts }}</span> товаров
        </div>

        <!-- Кнопки пагинации -->
        <div class="flex items-center space-x-2">
            <button 
                @click="prevPage"
                :disabled="!store.links.prev" 
                class="px-4 py-2 text-sm font-semibold text-gray-500 bg-white border border-zinc-200 rounded-lg hover:bg-gray-50 hover:shadow transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <i  class="fas fa-chevron-left mr-1 text-xs"></i>
                Назад
            </button>

            <!-- Номера страниц -->
            <div class="flex items-center space-x-1">

                <button
                    v-for="page in store.lastPage"
                    :key="page"
                    @click="goToPage(page)"
                    :class="[
                    'w-10 h-10 rounded-lg',
                    page === store.currentPage
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700'
                    ]"
                >
                    {{ page }}
                </button>
            </div>

            <!-- Кнопка "Вперед" -->
            <button
                @click="nextPage"
                :disabled="store.getTo === store.getTotalProducts"
                class="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-zinc-200 rounded-lg hover:bg-gray-50 hover:shadow transition"
            >
                Вперед
                <i class="fas fa-chevron-right ml-1 text-xs"></i>
            </button>
        </div>
    </div>
</div>
</template>

<script setup>
import { onMounted } from 'vue';
import { mainStore } from '../stores/main';

const store = mainStore()
const goToPage = (page) => store.fetchProducts(page)

const nextPage = () => {
    if (store.links.next) {
        goToPage(store.currentPage + 1)
    }
}

const prevPage = () => {
  if (store.links.prev) {
    goToPage(store.currentPage - 1)
  }
}

onMounted(() => store.fetchProducts())
</script>