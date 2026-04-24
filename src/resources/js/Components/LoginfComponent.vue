<template>
<div class="min-h-screen flex items-center justify-center">
  <form @submit.prevent="submit" class="w-80 space-y-4">
    <a
      :href="store.getBaseUrl"
      class="text-gray-500 hover:text-gray-700 text-sm"
    >
      ← Назад
    </a>

    <input
      v-model="email"
      type="email"
      placeholder="Email"
      class="border p-2 w-full"
    />

    <p v-if="errors.email" class="text-red-500 text-sm">
      {{ errors.email }}
    </p>

    <input
      v-model="password"
      type="password"
      placeholder="Password"
      class="border p-2 w-full"
    />

    <p v-if="errors.password" class="text-red-500 text-sm">
      {{ errors.password }}
    </p>

    <button
      type="submit"
      :disabled="loading"
      class="bg-blue-500 text-white px-4 py-2 w-full"
    >
      {{ loading ? 'Вход...' : 'Войти' }}
    </button>
  </form>
</div>
</template>

<script setup>
import { ref } from 'vue'
import { mainStore } from '../stores/main'

let store = mainStore()
let email = ref('')
let password = ref('')
let loading = ref(false)

const submit = async () => {
    if (!validate()) return
    loading.value = true

    try {
      await store.login(email.value, password.value)
    } finally {
      loading.value = false
    }
}

let errors = ref({
  email: '',
  password: ''
})

const validate = () => {
    let isValid = true

    errors.value = {
        email: '',
        password: ''
    }

    if (!email.value) {
        errors.value.email = 'Email обязателен'
        isValid = false
    } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
        errors.value.email = 'Некорректный email'
        isValid = false
    }

    if (!password.value) {
        errors.value.password = 'Пароль обязателен'
        isValid = false
    } else if (password.value.length < 3) {
        errors.value.password = 'Минимум 3 символа'
        isValid = false
    }

    return isValid
}

</script>