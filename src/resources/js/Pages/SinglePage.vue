<template>
  <div>
    <Header :admin ='false' />
    <SinglePageComponent />
  </div>
</template>
<script setup>
import Header from '../Components/HeaderComponent.vue';
import SinglePageComponent from '../Components/SinglePageComponent.vue';

</script>