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
          :default-active="'teacher'"
          background-color="#304156"
          text-color="#bfcbd9"
          active-text-color="#409eff"
        >
          <el-menu-item index="dashboard" @click="goToDashboard">
            <el-icon><DataAnalysis /></el-icon>
            <span>数据概览</span>
          </el-menu-item>
          
          <el-menu-item index="user" @click="goToUserManagement">
            <el-icon><User /></el-icon>
            <span>用户管理</span>
          </el-menu-item>
          
          <el-menu-item index="teacher">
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
          <h1>家教管理</h1>
          <div class="header-actions">
            <el-button type="primary" @click="handleAddTeacher">
              <el-icon><Plus /></el-icon>
              新增家教
            </el-button>
            <el-button @click="handleRefresh">
              <el-icon><Refresh /></el-icon>
              刷新
            </el-button>
          </div>
        </div>

        <!-- 筛选条件 -->
        <div class="filter-section">
          <el-row :gutter="20">
            <el-col :span="6">
              <el-input
                v-model="searchForm.name"
                placeholder="搜索老师姓名"
                clearable
                @keyup.enter="handleSearch"
              >
                <template #prefix>
                  <el-icon><Search /></el-icon>
                </template>
              </el-input>
            </el-col>
            <el-col :span="6">
              <el-select v-model="searchForm.subject" placeholder="选择科目" clearable>
                <el-option label="小学" value="小学" />
                <el-option label="初中" value="初中" />
                <el-option label="高中" value="高中" />
                <el-option label="音乐" value="音乐" />
                <el-option label="艺术" value="艺术" />
                <el-option label="书法" value="书法" />
                <el-option label="奥数" value="奥数" />
                <el-option label="编程" value="编程" />
              </el-select>
            </el-col>
            <el-col :span="6">
              <el-select v-model="searchForm.status" placeholder="选择状态" clearable>
                <el-option label="已上架" value="active" />
                <el-option label="已下架" value="inactive" />
                <el-option label="待审核" value="pending" />
              </el-select>
            </el-col>
            <el-col :span="6">
              <el-button type="primary" @click="handleSearch">搜索</el-button>
              <el-button @click="resetSearch">重置</el-button>
            </el-col>
          </el-row>
        </div>

        <!-- 统计卡片 -->
        <div class="stats-section">
          <el-row :gutter="20">
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-icon">
                  <el-icon><School /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-number">{{ stats.total }}</div>
                  <div class="stat-label">总家教数</div>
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
                  <div class="stat-label">已上架</div>
                </div>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-icon inactive">
                  <el-icon><CircleClose /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-number">{{ stats.inactive }}</div>
                  <div class="stat-label">已下架</div>
                </div>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-icon pending">
                  <el-icon><Clock /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-number">{{ stats.pending }}</div>
                  <div class="stat-label">待审核</div>
                </div>
              </div>
            </el-col>
          </el-row>
        </div>

        <!-- 家教列表 -->
        <div class="teacher-list">
          <el-table
            v-loading="loading"
            :data="teacherList"
            border
            stripe
            style="width: 100%"
          >
            <el-table-column prop="id" label="ID" width="80" align="center" />
            <el-table-column label="头像" width="80" align="center">
              <template #default="scope">
                <el-avatar :src="scope.row.avatar || defaultAvatar" :size="50" />
              </template>
            </el-table-column>
            <el-table-column prop="name" label="姓名" min-width="120" />
            <el-table-column prop="subject" label="科目" width="100" />
            <el-table-column prop="area" label="地区" min-width="150" />
            <el-table-column prop="price" label="价格" width="100">
              <template #default="scope">
                <span class="price">¥{{ scope.row.price }}/小时</span>
              </template>
            </el-table-column>
            <el-table-column prop="experience" label="教龄" width="80">
              <template #default="scope">
                {{ scope.row.experience }}年
              </template>
            </el-table-column>
            <el-table-column prop="rating" label="评分" width="100">
              <template #default="scope">
                <el-rate :value="scope.row.rating" disabled size="small" />
                <span class="rating-text">{{ scope.row.rating }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="100">
              <template #default="scope">
                <el-tag
                  :type="getStatusType(scope.row.status)"
                  :effect="scope.row.status === 'active' ? 'dark' : 'plain'"
                >
                  {{ getStatusLabel(scope.row.status) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="createdAt" label="创建时间" width="180" />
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
                  v-if="scope.row.status === 'active'"
                  link
                  type="warning"
                  @click="handleToggleStatus(scope.row)"
                >
                  下架
                </el-button>
                <el-button
                  v-else-if="scope.row.status === 'inactive'"
                  link
                  type="success"
                  @click="handleToggleStatus(scope.row)"
                >
                  上架
                </el-button>
                <el-button
                  v-if="scope.row.status === 'pending'"
                  link
                  type="success"
                  @click="handleApprove(scope.row)"
                >
                  通过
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
            @change="loadTeachers"
          />
        </div>

        <!-- 编辑对话框 -->
        <el-dialog
          v-model="editDialogVisible"
          title="编辑家教信息"
          width="600px"
          :close-on-click-modal="false"
        >
          <el-form
            v-if="selectedTeacher"
            ref="editFormRef"
            :model="selectedTeacher"
            label-width="100px"
          >
            <el-form-item label="姓名">
              <el-input v-model="selectedTeacher.name" placeholder="请输入姓名" />
            </el-form-item>
            <el-form-item label="科目">
              <el-select v-model="selectedTeacher.subject" placeholder="请选择科目">
                <el-option label="小学" value="小学" />
                <el-option label="初中" value="初中" />
                <el-option label="高中" value="高中" />
                <el-option label="音乐" value="音乐" />
                <el-option label="艺术" value="艺术" />
                <el-option label="书法" value="书法" />
                <el-option label="奥数" value="奥数" />
                <el-option label="编程" value="编程" />
              </el-select>
            </el-form-item>
            <el-form-item label="地区">
              <el-input v-model="selectedTeacher.area" placeholder="请输入地区" />
            </el-form-item>
            <el-form-item label="价格">
              <el-input-number
                v-model="selectedTeacher.price"
                :min="0"
                :precision="0"
                controls-position="right"
              />
            </el-form-item>
            <el-form-item label="教龄">
              <el-input-number
                v-model="selectedTeacher.experience"
                :min="0"
                :max="50"
                controls-position="right"
              />
            </el-form-item>
            <el-form-item label="个人简介">
              <el-input
                v-model="selectedTeacher.introduction"
                type="textarea"
                :rows="4"
                placeholder="请输入个人简介"
              />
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
  Clock
} from '@element-plus/icons-vue'

const router = useRouter()
const loading = ref(false)
const editing = ref(false)
const editDialogVisible = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const defaultAvatar = 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'

// 搜索表单
const searchForm = ref({
  name: '',
  subject: '',
  status: ''
})

// 选中的老师
const selectedTeacher = ref<any>(null)

// 统计数据
const stats = ref({
  total: 156,
  active: 128,
  inactive: 18,
  pending: 10
})

// 模拟家教数据
const teachers = ref<any[]>([
  {
    id: 1,
    name: '张老师',
    avatar: '',
    subject: '高中数学',
    area: '北京市海淀区',
    price: 150,
    experience: 8,
    rating: 4.9,
    status: 'active',
    introduction: '重点中学数学教师，8年教学经验',
    createdAt: '2024-12-01 10:00'
  },
  {
    id: 2,
    name: '李老师',
    avatar: '',
    subject: '初中英语',
    area: '上海市浦东新区',
    price: 120,
    experience: 6,
    rating: 4.8,
    status: 'active',
    introduction: '专业英语教师，口语标准',
    createdAt: '2024-12-02 14:30'
  },
  {
    id: 3,
    name: '王老师',
    avatar: '',
    subject: '小学全科',
    area: '广州市天河区',
    price: 100,
    experience: 10,
    rating: 4.9,
    status: 'pending',
    introduction: '小学高级教师，10年教龄',
    createdAt: '2024-12-20 09:15'
  }
])

// 筛选后的家教列表
const teacherList = computed(() => {
  let result = [...teachers.value]
  
  // 姓名搜索
  if (searchForm.value.name) {
    result = result.filter(teacher => 
      teacher.name.includes(searchForm.value.name)
    )
  }
  
  // 科目筛选
  if (searchForm.value.subject) {
    result = result.filter(teacher => 
      teacher.subject === searchForm.value.subject
    )
  }
  
  // 状态筛选
  if (searchForm.value.status) {
    result = result.filter(teacher => 
      teacher.status === searchForm.value.status
    )
  }
  
  total.value = result.length
  
  // 分页
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return result.slice(start, end)
})

// 获取状态类型
const getStatusType = (status: string) => {
  switch (status) {
    case 'active':
      return 'success'
    case 'inactive':
      return 'info'
    case 'pending':
      return 'warning'
    default:
      return 'info'
  }
}

// 获取状态标签
const getStatusLabel = (status: string) => {
  switch (status) {
    case 'active':
      return '已上架'
    case 'inactive':
      return '已下架'
    case 'pending':
      return '待审核'
    default:
      return '未知'
  }
}

// 加载家教数据
const loadTeachers = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 500)
}

