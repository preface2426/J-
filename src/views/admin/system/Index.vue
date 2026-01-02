<template>
  <div class="admin-container">
    <!-- 顶部导航 -->
    <header class="admin-header">
      <div class="header-content">
        <div class="logo">
          <h2>家教平台 - 管理后台</h2>
        </div>
        <div class="header-actions">
          <el-button type="primary" @click="goToFront">
            <el-icon><House /></el-icon>
            前台预览
          </el-button>
          <el-dropdown @command="handleCommand">
            <el-avatar :size="32" :src="adminAvatar" />
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
    </header>

    <div class="admin-body">
      <!-- 侧边栏 -->
      <aside class="admin-sidebar">
        <el-menu
          :default-active="activeMenu"
          @select="handleMenuSelect"
          background-color="#304156"
          text-color="#bfcbd9"
          active-text-color="#409eff"
          :collapse="isCollapse"
        >
          <el-menu-item index="dashboard">
            <el-icon><DataAnalysis /></el-icon>
            <span>数据概览</span>
          </el-menu-item>
          
          <el-sub-menu index="user">
            <template #title>
              <el-icon><User /></el-icon>
              <span>用户管理</span>
            </template>
            <el-menu-item index="userList">用户列表</el-menu-item>
            <el-menu-item index="userStats">用户统计</el-menu-item>
          </el-sub-menu>
          
          <el-sub-menu index="teacher">
            <template #title>
              <el-icon><School /></el-icon>
              <span>家教管理</span>
            </template>
            <el-menu-item index="teacherList">家教列表</el-menu-item>
            <el-menu-item index="teacherApply">入驻申请</el-menu-item>
            <el-menu-item index="teacherStats">家教统计</el-menu-item>
          </el-sub-menu>
          
          <el-sub-menu index="order">
            <template #title>
              <el-icon><Document /></el-icon>
              <span>订单管理</span>
            </template>
            <el-menu-item index="orderList">订单列表</el-menu-item>
            <el-menu-item index="appointmentList">预约管理</el-menu-item>
          </el-sub-menu>
          
          <el-sub-menu index="message">
            <template #title>
              <el-icon><ChatDotSquare /></el-icon>
              <span>消息管理</span>
            </template>
            <el-menu-item index="systemMessage">系统消息</el-menu-item>
            <el-menu-item index="userMessage">用户消息</el-menu-item>
          </el-sub-menu>
          
          <el-menu-item index="settings">
            <el-icon><Setting /></el-icon>
            <span>系统设置</span>
          </el-menu-item>
        </el-menu>
      </aside>

      <!-- 主内容区 -->
      <main class="admin-main">
        <!-- 数据概览 -->
        <div v-if="activeMenu === 'dashboard'" class="dashboard">
          <div class="dashboard-header">
            <h1>数据概览</h1>
            <p>欢迎回来，管理员！</p>
          </div>

          <!-- 统计卡片 -->
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-icon users">
                <el-icon><User /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ dashboardStats.totalUsers }}</div>
                <div class="stat-label">总用户数</div>
                <div class="stat-trend up">
                  <el-icon><CaretTop /></el-icon>
                  +{{ dashboardStats.userGrowth }}%
                </div>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-icon teachers">
                <el-icon><School /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ dashboardStats.totalTeachers }}</div>
                <div class="stat-label">注册老师</div>
                <div class="stat-trend up">
                  <el-icon><CaretTop /></el-icon>
                  +{{ dashboardStats.teacherGrowth }}%
                </div>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-icon orders">
                <el-icon><Document /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ dashboardStats.totalOrders }}</div>
                <div class="stat-label">总订单数</div>
                <div class="stat-trend up">
                  <el-icon><CaretTop /></el-icon>
                  +{{ dashboardStats.orderGrowth }}%
                </div>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-icon revenue">
                <el-icon><Wallet /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-number">¥{{ dashboardStats.totalRevenue }}</div>
                <div class="stat-label">总收入</div>
                <div class="stat-trend up">
                  <el-icon><CaretTop /></el-icon>
                  +{{ dashboardStats.revenueGrowth }}%
                </div>
              </div>
            </div>
          </div>

          <!-- 图表区域 -->
          <div class="charts-section">
            <el-row :gutter="20">
              <el-col :span="12">
                <div class="chart-card">
                  <div class="chart-header">
                    <h3>用户增长趋势</h3>
                  </div>
                  <div class="chart-placeholder">
                    <el-icon><TrendCharts /></el-icon>
                    <p>用户增长趋势图表</p>
                  </div>
                </div>
              </el-col>
              <el-col :span="12">
                <div class="chart-card">
                  <div class="chart-header">
                    <h3>收入统计</h3>
                  </div>
                  <div class="chart-placeholder">
                    <el-icon><PieChart /></el-icon>
                    <p>收入统计图表</p>
                  </div>
                </div>
              </el-col>
            </el-row>
          </div>

          <!-- 最新动态 -->
          <div class="recent-activities">
            <div class="activity-card">
              <div class="card-header">
                <h3>最新动态</h3>
              </div>
              <div class="activity-list">
                <div class="activity-item">
                  <div class="activity-icon">
                    <el-icon><UserFilled /></el-icon>
                  </div>
                  <div class="activity-content">
                    <p>新用户注册：张三</p>
                    <span class="activity-time">2分钟前</span>
                  </div>
                </div>
                <div class="activity-item">
                  <div class="activity-icon">
                    <el-icon><School /></el-icon>
                  </div>
                  <div class="activity-content">
                    <p>新老师入驻：李老师</p>
                    <span class="activity-time">15分钟前</span>
                  </div>
                </div>
                <div class="activity-item">
                  <div class="activity-icon">
                    <el-icon><Document /></el-icon>
                  </div>
                  <div class="activity-content">
                    <p>新订单生成：#20241220001</p>
                    <span class="activity-time">30分钟前</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 用户管理 -->
        <div v-else-if="activeMenu === 'userList'" class="content-area">
          <h2>用户管理</h2>
          <div class="content-placeholder">
            <el-icon><User /></el-icon>
            <p>用户管理功能正在开发中...</p>
            <el-button type="primary" @click="goToUserManagement">查看详细用户管理</el-button>
          </div>
        </div>

        <!-- 家教管理 -->
        <div v-else-if="activeMenu === 'teacherList'" class="content-area">
          <h2>家教管理</h2>
          <div class="content-placeholder">
            <el-icon><School /></el-icon>
            <p>家教管理功能正在开发中...</p>
            <el-button type="primary" @click="goToTeacherManagement">查看详细家教管理</el-button>
          </div>
        </div>

        <!-- 消息管理 -->
        <div v-else-if="activeMenu === 'systemMessage'" class="content-area">
          <h2>消息管理</h2>
          <div class="content-placeholder">
            <el-icon><ChatDotSquare /></el-icon>
            <p>消息管理功能正在开发中...</p>
            <el-button type="primary" @click="goToMessageManagement">查看详细消息管理</el-button>
          </div>
        </div>

        <!-- 其他功能占位 -->
        <div v-else class="content-area">
          <h2>{{ getMenuTitle(activeMenu) }}</h2>
          <el-empty description="该功能正在开发中，敬请期待~" />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  DataAnalysis,
  User,
  School,
  Document,
  ChatDotSquare,
  Setting,
  House,
  CaretTop,
  Wallet,
  TrendCharts,
  PieChart,
  UserFilled
} from '@element-plus/icons-vue'

