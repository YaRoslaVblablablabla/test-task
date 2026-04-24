<template>
    <div 
        v-for="product in store.getProducts" 
        :key="product.id"
        class="bg-white border-2 border-zinc-100 w-2/3 mx-auto my-3 p-5 rounded-xl shadow hover:shadow-lg transition">

        <div class="flex justify-between items-start">
          <h2 class="text-lg font-semibold">{{ product.name }}</h2>
          <span class="text-sm text-gray-500">{{ product.category }}</span>
        </div>

        <p class="text-gray-600 mt-2 text-sm"> {{ product.description }} </p>

        <div class="mt-4 flex justify-between items-center">
          <div class="text-blue-600 font-bold"> {{ product.price }} </div>

            <div
              v-if="admin === true"
              class="flex gap-2"
            >
              <a 
                  :href="store.getBaseUrl + '/admin/products/' + product.id + '/edit'" 
                  class="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700 transition"
                >
                  Редактировать
              </a>
              <button 
                  @click="openDeleteModal(product)" 
                  class="bg-red-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-700 transition"
                >
                  Удалить
              </button>
          </div>

          <a
            v-else
            :href="store.getBaseUrl + '/' + product.id" 
            class="bg-black text-white px-3 py-1 rounded-lg text-sm hover:bg-gray-800"
          >
            открыть
          </a>
        </div>
    </div>

    <DeleteModal
        v-model="showDeleteModal"
        :loading="isDeleting"
        :message="`Вы действительно хотите удалить товар '${productToDelete?.name}'?`"
        @confirm="confirmDelete"
    />

</template>

<script setup>
import { ref, onMounted } from 'vue';
import { mainStore } from '../stores/main';

const props = defineProps({
    admin: Boolean,
})

const store = mainStore()

const showDeleteModal = ref(false)
const productToDelete = ref(null)
const isDeleting = ref(false)

const openDeleteModal = (product) => {
    productToDelete.value = product
    showDeleteModal.value = true
}

const closeDeleteModal = () => {
    showDeleteModal.value = false
    productToDelete.value = null
}

const confirmDelete = async () => {
    if (!productToDelete.value) return

    isDeleting.value = true
    store.deleteProduct(productToDelete.value.id)    
    closeDeleteModal()
    isDeleting.value = false
}

const handleEscape = (e) => {
    if (e.key === 'Escape' && showDeleteModal.value) {
        closeDeleteModal()
    }
}

onMounted(() => {
    store.fetchProducts()
    document.addEventListener('keydown', handleEscape)
})

import { onUnmounted } from 'vue'
import DeleteModal from './DeleteModal.vue';
onUnmounted(() => document.removeEventListener('keydown', handleEscape) )
</script>