// 搜索
const handleSearch = () => {
  currentPage.value = 1
  loadTeachers()
}

// 重置搜索
const resetSearch = () => {
  searchForm.value = {
    name: '',
    subject: '',
    status: ''
  }
  handleSearch()
}

// 查看详情
const handleView = (row: any) => {
  router.push(`/teacher/${row.id}`)
}

// 编辑
const handleEdit = (row: any) => {
  selectedTeacher.value = { ...row }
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
    loadTeachers()
  } catch (error) {
    ElMessage.error('保存失败')
  } finally {
    editing.value = false
  }
}

// 切换状态
const handleToggleStatus = async (row: any) => {
  const newStatus = row.status === 'active' ? 'inactive' : 'active'
  const action = row.status === 'active' ? '下架' : '上架'
  
  try {
    await ElMessageBox.confirm(
      `确认${action}老师 "${row.name}" 吗？`,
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

// 审核通过
const handleApprove = async (row: any) => {
  try {
    await ElMessageBox.confirm(
      `确认通过老师 "${row.name}" 的入驻申请吗？`,
      '审核确认',
      {
        confirmButtonText: '通过',
        cancelButtonText: '取消',
        type: 'info'
      }
    )
    
    row.status = 'active'
    ElMessage.success('审核通过')
  } catch (error) {
    // 取消操作
  }
}

// 删除
const handleDelete = async (row: any) => {
  try {
    await ElMessageBox.confirm(
      `确认删除老师 "${row.name}" 吗？此操作不可恢复！`,
      '删除确认',
      {
        confirmButtonText: '删除',
        cancelButtonText: '取消',
        type: 'error'
      }
    )
    
    const index = teachers.value.findIndex(t => t.id === row.id)
    if (index > -1) {
      teachers.value.splice(index, 1)
    }
    ElMessage.success('删除成功')
  } catch (error) {
    // 取消操作
  }
}

// 新增家教
const handleAddTeacher = () => {
  ElMessage.info('新增家教功能开发中...')
}

// 刷新
const handleRefresh = () => {
  loadTeachers()
  ElMessage.success('已刷新')
}

// 导航函数
const goToFront = () => {
  router.push('/')
}

const goToDashboard = () => {
  router.push('/admin/system')
}

const goToUserManagement = () => {
  router.push('/admin/user')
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
  
  loadTeachers()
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

.filter-section {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 25px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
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

.stat-icon.active {
  background: #67c23a;
}

.stat-icon.inactive {
  background: #909399;
}

.stat-icon.pending {
  background: #e6a23c;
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

.teacher-list {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.price {
  color: #e6a23c;
  font-weight: bold;
}

.rating-text {
  color: #999;
  font-size: 12px;
  margin-left: 5px;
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