const router = useRouter()
const activeMenu = ref('dashboard')
const isCollapse = ref(false)
const adminAvatar = ref('https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png')

// 仪表盘统计数据
const dashboardStats = ref({
  totalUsers: 1280,
  totalTeachers: 156,
  totalOrders: 892,
  totalRevenue: '45,680',
  userGrowth: 12.5,
  teacherGrowth: 8.3,
  orderGrowth: 15.2,
  revenueGrowth: 18.7
})

// 菜单选择处理
const handleMenuSelect = (index: string) => {
  activeMenu.value = index
}

// 获取菜单标题
const getMenuTitle = (menu: string) => {
  const menuMap: Record<string, string> = {
    dashboard: '数据概览',
    userList: '用户列表',
    userStats: '用户统计',
    teacherList: '家教列表',
    teacherApply: '入驻申请',
    teacherStats: '家教统计',
    orderList: '订单列表',
    appointmentList: '预约管理',
    systemMessage: '系统消息',
    userMessage: '用户消息',
    settings: '系统设置'
  }
  return menuMap[menu] || '功能页面'
}

// 跳转到前台
const goToFront = () => {
  router.push('/')
}

// 跳转到用户管理
const goToUserManagement = () => {
  router.push('/admin/user')
}

// 跳转到家教管理
const goToTeacherManagement = () => {
  router.push('/admin/teacher')
}

