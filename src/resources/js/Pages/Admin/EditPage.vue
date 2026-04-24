<script setup>
import FormComponent from '../../Components/FormComponent.vue';
import HeaderComponent from '../../Components/HeaderComponent.vue';
import Toast from '../../Components/Toast.vue';
const props = defineProps({
    product: Object,
})

</script>

<template>
    <HeaderComponent :admin="true" />
    <FormComponent :product="props.product" :mode="'edit'" />
    <Toast />
</template>