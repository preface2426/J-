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
          :default-active="'user'"
          background-color="#304156"
          text-color="#bfcbd9"
          active-text-color="#409eff"
        >
          <el-menu-item index="dashboard" @click="goToDashboard">
            <el-icon><DataAnalysis /></el-icon>
            <span>数据概览</span>
          </el-menu-item>
          
          <el-menu-item index="user">
            <el-icon><User /></el-icon>
            <span>用户管理</span>
          </el-menu-item>
          
          <el-menu-item index="teacher" @click="goToTeacherManagement">
            <el-icon><School /></el-icon>
            <span>家教管理</span>
          </el-menu-item>
          
          <el-menu-item index="message" @click="goToMessageManagement">
            <el-icon><ChatDotSquare /></el-icon>
            <span>消息管理</span>
          </el-menu-item>
        </el-menu>
      </aside>

      <!-- 主内容区 -->
      <main class="admin-main">
        <div class="content-header">
          <h1>用户管理</h1>
          <div class="header-actions">
            <el-button type="primary" @click="handleAddUser">
              <el-icon><Plus /></el-icon>
              新增用户
            </el-button>
            <el-button @click="handleRefresh">
              <el-icon><Refresh /></el-icon>
              刷新
            </el-button>
          </div>
        </div>

        <!-- 统计卡片 -->
        <div class="stats-section">
          <el-row :gutter="20">
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-icon">
                  <el-icon><User /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-number">{{ stats.total }}</div>
                  <div class="stat-label">总用户数</div>
                </div>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-icon student">
                  <el-icon><UserFilled /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-number">{{ stats.students }}</div>
                  <div class="stat-label">学生用户</div>
                </div>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-icon teacher">
                  <el-icon><School /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-number">{{ stats.teachers }}</div>
                  <div class="stat-label">家教用户</div>
                </div>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-icon active">
                  <el-icon><CircleCheck /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-number">{{ stats.active }}</div>
                  <div class="stat-label">活跃用户</div>
                </div>
              </div>
            </el-col>
          </el-row>
        </div>

        <!-- 筛选条件 -->
        <div class="filter-section">
          <el-row :gutter="20">
            <el-col :span="6">
              <el-input
                v-model="searchForm.keyword"
                placeholder="搜索用户名/邮箱/电话"
                clearable
                @keyup.enter="handleSearch"
              >
                <template #prefix>
                  <el-icon><Search /></el-icon>
                </template>
              </el-input>
            </el-col>
            <el-col :span="6">
              <el-select v-model="searchForm.role" placeholder="选择角色" clearable>
                <el-option label="学生" value="student" />
                <el-option label="家教" value="teacher" />
              </el-select>
            </el-col>
            <el-col :span="6">
              <el-select v-model="searchForm.status" placeholder="选择状态" clearable>
                <el-option label="活跃" value="active" />
                <el-option label="禁用" value="inactive" />
              </el-select>
            </el-col>
            <el-col :span="6">
              <el-button type="primary" @click="handleSearch">搜索</el-button>
              <el-button @click="resetSearch">重置</el-button>
            </el-col>
          </el-row>
        </div>

        <!-- 用户列表 -->
        <div class="user-list">
          <el-table
            v-loading="loading"
            :data="userList"
            border
            stripe
            style="width: 100%"
          >
            <el-table-column prop="id" label="ID" width="80" align="center" />
            <el-table-column prop="nickname" label="用户名" min-width="120" />
            <el-table-column prop="email" label="邮箱" min-width="180" />
            <el-table-column prop="phone" label="电话" width="130" />
            <el-table-column label="角色" width="100">
              <template #default="scope">
                <el-tag :type="scope.row.role === 'student' ? 'success' : 'info'">
                  {{ scope.row.role === 'student' ? '学生' : '家教' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="状态" width="100">
              <template #default="scope">
                <el-tag :type="scope.row.status === 'active' ? 'success' : 'danger'">
                  {{ scope.row.status === 'active' ? '活跃' : '禁用' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="createdAt" label="注册时间" width="180" />
            <el-table-column label="操作" width="200" fixed="right">
              <template #default="scope">
                <el-button
                  link
                  type="primary"
                  @click="handleView(scope.row)"
                >
                  查看
                </el-button>
                <el-button
                  link
                  type="warning"
                  @click="handleEdit(scope.row)"
                >
                  编辑
                </el-button>
                <el-button
                  link
                  :type="scope.row.status === 'active' ? 'warning' : 'success'"
                  @click="handleToggleStatus(scope.row)"
                >
                  {{ scope.row.status === 'active' ? '禁用' : '启用' }}
                </el-button>
                <el-button
                  link
                  type="danger"
                  @click="handleDelete(scope.row)"
                >
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>

          <!-- 分页 -->
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[10, 20, 50]"
            :total="total"
            layout="total, sizes, prev, pager, next, jumper"
            class="pagination"
            @change="loadUsers"
          />
        </div>

        <!-- 编辑对话框 -->
        <el-dialog
          v-model="editDialogVisible"
          title="编辑用户信息"
          width="500px"
          :close-on-click-modal="false"
        >
          <el-form
            v-if="selectedUser"
            ref="editFormRef"
            :model="selectedUser"
            label-width="100px"
          >
            <el-form-item label="用户名">
              <el-input v-model="selectedUser.nickname" placeholder="请输入用户名" />
            </el-form-item>
            <el-form-item label="邮箱">
              <span>{{ selectedUser.email }}</span>
            </el-form-item>
            <el-form-item label="电话">
              <el-input v-model="selectedUser.phone" placeholder="请输入电话" />
            </el-form-item>
            <el-form-item label="角色">
              <el-select v-model="selectedUser.role">
                <el-option label="学生" value="student" />
                <el-option label="家教" value="teacher" />
              </el-select>
            </el-form-item>
            <el-form-item label="状态">
              <el-select v-model="selectedUser.status">
                <el-option label="活跃" value="active" />
                <el-option label="禁用" value="inactive" />
              </el-select>
            </el-form-item>
          </el-form>

          <template #footer>
            <el-button @click="editDialogVisible = false">取消</el-button>
            <el-button type="primary" @click="submitEdit" :loading="editing">
              保存
            </el-button>
          </template>
        </el-dialog>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  House,
  DataAnalysis,
  User,
  School,
  ChatDotSquare,
  Search,
  Plus,
  Refresh,
  CircleCheck,
  CircleClose,
  UserFilled
} from '@element-plus/icons-vue'

const router = useRouter()
const loading = ref(false)
const editing = ref(false)
const editDialogVisible = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

// 搜索表单
const searchForm = ref({
  keyword: '',
  role: '',
  status: ''
})

// 选中的用户
const selectedUser = ref<any>(null)

// 统计数据
const stats = ref({
  total: 1280,
  students: 1024,
  teachers: 256,
  active: 892
})

// 模拟用户数据
const users = ref<any[]>([
  {
    id: 1,
    nickname: '张三',
    email: 'zhangsan@example.com',
    phone: '138****1234',
    role: 'student',
    status: 'active',
    createdAt: '2024-12-01 10:00'
  },
  {
    id: 2,
    nickname: '李四',
    email: 'lisi@example.com',
    phone: '139****5678',
    role: 'teacher',
    status: 'active',
    createdAt: '2024-12-02 14:30'
  },
  {
    id: 3,
    nickname: '王五',
    email: 'wangwu@example.com',
    phone: '137****9012',
    role: 'student',
    status: 'inactive',
    createdAt: '2024-12-03 09:15'
  }
])

// 筛选后的用户列表
const userList = computed(() => {
  let result = [...users.value]
  
  // 关键词搜索
  if (searchForm.value.keyword) {
    const keyword = searchForm.value.keyword.toLowerCase()
    result = result.filter(user => 
      user.nickname.toLowerCase().includes(keyword) ||
      user.email.toLowerCase().includes(keyword) ||
      user.phone.includes(searchForm.value.keyword)
    )
  }
  
  // 角色筛选
  if (searchForm.value.role) {
    result = result.filter(user => user.role === searchForm.value.role)
  }
  
  // 状态筛选
  if (searchForm.value.status) {
    result = result.filter(user => user.status === searchForm.value.status)
  }
  
  total.value = result.length
  
  // 分页
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return result.slice(start, end)
})

// 加载用户数据
const loadUsers = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 500)
}

// 搜索
const handleSearch = () => {
  currentPage.value = 1
  loadUsers()
}

// 重置搜索
const resetSearch = () => {
  searchForm.value = {
    keyword: '',
    role: '',
    status: ''
  }
  handleSearch()
}

// 查看详情
const handleView = (row: any) => {
  ElMessage.info('查看用户详情功能开发中...')
}

// 编辑
const handleEdit = (row: any) => {
  selectedUser.value = { ...row }
  editDialogVisible.value = true
}

// 提交编辑
const submitEdit = async () => {
  try {
    editing.value = true
    // 模拟保存
    await new Promise(resolve => setTimeout(resolve, 1000))
    ElMessage.success('保存成功')
    editDialogVisible.value = false
    loadUsers()
  } catch (error) {
    ElMessage.error('保存失败')
  } finally {
    editing.value = false
  }
}

// 切换状态
const handleToggleStatus = async (row: any) => {
  const newStatus = row.status === 'active' ? 'inactive' : 'active'
  const action = row.status === 'active' ? '禁用' : '启用'
  
  try {
    await ElMessageBox.confirm(
      `确认${action}用户 "${row.nickname}" 吗？`,
      '提示',
      {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    row.status = newStatus
    ElMessage.success(`${action}成功`)
  } catch (error) {
    // 取消操作
  }
}

// 删除
const handleDelete = async (row: any) => {
  try {
    await ElMessageBox.confirm(
      `确认删除用户 "${row.nickname}" 吗？此操作不可恢复！`,
      '删除确认',
      {
        confirmButtonText: '删除',
        cancelButtonText: '取消',
        type: 'error'
      }
    )
    
    const index = users.value.findIndex(u => u.id === row.id)
    if (index > -1) {
      users.value.splice(index, 1)
    }
    ElMessage.success('删除成功')
  } catch (error) {
    // 取消操作
  }
}

// 新增用户
const handleAddUser = () => {
  ElMessage.info('新增用户功能开发中...')
}

// 刷新
const handleRefresh = () => {
  loadUsers()
  ElMessage.success('已刷新')
}

// 导航函数
const goToFront = () => {
  router.push('/')
}

const goToDashboard = () => {
  router.push('/admin/system')
}

const goToTeacherManagement = () => {
  router.push('/admin/teacher')
}

const goToMessageManagement = () => {
  router.push('/admin/message')
}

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
  
  loadUsers()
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

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.content-header h1 {
  margin: 0;
  color: #333;
  font-size: 24px;
}

.stats-section {
  margin-bottom: 25px;
}

.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-icon {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: white;
  background: #667eea;
}

.stat-icon.student {
  background: #67c23a;
}

.stat-icon.teacher {
  background: #409eff;
}

.stat-icon.active {
  background: #f56c6c;
}

.stat-info {
  flex: 1;
}

.stat-number {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 14px;
  color: #666;
}

.filter-section {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 25px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.user-list {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

@media (max-width: 768px) {
  .admin-sidebar {
    width: 60px;
  }
  
  .admin-main {
    margin-left: 60px;
  }
  
  .content-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .stats-section .el-col {
    margin-bottom: 15px;
  }
}
</style>
