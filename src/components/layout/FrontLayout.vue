<template>
  <div class="front-layout">
    <!-- 导航栏 -->
    <header class="navbar">
      <div class="container">
        <div class="logo" @click="router.push('/')">家教平台</div>
        <div class="nav-links">
          <a @click="router.push('/')" :class="{ active: route.name === 'home' }">首页</a>
          <a @click="router.push('/apply')" :class="{ active: route.name === 'apply' }">申请家教</a>
        </div>
        <div class="user-actions">
          <el-button v-if="!userStore.isLogin" text @click="handleAdminEntry" class="admin-entry">
            管理员入口
          </el-button>
          <el-button v-if="!userStore.isLogin" @click="router.push('/login')">登录</el-button>
          <el-button v-if="!userStore.isLogin" type="primary" @click="router.push('/login')">
            注册
          </el-button>
          <div v-else class="user-menu">
            <el-dropdown @command="handleUserCommand">
              <el-avatar
                :src="userStore.userInfo.avatar"
                @click="toggleMenu"
                class="avatar"
                style="cursor: pointer;"
              />
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                  <el-dropdown-item v-if="userStore.userInfo.role === 'admin'" command="admin">
                    管理后台
                  </el-dropdown-item>
                  <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </div>
      </div>
    </header>

    <!-- 主内容 -->
    <main class="main-content">
      <div class="container">
        <slot />
      </div>
    </main>

    <!-- 页脚 -->
    <footer class="footer">
      <div class="container">
        <p>© 2025 家教平台 版权所有</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '../../stores/user'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const menuVisible = ref(false)

// 切换下拉菜单
const toggleMenu = () => {
  menuVisible.value = !menuVisible.value
}

// 管理员入口提示
const handleAdminEntry = () => {
  ElMessage.info('请使用账号 123456 密码 123456 登录进入管理员后台')
  router.push('/login')
}

// 用户菜单命令处理
const handleUserCommand = (command: string) => {
  switch (command) {
    case 'profile':
      router.push('/profile')
      break
    case 'admin':
      router.push('/admin/system')
      break
    case 'logout':
      ElMessageBox.confirm('确认退出登录吗？', '提示', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        userStore.logout()
        ElMessage.success('退出登录成功！')
        router.push('/')
      })
      break
  }
}
</script>

<style scoped>
.container {
  width: 1200px;
  margin: 0 auto;
}

.navbar {
  height: 60px;
  line-height: 60px;
  border-bottom: 1px solid #e5e7eb;
  position: sticky;
  top: 0;
  background: #fff;
  z-index: 100;
}

.logo {
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  color: #409eff;
}

.nav-links a {
  margin: 0 15px;
  text-decoration: none;
  color: #333;
  cursor: pointer;
  transition: color 0.3s;
}

.nav-links a:hover {
  color: #409eff;
}

.nav-links a.active {
  color: #409eff;
  font-weight: bold;
}

.admin-entry {
  margin-right: 10px;
  color: #e6a23c;
  font-weight: bold;
}

.user-menu {
  position: relative;
  display: inline-block;
}

.avatar {
  cursor: pointer;
}

.dropdown-menu {
  position: absolute;
  top: 60px;
  right: 0;
  width: 120px;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  z-index: 999;
}

.dropdown-menu a {
  display: block;
  padding: 0 15px;
  line-height: 40px;
  text-decoration: none;
  color: #333;
  cursor: pointer;
}

.dropdown-menu a:hover {
  background: #f5f7fa;
}

.main-content {
  min-height: calc(100vh - 120px);
  padding: 20px 0;
}

.footer {
  height: 60px;
  line-height: 60px;
  text-align: center;
  background: #f5f7fa;
  color: #666;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .container {
    width: 100%;
    padding: 0 15px;
  }

  .navbar .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .nav-links {
    display: none;
  }

  .admin-entry {
    display: none;
  }
}
</style>
