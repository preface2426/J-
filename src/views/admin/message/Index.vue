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
          :default-active="'message'"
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
          
          <el-menu-item index="teacher" @click="goToTeacherManagement">
            <el-icon><School /></el-icon>
            <span>家教管理</span>
          </el-menu-item>
          
          <el-menu-item index="message">
            <el-icon><ChatDotSquare /></el-icon>
            <span>消息管理</span>
          </el-menu-item>
        </el-menu>
      </aside>

      <!-- 主内容区 -->
      <main class="admin-main">
        <div class="content-header">
          <h1>消息管理</h1>
          <div class="header-actions">
            <el-button type="primary" @click="showSendDialog = true">
              <el-icon><Plus /></el-icon>
              发送系统消息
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
                  <el-icon><ChatDotSquare /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-number">{{ stats.total }}</div>
                  <div class="stat-label">总消息数</div>
                </div>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-icon system">
                  <el-icon><Bell /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-number">{{ stats.system }}</div>
                  <div class="stat-label">系统消息</div>
                </div>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-icon chat">
                  <el-icon><ChatLineRound /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-number">{{ stats.chat }}</div>
                  <div class="stat-label">聊天消息</div>
                </div>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-icon unread">
                  <el-icon><Message /></el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-number">{{ stats.unread }}</div>
                  <div class="stat-label">未读消息</div>
                </div>
              </div>
            </el-col>
          </el-row>
        </div>

        <!-- 筛选条件 -->
        <div class="filter-section">
          <el-row :gutter="20">
            <el-col :span="8">
              <el-input
                v-model="searchForm.keyword"
                placeholder="搜索消息标题/内容"
                clearable
                @keyup.enter="handleSearch"
              >
                <template #prefix>
                  <el-icon><Search /></el-icon>
                </template>
              </el-input>
            </el-col>
            <el-col :span="8">
              <el-select v-model="searchForm.type" placeholder="选择类型" clearable>
                <el-option label="系统消息" value="system" />
                <el-option label="聊天消息" value="chat" />
              </el-select>
            </el-col>
            <el-col :span="8">
              <el-button type="primary" @click="handleSearch">搜索</el-button>
              <el-button @click="resetSearch">重置</el-button>
            </el-col>
          </el-row>
        </div>

        <!-- 消息列表 -->
        <div class="message-list">
          <el-table
            v-loading="loading"
            :data="messageList"
            border
            stripe
            style="width: 100%"
          >
            <el-table-column prop="id" label="ID" width="80" align="center" />
            <el-table-column prop="title" label="标题" min-width="200" />
            <el-table-column label="类型" width="100">
              <template #default="scope">
                <el-tag :type="scope.row.type === 'system' ? 'primary' : 'info'">
                  {{ scope.row.type === 'system' ? '系统消息' : '聊天消息' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="sender" label="发送者" width="120" />
            <el-table-column prop="receiver" label="接收者" width="120" />
            <el-table-column prop="createTime" label="发送时间" width="180" />
            <el-table-column label="状态" width="100">
              <template #default="scope">
                <el-tag :type="scope.row.isRead ? 'info' : 'warning'">
                  {{ scope.row.isRead ? '已读' : '未读' }}
                </el-tag>
              </template>
            </el-table-column>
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
                  v-if="scope.row.type === 'system'"
                  link
                  type="warning"
                  @click="handleEdit(scope.row)"
                >
                  编辑
                </el-button>
                <el-button
                  link
                  type="danger"
                  @click="handleDelete(scope.row.id)"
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
            @change="loadMessages"
          />
        </div>

        <!-- 发送系统消息对话框 -->
        <el-dialog
          v-model="showSendDialog"
          title="发送系统消息"
          width="600px"
          :close-on-click-modal="false"
        >
          <el-form
            ref="sendFormRef"
            :model="sendForm"
            :rules="sendRules"
            label-width="100px"
          >
            <el-form-item label="发送对象" prop="sendAll">
              <el-radio-group v-model="sendForm.sendAll">
                <el-radio :value="true">全体用户</el-radio>
                <el-radio :value="false">指定用户</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item
              v-if="!sendForm.sendAll"
              label="用户ID"
              prop="userId"
            >
              <el-input
                v-model="sendForm.userId"
                placeholder="请输入用户ID"
              />
            </el-form-item>
            <el-form-item label="消息标题" prop="title">
              <el-input
                v-model="sendForm.title"
                placeholder="请输入消息标题"
              />
            </el-form-item>
            <el-form-item label="消息内容" prop="content">
              <el-input
                v-model="sendForm.content"
                type="textarea"
                :rows="5"
                placeholder="请输入消息内容"
              />
            </el-form-item>
          </el-form>

          <template #footer>
            <el-button @click="showSendDialog = false">取消</el-button>
            <el-button type="primary" @click="handleSendMessage" :loading="sending">
              发送
            </el-button>
          </template>
        </el-dialog>

        <!-- 消息详情对话框 -->
        <el-dialog
          v-model="detailVisible"
          title="消息详情"
          width="600px"
        >
          <div v-if="currentMessage">
            <h4 style="margin-bottom: 15px;">{{ currentMessage.title }}</h4>
            <div style="margin-bottom: 15px; color: #999; font-size: 14px;">
              <span>发送者：{{ currentMessage.sender }}</span>
              <span style="margin-left: 20px;">接收者：{{ currentMessage.receiver }}</span>
              <span style="margin-left: 20px;">时间：{{ currentMessage.createTime }}</span>
            </div>
            <div
              style="
                padding: 20px;
                background: #f5f5f5;
                border-radius: 8px;
                line-height: 1.8;
              "
            >
              {{ currentMessage.content }}
            </div>
          </div>
        </el-dialog>

        <!-- 编辑消息对话框 -->
        <el-dialog
          v-model="editDialogVisible"
          title="编辑消息"
          width="600px"
          :close-on-click-modal="false"
        >
          <el-form
            v-if="currentMessage"
            ref="editFormRef"
            :model="currentMessage"
            label-width="100px"
          >
            <el-form-item label="消息标题">
              <el-input v-model="currentMessage.title" placeholder="请输入消息标题" />
            </el-form-item>
            <el-form-item label="消息内容">
              <el-input
                v-model="currentMessage.content"
                type="textarea"
                :rows="5"
                placeholder="请输入消息内容"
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
  Bell,
  ChatLineRound,
  Message
} from '@element-plus/icons-vue'

const router = useRouter()
const loading = ref(false)
const editing = ref(false)
const sending = ref(false)
const showSendDialog = ref(false)
const detailVisible = ref(false)
const editDialogVisible = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

// 搜索表单
const searchForm = ref({
  keyword: '',
  type: ''
})

// 发送表单
const sendForm = ref({
  sendAll: true,
  userId: '',
  title: '',
  content: ''
})

// 当前消息
const currentMessage = ref<any>(null)

// 统计数据
const stats = ref({
  total: 1256,
  system: 45,
  chat: 1211,
  unread: 89
})

// 模拟消息数据
const messages = ref<any[]>([
  {
    id: 1,
    title: '系统维护通知',
    type: 'system',
    sender: '系统管理员',
    receiver: '全体用户',
    content: '亲爱的用户，系统将于今晚10点进行维护升级，预计持续2小时，请提前做好安排。',
    createTime: '2024-12-20 09:00',
    isRead: true
  },
  {
    id: 2,
    title: '新老师入驻提醒',
    type: 'system',
    sender: '系统管理员',
    receiver: '全体用户',
    content: '恭喜！平台新增5位优秀家教老师，涵盖数学、英语、物理等多个科目，欢迎查看预约。',
    createTime: '2024-12-19 15:30',
    isRead: false
  },
  {
    id: 3,
    title: '预约确认',
    type: 'chat',
    sender: '张老师',
    receiver: '家长李女士',
    content: '您好，我已收到您的预约申请，本周六下午2点可以安排试课，请确认时间。',
    createTime: '2024-12-18 10:20',
    isRead: true
  }
])

// 筛选后的消息列表
const messageList = computed(() => {
  let result = [...messages.value]
  
  // 关键词搜索
  if (searchForm.value.keyword) {
    const keyword = searchForm.value.keyword.toLowerCase()
    result = result.filter(msg => 
      msg.title.toLowerCase().includes(keyword) ||
      msg.content.toLowerCase().includes(keyword)
    )
  }
  
  // 类型筛选
  if (searchForm.value.type) {
    result = result.filter(msg => msg.type === searchForm.value.type)
  }
  
  total.value = result.length
  
  // 分页
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return result.slice(start, end)
})

// 验证规则
const sendRules = ref({
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  content: [{ required: true, message: '请输入内容', trigger: 'blur' }]
})

// 加载消息数据
const loadMessages = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 500)
}

