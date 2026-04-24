<script setup lang="ts">
import CatalogCmponent from '../../Components/CatalogCmponent.vue';
import HeaderComponent from '../../Components/HeaderComponent.vue';
import PaginationComponent from '../../Components/PaginationComponent.vue';
import PanelComponent from '../../Components/PanelComponent.vue';
import Toast from '../../Components/Toast.vue';

</script>

<template>
    <HeaderComponent :admin="true" />
    <PanelComponent :admin="true" />
    <CatalogCmponent :admin="true"/>
    <PaginationComponent />
    <Toast />
</template>