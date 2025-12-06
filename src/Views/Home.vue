<template>

<div class="home">
  <h1>WebGIS Demo</h1>
  <button @click="$router.push('/map')">进入地图</button>
  <button @click="$router.push('/poi-list')">查看 POI 列表</button>
</div>


</template>

<script setup>

import {useRouter} from "vue-router"

</script>

<style scoped>
.home {
  background: #f8f9fb;
  padding-top: 15px;   /* 标题到顶部距离 */
  text-align: center;
}

/* 标题样式 */
.home h1 {
  font-size: 36px;
  color: #333;
  margin-bottom: 40px;
  font-weight: 600;
  letter-spacing: 1px;
}

/* 按钮 —— 上下排列 */
.home button {
  display: block;       
  width: fit-content;
  margin: 10px auto;    
  padding: 12px 24px;
  margin-bottom: 15px;
  font-size: 16px;
  border-radius: 8px;
  border: 1px solid #ddd;
  background: #ffffff;
  cursor: pointer;
  transition: 0.2s;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
}

/* hover 效果 */
.home button:hover {
  background: #4caf50;
  color: white;
  border-color: #4caf50;
}

</style>

