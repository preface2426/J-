<template>
  <FrontLayout>
    <div class="chat-container">
      <h1>消息中心</h1>
      <el-empty description="消息中心功能正在开发中，敬请期待~" />
    </div>
  </FrontLayout>
</template>

<script setup lang="ts">
import FrontLayout from '../../../components/layout/FrontLayout.vue'
</script>

<style scoped>
.chat-container {
  padding: 40px;
  text-align: center;
}

.chat-container h1 {
  margin-bottom: 30px;
  color: #333;
}
</style>
