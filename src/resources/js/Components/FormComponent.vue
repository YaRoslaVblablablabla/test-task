<template>
    <div class="max-w-2xl mt-10 mx-auto">

        <div class="mb-8">
            <h1 class="text-2xl font-bold text-gray-900">{{ mode === 'create' ? 'Создание' : 'Редактирование' }} товара</h1>
            <p class="mt-1 text-sm text-gray-500">Измените данные товара</p>
        </div>


        <form @submit.prevent="formHandle" class="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div class="mb-5">
                <label for="name" class="block text-sm font-medium text-gray-700 mb-1.5"> Название товара* </label>
                <input
                    v-model="form.name"
                    id="name"
                    type="text"
                    class="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="Введите название товара"
                />
                <p v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
            </div>

            <div class="mb-5">
                <label for="category_id" class="block text-sm font-medium text-gray-700 mb-1.5">Категория* </label>
                <select
                    v-model="form.category_id"
                    id="category_id"
                    class="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
                >
                    <option 
                            v-for="category in store.getFormCategories" 
                            :value="category.id"
                            :key="category.id"    
                        >
                            {{ category.name }}
                        </option>
                </select>
            </div>

            <div class="mb-5">
                <label for="price" class="block text-sm font-medium text-gray-700 mb-1.5">Цена* </label>
                <div class="relative">
                    <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">₽</span>
                    <input
                        v-model="form.price"
                        id="price"
                        type="number"
                        step="0.01"
                        min="0"
                        class="w-full pl-8 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                        placeholder="0.00"
                    />
                    <p v-if="errors.price" class="text-red-500 text-sm mt-1">{{ errors.price }}</p>
                </div>
            </div>

            <div class="mb-5">
                <label for="description" class="block text-sm font-medium text-gray-700 mb-1.5">Описание</label>
                <textarea
                    v-model="form.description"
                    id="description"
                    rows="4"
                    class="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
                    placeholder="Введите описание товара"
                ></textarea>
                <p class="mt-1 text-xs text-gray-400">Необязательное поле</p>
            </div>

            <div class="flex items-center gap-3 pt-4 border-t border-gray-100">
                <button type="submit" class="flex-1 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition">Сохранить изменения </button>
                
                <a
                    :href="store.getBaseUrl + '/admin/products'"
                    class="px-6 py-2.5 border border-gray-300 rounded-xl text-sm text-gray-700 hover:bg-gray-50 transition"
                >
                    Отмена
                </a>
            </div>
        </form>
    </div>
</template>

<script setup>
import { onMounted, reactive } from 'vue';
import { mainStore } from '../stores/main';

const formHandle = () => {
    if (!validate()) return
    props.mode === 'create' ? store.createProduct(form) : store.editProduct(form, props.product.id)
}

let errors = reactive({
    name: '',
    price: ''
})

const validate = () => {
    errors.name = ''
    errors.price = ''

    let valid = true

    if (!form.name || form.name.trim() === '') {
        errors.name = 'Название обязательно'
        valid = false
    }

    if (form.price === '' || form.price === null || form.price === undefined) {
        errors.price = 'Цена обязательна'
        valid = false
    } else if (Number(form.price) <= 0) {
        errors.price = 'Цена должна быть больше 0'
        valid = false
    }

    return valid
}

let form = reactive({
    name: '',
    category_id: 1,
    price: '',
    description: ''
})

const props = defineProps({
    product: {
        type: Object,
        default: null,
        nullable: true
    },
    mode: {
        type: String,
        default: 'Создание' // create | edit
    }
})

const store = mainStore()

onMounted(() => {
    store.fetchCategories() 
    if (props.product) {
        form.name = props.product.name
        form.category_id = props.product.category_id
        form.price = props.product.price
        form.description = props.product.description
    }
})
</script>