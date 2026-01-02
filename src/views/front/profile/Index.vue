<template>
  <FrontLayout>
    <div class="profile-container">
      <h1>个人中心</h1>
      <el-empty description="个人中心功能正在开发中，敬请期待~" />
    </div>
  </FrontLayout>
</template>

<script setup lang="ts">
import FrontLayout from '../../../components/layout/FrontLayout.vue'
</script>

<style scoped>
.profile-container {
  padding: 40px;
  text-align: center;
}

.profile-container h1 {
  margin-bottom: 30px;
  color: #333;
}
</style>
