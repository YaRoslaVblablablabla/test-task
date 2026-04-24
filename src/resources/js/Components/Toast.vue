<template>
    <div 
        v-if="store.toast.show"
        class="fixed top-5 right-5 px-4 py-3 rounded-xl text-white shadow-lg"
        :class="store.toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'"
    >
        {{ store.toast.message }}
    </div>
</template>

<script setup>
import { mainStore } from '../stores/main'

const store = mainStore()
</script>