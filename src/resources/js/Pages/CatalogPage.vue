<template>
  <div>
    <Header :admin="false" />
    <PanelComponent :admin="false" />
    <Catalog :admin="false" />
    <Pagination />
  </div>
</template>

<script setup>
import { useForm } from '@inertiajs/vue3'
import Header from '../Components/HeaderComponent.vue'
import Pagination from '../Components/PaginationComponent.vue';
import Catalog from '../Components/CatalogCmponent.vue';
import PanelComponent from '../Components/PanelComponent.vue';
</script>