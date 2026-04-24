<template>
    <header class="bg-blue-700 shadow-lg">
        <nav class="container mx-auto px-6 py-4">
            <div class="flex items-center justify-between">
                <!-- Логотип -->
                <div class="flex items-center">
                    <span class="text-white text-2xl font-bold">Каталог</span>
                </div>

                <!-- Кнопки -->
                <div class="flex items-center space-x-4">
                    <a
                        v-if="admin === false "
                        :href="store.getBaseUrl + '/login'" 
                        class="bg-white text-blue-600 px-6 py-2 rounded-full font-semibold hover:shadow-lg transition"
                    >
                        Войти
                    </a>

                    <button
                        v-else
                        @click="store.logout"
                        class="bg-white text-blue-600 px-6 py-2 rounded-full font-semibold hover:shadow-lg transition"
                    >
                        Выйти
                    </button>
                    <button class="md:hidden text-white">
                        <i class="fas fa-bars text-2xl"></i>
                    </button>
                </div>
            </div>
        </nav>
    </header>
</template>

<script setup>
import { onMounted } from 'vue';
import { mainStore } from '../stores/main';

let store = mainStore()

const props = defineProps({
    admin: Boolean,
})
</script>