<template>
    <Teleport to="body">
        <div v-if="modelValue" class="fixed inset-0 z-50 flex items-center justify-center">
            <div class="fixed inset-0 bg-black bg-opacity-50" @click="close"></div>

            <div class="relative bg-white rounded-2xl shadow-xl max-w-md w-full mx-4 p-6">

                <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                    <svg class="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"/>
                    </svg>
                </div>

                <h3 class="text-lg font-semibold text-center mb-2">Удаление товара</h3>
                <p class="text-sm text-gray-500 text-center mb-6">{{ message }}</p>

                <div class="flex gap-3">

                    <button @click="close" class="flex-1 px-4 py-2 border rounded-lg text-sm" >Отмена</button>

                    <button
                        @click="confirm"
                        :disabled="loading"
                        class="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm"
                    >
                        <span v-if="!loading">Удалить</span>
                        <span v-else>Удаление...</span>
                    </button>

                </div>

            </div>
        </div>
    </Teleport>
</template>

<script setup>
defineProps({
    modelValue: Boolean,
    message: { type: String, default: '' },
    loading: { type: Boolean, default: false }
})

const emit = defineEmits(['update:modelValue', 'confirm'])
const close = () => emit('update:modelValue', false)
const confirm = () => emit('confirm')
</script>