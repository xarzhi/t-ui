<template>
	<t-pagination :total="100" v-model:current-page="currentPage1" />
</template>

<script setup>
import { ref } from 'vue'
const currentPage1 = ref(1)
</script>
