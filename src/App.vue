<template>
  <div id="app">
    <RouterView />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router';
import './style.css'; // 전역 스타일 import
</script>

<style>
/* 전역 스타일은 style.css에서 관리 */
</style>