// 跳转到消息管理
const goToMessageManagement = () => {
  router.push('/admin/message')
}

// 下拉菜单处理
const handleCommand = (command: string) => {
  if (command === 'logout') {
    ElMessageBox.confirm('确认退出登录吗？', '提示', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      localStorage.clear()
      ElMessage.success('已退出登录')
      router.push('/login')
    })
  } else if (command === 'profile') {
    ElMessage.info('个人中心功能开发中...')
  }
}

onMounted(() => {
  // 检查管理员权限
  const role = localStorage.getItem('role')
  if (role !== 'admin') {
    ElMessage.error('无权限访问管理后台')
    router.push('/')
  }
})
</script>

<style scoped>
.admin-container {
  min-height: 100vh;
  background: #f5f7fa;
}

.admin-header {
  height: 60px;
  background: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  padding: 0 20px;
}

.logo h2 {
  margin: 0;
  color: #333;
  font-size: 20px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.admin-body {
  display: flex;
  margin-top: 60px;
  min-height: calc(100vh - 60px);
}

.admin-sidebar {
  width: 200px;
  background: #304156;
  position: fixed;
  top: 60px;
  bottom: 0;
  overflow-y: auto;
}

.admin-main {
  flex: 1;
  margin-left: 200px;
  padding: 20px;
}

.dashboard-header {
  margin-bottom: 30px;
}

.dashboard-header h1 {
  margin: 0 0 10px 0;
  color: #333;
  font-size: 28px;
}

.dashboard-header p {
  margin: 0;
  color: #999;
  font-size: 14px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 25px;
  display: flex;
  align-items: center;
  gap: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
}

.stat-icon.users {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-icon.teachers {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.stat-icon.orders {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-icon.revenue {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.stat-info {
  flex: 1;
}

.stat-number {
  font-size: 28px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 14px;
  color: #666;
  margin-bottom: 5px;
}

.stat-trend {
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.stat-trend.up {
  color: #67c23a;
}

.stat-trend.down {
  color: #f56c6c;
}

.charts-section {
  margin-bottom: 30px;
}

.chart-card {
  background: #fff;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  height: 300px;
}

.chart-header {
  margin-bottom: 20px;
}

.chart-header h3 {
  margin: 0;
  color: #333;
  font-size: 18px;
}

.chart-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: #999;
}

.chart-placeholder .el-icon {
  font-size: 48px;
  margin-bottom: 15px;
}

.recent-activities {
  margin-bottom: 30px;
}

.activity-card {
  background: #fff;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.card-header {
  margin-bottom: 20px;
}

.card-header h3 {
  margin: 0;
  color: #333;
  font-size: 18px;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 8px;
}

.activity-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #667eea;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.activity-content {
  flex: 1;
}

.activity-content p {
  margin: 0 0 5px 0;
  color: #333;
}

.activity-time {
  font-size: 12px;
  color: #999;
}

.content-area {
  background: #fff;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  min-height: 500px;
}

.content-area h2 {
  margin: 0 0 20px 0;
  color: #333;
  font-size: 24px;
}

.content-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
  color: #999;
}

.content-placeholder .el-icon {
  font-size: 64px;
  margin-bottom: 20px;
}

.content-placeholder p {
  margin-bottom: 20px;
  font-size: 16px;
}

@media (max-width: 768px) {
  .admin-sidebar {
    width: 60px;
  }
  
  .admin-main {
    margin-left: 60px;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .stat-card {
    flex-direction: column;
    text-align: center;
  }
}
</style>
