<script setup>
import FormComponent from '../../Components/FormComponent.vue';
import HeaderComponent from '../../Components/HeaderComponent.vue';
import Toast from '../../Components/Toast.vue';
</script>

<template>
    <HeaderComponent :admin="true" />
    <FormComponent :mode="'create'" />
    <Toast />
</template>