// 搜索
const handleSearch = () => {
  currentPage.value = 1
  loadMessages()
}

// 重置搜索
const resetSearch = () => {
  searchForm.value = {
    keyword: '',
    type: ''
  }
  handleSearch()
}

// 查看详情
const handleView = (msg: any) => {
  currentMessage.value = msg
  detailVisible.value = true
  // 标记为已读
  msg.isRead = true
}

// 编辑
const handleEdit = (msg: any) => {
  currentMessage.value = { ...msg }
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
    loadMessages()
  } catch (error) {
    ElMessage.error('保存失败')
  } finally {
    editing.value = false
  }
}

// 删除
const handleDelete = async (id: number) => {
  try {
    await ElMessageBox.confirm(
      '确认删除该消息吗？此操作不可恢复！',
      '删除确认',
      {
        confirmButtonText: '删除',
        cancelButtonText: '取消',
        type: 'error'
      }
    )
    
    const index = messages.value.findIndex(m => m.id === id)
    if (index > -1) {
      messages.value.splice(index, 1)
    }
    ElMessage.success('删除成功')
  } catch (error) {
    // 取消操作
  }
}

// 发送消息
const handleSendMessage = async () => {
  try {
    sending.value = true
    // 模拟发送
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 添加到消息列表
    messages.value.unshift({
      id: Date.now(),
      title: sendForm.value.title,
      type: 'system',
      sender: '系统管理员',
      receiver: sendForm.value.sendAll ? '全体用户' : `用户${sendForm.value.userId}`,
      content: sendForm.value.content,
      createTime: new Date().toLocaleString(),
      isRead: false
    })
    
    ElMessage.success('发送成功')
    showSendDialog.value = false
    
    // 重置表单
    sendForm.value = {
      sendAll: true,
      userId: '',
      title: '',
      content: ''
    }
    
    loadMessages()
  } catch (error) {
    ElMessage.error('发送失败')
  } finally {
    sending.value = false
  }
}

// 刷新
const handleRefresh = () => {
  loadMessages()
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

const goToTeacherManagement = () => {
  router.push('/admin/teacher')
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
  
  loadMessages()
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

.stat-icon.system {
  background: #409eff;
}

.stat-icon.chat {
  background: #67c23a;
}

.stat-icon.unread {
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

.filter-section {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 25px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.message-list {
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
