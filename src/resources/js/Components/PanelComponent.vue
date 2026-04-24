<template>
    <div class="bg-white border-2 border-zinc-100 w-2/3 mx-auto my-3 p-5 rounded-xl shadow hover:shadow-lg transition">
        
        <div class="flex flex-col space-y-4">

            <div class="flex items-center justify-between">                
                <div class="flex items-center space-x-3">
                    <i class="fas fa-filter text-blue-600"></i>
                    <span class="text-gray-700 font-semibold">Фильтр по категориям:</span>
                </div>

                <a
                    v-if="admin === true"
                    :href="store.getBaseUrl + '/admin/products/create'"
                    class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow"
                >
                    <i class="fas fa-plus mr-2"></i>
                    Добавить товар
                </a>
            </div>


            <div class="flex items-center space-x-4">
                <div class="relative w-1/3">
                    <select 
                        v-model="selectedOption"
                        @change="store.changeCategory(selectedOption)"
                        class="w-full px-4 py-2 text-gray-700 bg-white border-2 border-zinc-200 rounded-lg appearance-none cursor-pointer hover:border-blue-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
                    >
                        <option 
                            v-for="category in store.getCategories" 
                            :value="category.id"
                            :key="category.id"    
                        >
                            {{ category.name }}
                        </option>
                    </select>
                    <i class="fas fa-chevron-down absolute right-4 top-3 text-gray-400 pointer-events-none"></i>
                </div>

                <!-- Поиск -->
                <div class="relative w-2/3">
                    <input 
                        v-model="search"
                        type="text"
                        placeholder="Поиск товара..."
                        class="w-full px-4 py-2 border-2 border-zinc-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
                    />
                    <i class="fas fa-search absolute right-4 top-3 text-gray-400"></i>
                </div>

            </div>

        </div>
    </div>
</template>
<script setup>
import { onMounted, ref, watch } from 'vue';
import { mainStore } from '../stores/main';

const store = mainStore()
let selectedOption = ref(0)
let search = ref('')
let timeout = null

const props = defineProps({
    admin: Boolean,
})

watch(search, (value) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => store.searchProducts(value) , 600) 

})
onMounted(() => store.fetchCategories() )
</script>