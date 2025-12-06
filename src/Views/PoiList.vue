<template>
  <div>
    <h2>POI 列表</h2>

    <ul>
      <li v-for="p in poiList" :key="p.properties.name">
        <strong>{{ p.properties.name }}</strong>
        
        <button @click="goToMap(p)">定位</button>
      </li>
    </ul>
  </div>
</template>

<script setup>

import { ref, onMounted } from "vue";

const poiList = ref([]);

onMounted(async () => {
  const res = await fetch("/data/poi.json");
  const data = await res.json()
  poiList.value = data.features
});

function goToMap(p) {
  // pass coords
  sessionStorage.setItem("flyTo", JSON.stringify({
    coord: p.geometry.coordinates,
    props: p.properties
  }));
  window.location.href = "/map";
}
</script>

<style scoped>
/* 整体页面样式 */
div {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;  /* 页面内容居中 */
  background: #f8f9fb;
  min-height: 100%;
}

/* 标题 */
h2 {
  font-size: 28px;
  margin-bottom: 20px;
  color: #333;
  font-weight: 600;
}

/* 列表样式 */
ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

/* 每一条 POI 卡片 */
li {
  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 12px 18px;
  margin-bottom: 12px;

  background: #ffffff;
  border: 1px solid #ddd;
  border-radius: 8px;

  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
}

/* POI 名称 */
li strong {
  font-size: 16px;
  margin-right: 8px;
}

li span {
  color: #555;
}

/* 按钮样式 */
button {
  padding: 6px 16px;
  background: white;
  border: 1px solid #ccc;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}

/* 鼠标悬停效果 */
button:hover {
  background: #4caf50;
  color: white;
  border-color: #4caf50;
}
</style>
