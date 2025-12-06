<template>
  <div class="app-wrapper">
    <div class="links">
      <RouterLink active-class="active" to="/">Home</RouterLink>
      <RouterLink active-class="active" to="/map">Map</RouterLink>
      <RouterLink active-class="active" to="/poi-list">POI-List</RouterLink>
    </div>

    <main>
      <RouterView />
    </main>
  </div>
</template>

 
<script setup>
import {RouterView, RouterLink} from 'vue-router'
</script>

<style>
.app-wrapper {
  height: 100vh;
  position: relative;
}

.links {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 2000;
}

main {
  height: 100%;
}

.links {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 2000;
  display: flex;
  gap: 10px;
  background: rgba(255, 255, 255, 0.8);
  padding: 8px 12px;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.3);
}


/* 每个 RouterLink 的按钮样式 */
.links a {
  padding: 8px 16px;
  background: #ffffff;
  border: 1px solid #ddd;
  border-radius: 6px;
  text-decoration: none;
  color: #333;
  font-size: 14px;
  transition: 0.2s;
}

/* 鼠标悬停效果 */
.links a:hover {
  background: #e7e7e7;
  border-color: #ccc;
}

/* 当前激活的路由按钮 */
.active {
  background: #4caf50 !important;  /* 绿色背景 */
  color: #fff !important;          /* 白色文字 */
  border-color: #4caf50 !important;
  box-shadow: 0 1px 4px rgba(0,0,0,0.2);
}

html, body, #app {
  height: 100%;
  margin: 0;
  padding: 0;
  background: #f8f9fb;
}

/* 让 RouterView 占满高度且从上开始布局 */
main > * {
  height: 100%;
  display: block;
  margin: 0;
  padding: 0;
}

</style>
