<template>
  <FrontLayout>
    <div class="teacher-detail">
      <!-- 返回按钮 -->
      <el-button text @click="router.back()" class="back-btn">
        <el-icon><ArrowLeft /></el-icon>
        返回列表
      </el-button>

      <!-- 加载中或未找到 -->
      <el-empty 
        v-if="!loading && !teacher.id" 
        description="家教信息不存在"
        style="margin-top: 100px"
      >
        <el-button @click="router.back()">返回列表</el-button>
      </el-empty>

      <!-- 内容区 -->
      <template v-else>
        <!-- 基本信息卡片 -->
        <div class="info-card">
          <div class="header">
            <el-avatar 
              :src="teacher.avatar || defaultAvatar" 
              :size="120" 
              class="avatar" 
            />
            <div class="teacher-info">
              <h1 class="name">{{ teacher.name }}</h1>
              <div class="rating-section">
                <el-rate :value="teacher.rating || 4.5" disabled />
                <span class="rating-text">
                  {{ teacher.rating || 4.5 }}分 ({{ teacher.reviews || 0 }}条评价)
                </span>
              </div>
              <div class="basic-info">
                <el-row :gutter="20">
                  <el-col :span="12">
                    <p><strong>科目：</strong>{{ teacher.subject }}</p>
                    <p><strong>价格：</strong><span class="price">{{ teacher.price }}</span>元/小时</p>
                    <p><strong>地区：</strong>{{ teacher.area }}</p>
                  </el-col>
                  <el-col :span="12">
                    <p><strong>教龄：</strong>{{ teacher.experience || 0 }}年</p>
                    <p v-if="teacher.phone"><strong>电话：</strong>{{ teacher.phone }}</p>
                    <p v-if="teacher.age"><strong>年龄：</strong>{{ teacher.age }}岁</p>
                    <p v-if="teacher.gender"><strong>性别：</strong>{{ teacher.gender }}</p>
                  </el-col>
                </el-row>
              </div>
              <div class="action-buttons">
                <el-button 
                  type="primary" 
                  size="large" 
                  @click="handleContact"
                  class="contact-btn"
                >
                  <el-icon><ChatDotSquare /></el-icon>
                  联系家教
                </el-button>
                <el-button 
                  size="large" 
                  @click="handleAppointment"
                  :disabled="teacher.status !== 'active'"
                >
                  <el-icon><Calendar /></el-icon>
                  立即预约
                </el-button>
              </div>
            </div>
          </div>
        </div>

        <!-- 详细信息标签页 -->
        <el-tabs v-model="activeTab" class="detail-tabs">
          <!-- 简介 -->
          <el-tab-pane label="个人简介" name="intro">
            <div class="content-section">
              <h3>个人简介</h3>
              <div class="intro-content">
                <p>{{ teacher.introduction || '暂无简介' }}</p>
              </div>
            </div>
          </el-tab-pane>

          <!-- 教学成就 -->
          <el-tab-pane label="教学成就" name="achievements">
            <div class="content-section">
              <h3>教学成就</h3>
              <div class="achievements-list">
                <div class="achievement-item">
                  <div class="achievement-icon">📚</div>
                  <div class="achievement-content">
                    <h4>教学经验</h4>
                    <p>拥有{{ teacher.experience || 0 }}年教学经验，教学方法独特高效</p>
                  </div>
                </div>
                <div class="achievement-item">
                  <div class="achievement-icon">⭐</div>
                  <div class="achievement-content">
                    <h4>学生评分</h4>
                    <p>平均评分{{ teacher.rating || 4.5 }}分，受到{{ teacher.reviews || 0 }}名学生好评</p>
                  </div>
                </div>
                <div class="achievement-item">
                  <div class="achievement-icon">🎯</div>
                  <div class="achievement-content">
                    <h4>教学目标</h4>
                    <p>致力于因材施教，帮助每一位学生取得进步</p>
                  </div>
                </div>
                <div class="achievement-item">
                  <div class="achievement-icon">🏆</div>
                  <div class="achievement-content">
                    <h4>专业认证</h4>
                    <p>持证教师，具有{{ teacher.subject }}专业背景</p>
                  </div>
                </div>
              </div>
            </div>
          </el-tab-pane>

          <!-- 教学特色 -->
          <el-tab-pane label="教学特色" name="features">
            <div class="content-section">
              <h3>教学特色</h3>
              <div class="features-list">
                <div class="feature-item">
                  <h4>✨ 个性化教学</h4>
                  <p>根据学生的学习基础和目标制定个性化的教学计划</p>
                </div>
                <div class="feature-item">
                  <h4>📖 系统化教程</h4>
                  <p>采用科学的教学方法，系统讲解{{ teacher.subject }}知识点</p>
                </div>
                <div class="feature-item">
                  <h4>🎓 成果显著</h4>
                  <p>注重学生理解能力和应试能力的综合提升，成果显著</p>
                </div>
                <div class="feature-item">
                  <h4>🤝 耐心细致</h4>
                  <p>教学态度认真负责，与学生沟通充分，家长满意度高</p>
                </div>
              </div>
            </div>
          </el-tab-pane>

          <!-- 学员反馈 -->
          <el-tab-pane label="学员反馈" name="reviews">
            <div class="content-section">
              <h3>学员反馈</h3>
              <div class="reviews-list">
                <div class="review-item">
                  <div class="review-header">
                    <el-avatar :src="defaultAvatar" :size="40" />
                    <div class="review-info">
                      <div class="reviewer-name">家长李女士</div>
                      <el-rate :value="5" disabled size="small" />
                    </div>
                  </div>
                  <div class="review-content">
                    <p>{{ teacher.name }}老师教学认真负责，我孩子在{{ teacher.subject }}方面有了明显的进步，特别感谢！</p>
                    <div class="review-time">2024-12-15</div>
                  </div>
                </div>
                <div class="review-item">
                  <div class="review-header">
                    <el-avatar :src="defaultAvatar" :size="40" />
                    <div class="review-info">
                      <div class="reviewer-name">学生王同学</div>
                      <el-rate :value="4" disabled size="small" />
                    </div>
                  </div>
                  <div class="review-content">
                    <p>{{ teacher.name }}老师的课程生动有趣，讲解清楚易懂，帮助我更好地理解{{ teacher.subject }}。</p>
                    <div class="review-time">2024-12-10</div>
                  </div>
                </div>
                <div class="review-item">
                  <div class="review-header">
                    <el-avatar :src="defaultAvatar" :size="40" />
                    <div class="review-info">
                      <div class="reviewer-name">家长张先生</div>
                      <el-rate :value="5" disabled size="small" />
                    </div>
                  </div>
                  <div class="review-content">
                    <p>非常专业的老师，很有耐心，孩子学了几堂课后学习效率明显提高，推荐给其他家长。</p>
                    <div class="review-time">2024-12-05</div>
                  </div>
                </div>
              </div>
            </div>
          </el-tab-pane>

          <!-- 课程信息 -->
          <el-tab-pane label="课程信息" name="course">
            <div class="content-section">
              <h3>课程信息</h3>
              <div class="course-info">
                <div class="info-row">
                  <span class="label">教学科目：</span>
                  <span class="value">{{ teacher.subject }}</span>
                </div>
                <div class="info-row">
                  <span class="label">授课地区：</span>
                  <span class="value">{{ teacher.area }}</span>
                </div>
                <div class="info-row">
                  <span class="label">授课方式：</span>
                  <span class="value">上门一对一教学 / 在线教学</span>
                </div>
                <div class="info-row">
                  <span class="label">课程时长：</span>
                  <span class="value">1小时起</span>
                </div>
                <div class="info-row">
                  <span class="label">课程价格：</span>
                  <span class="value price">{{ teacher.price }}元/小时</span>
                </div>
                <div class="info-row">
                  <span class="label">试课安排：</span>
                  <span class="value">支持30分钟免费试课</span>
                </div>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </template>

      <!-- 联系对话框 - 聊天系统 -->
      <el-dialog 
        v-model="dialogVisible" 
        title="与家教联系" 
        width="600px" 
        :close-on-click-modal="false"
      >
        <div class="chat-container">
          <!-- 聊天消息区 -->
          <div class="messages-box">
            <div v-if="messages.length === 0" class="empty-message">
              <el-empty description="暂无消息，开始聊天吧！" :image-size="100" />
            </div>
            <div v-else class="messages-list">
              <div v-for="msg in messages" :key="msg.id" class="message-wrapper">
                <!-- 用户消息 -->
                <div class="message-item own">
                  <div class="message-bubble">
                    <p><strong>您：</strong> {{ msg.content }}</p>
                    <span class="message-time">{{ formatTime(msg.createdAt) }}</span>
                  </div>
                </div>
                <!-- 老师回复 -->
                <div v-if="msg.teacherReply" class="message-item other">
                  <div class="message-bubble">
                    <p><strong>{{ teacher.name }}：</strong> {{ msg.teacherReply }}</p>
                    <span class="message-time">{{ formatTime(msg.replyAt) }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 输入区 -->
          <div class="input-area">
            <el-input 
              v-model="messageForm.name" 
              placeholder="您的名字" 
              size="small"
              style="margin-bottom: 10px"
            />
            <el-input 
              v-model="messageForm.phone" 
              placeholder="您的电话" 
              size="small"
              style="margin-bottom: 10px"
            />
            <el-input 
              v-model="messageForm.content" 
              type="textarea" 
              placeholder="请输入您的信息..." 
              rows="4"
              @keyup.ctrl.enter="sendMessage"
            />
            <div style="margin-top: 10px; text-align: right;">
              <span style="font-size: 12px; color: #999;">Ctrl+Enter 发送</span>
            </div>
          </div>
        </div>

        <template #footer>
          <el-button @click="dialogVisible = false">关闭</el-button>
          <el-button type="primary" @click="sendMessage" :loading="sending">
            发送消息
          </el-button>
        </template>
      </el-dialog>

      <!-- 预约对话框 -->
      <el-dialog 
        v-model="appointmentVisible" 
        title="预约老师" 
        width="500px"
      >
        <el-form ref="appointmentFormRef" :model="appointmentForm" label-width="80px">
          <el-form-item label="学生姓名" prop="studentName">
            <el-input v-model="appointmentForm.studentName" placeholder="请输入学生姓名" />
          </el-form-item>
          <el-form-item label="联系电话" prop="phone">
            <el-input v-model="appointmentForm.phone" placeholder="请输入联系电话" />
          </el-form-item>
          <el-form-item label="预约时间" prop="appointmentTime">
            <el-date-picker
              v-model="appointmentForm.appointmentTime"
              type="datetime"
              placeholder="选择预约时间"
              style="width: 100%"
            />
          </el-form-item>
          <el-form-item label="课程时长" prop="duration">
            <el-select v-model="appointmentForm.duration" placeholder="请选择课程时长">
              <el-option label="1小时" value="1" />
              <el-option label="1.5小时" value="1.5" />
              <el-option label="2小时" value="2" />
            </el-select>
          </el-form-item>
          <el-form-item label="备注" prop="remark">
            <el-input
              v-model="appointmentForm.remark"
              type="textarea"
              placeholder="请输入备注信息（如学生的学习情况、特殊需求等）"
              rows="3"
            />
          </el-form-item>
        </el-form>

        <template #footer>
          <el-button @click="appointmentVisible = false">取消</el-button>
          <el-button type="primary" @click="submitAppointment" :loading="appointing">
            提交预约
          </el-button>
        </template>
      </el-dialog>
    </div>
  </FrontLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { 
  ArrowLeft, 
  ChatDotSquare, 
  Calendar 
} from '@element-plus/icons-vue'
import FrontLayout from '../../../components/layout/FrontLayout.vue'

const router = useRouter()
const route = useRoute()
const dialogVisible = ref(false)
const appointmentVisible = ref(false)
const loading = ref(true)
const sending = ref(false)
const appointing = ref(false)
const activeTab = ref('intro')
const defaultAvatar = 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'

// 老师信息
const teacher = ref<any>({
  id: 0,
  name: '',
  avatar: '',
  subject: '',
  price: 0,
  area: '',
  phone: '',
  age: 0,
  gender: '',
  rating: 4.5,
  reviews: 0,
  experience: 0,
  introduction: '',
  status: 'active'
})

// 聊天消息
const messages = ref<any[]>([
  {
    id: 1,
    content: '老师您好，我想了解一下您的课程安排。',
    createdAt: '2024-12-20 10:00',
    teacherReply: '您好！我的课程一般是工作日晚7-9点，周末全天都可以安排。您什么时候方便？',
    replyAt: '2024-12-20 10:15'
  }
])

// 消息表单
const messageForm = ref({
  name: '',
  phone: '',
  content: ''
})

// 预约表单
const appointmentForm = ref({
  studentName: '',
  phone: '',
  appointmentTime: '',
  duration: '1',
  remark: ''
})

// 格式化时间
const formatTime = (time: string) => {
  if (!time) return ''
  const date = new Date(time)
  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')
  return `${hours}:${minutes}`
}

// 加载老师数据
const loadTeacherData = async () => {
  try {
    loading.value = true
    const id = route.params.id as string
    
    // 模拟获取老师详情数据
    // 实际项目中这里调用API
    const mockTeacher = {
      id: parseInt(id),
      name: '张老师',
      avatar: '',
      subject: '高中数学',
      price: 150,
      area: '北京市海淀区',
      phone: '138****1234',
      age: 32,
      gender: '男',
      rating: 4.9,
      reviews: 128,
      experience: 8,
      introduction: '重点中学数学教师，8年教学经验，擅长高考数学辅导，所带学生多名考入985高校。教学风格严谨而不失幽默，善于启发学生思维。',
      status: 'active'
    }
    
    teacher.value = mockTeacher
  } catch (error) {
    ElMessage.error('加载老师数据失败')
    console.error(error)
  } finally {
    loading.value = false
  }
}

// 联系老师
const handleContact = () => {
  if (!localStorage.getItem('isLogin')) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }
  dialogVisible.value = true
}

// 发送消息
const sendMessage = async () => {
  if (!messageForm.value.name || !messageForm.value.content) {
    ElMessage.error('请填写名字和消息内容')
    return
  }

  try {
    sending.value = true
    // 模拟发送消息
    // 实际项目中这里调用API
    ElMessage.success('消息已发送！')
    messageForm.value.content = ''
    
    // 模拟老师回复
    setTimeout(() => {
      messages.value.push({
        id: Date.now(),
        content: messageForm.value.content,
        createdAt: new Date().toLocaleString(),
        teacherReply: '感谢您的消息，我会尽快回复您！',
        replyAt: new Date().toLocaleString()
      })
    }, 2000)
  } catch (error) {
    ElMessage.error('发送失败，请稍后重试')
  } finally {
    sending.value = false
  }
}

// 预约老师
const handleAppointment = () => {
  if (!localStorage.getItem('isLogin')) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }
  appointmentVisible.value = true
}

// 提交预约
const submitAppointment = async () => {
  try {
    appointing.value = true
    // 模拟提交预约
    // 实际项目中这里调用API
    ElMessage.success('预约提交成功！老师会尽快与您联系。')
    appointmentVisible.value = false
    
    // 重置表单
    appointmentForm.value = {
      studentName: '',
      phone: '',
      appointmentTime: '',
      duration: '1',
      remark: ''
    }
  } catch (error) {
    ElMessage.error('预约失败，请稍后重试')
  } finally {
    appointing.value = false
  }
}

onMounted(() => {
  loadTeacherData()
})
</script>

<style scoped>
.teacher-detail {
  padding: 20px 0;
}

.back-btn {
  margin-bottom: 20px;
  font-size: 14px;
  color: #667eea;
}

.info-card {
  background: #fff;
  border-radius: 12px;
  padding: 40px;
  margin-bottom: 30px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.header {
  display: flex;
  gap: 40px;
}

.avatar {
  flex-shrink: 0;
  border-radius: 8px;
  border: 3px solid #f0f0f0;
}

.teacher-info {
  flex: 1;
}

.name {
  font-size: 32px;
  margin: 0 0 15px 0;
  color: #333;
}

.rating-section {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.rating-text {
  font-size: 14px;
  color: #999;
}

.basic-info {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
}

.basic-info p {
  margin: 8px 0;
  font-size: 15px;
  color: #666;
}

.basic-info strong {
  color: #333;
}

.price {
  font-size: 20px;
  color: #e6a23c;
  font-weight: bold;
}

.action-buttons {
  display: flex;
  gap: 15px;
  margin-top: 20px;
}

.contact-btn {
  min-width: 120px;
}

.detail-tabs {
  background: #fff;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.content-section {
  padding: 20px 0;
}

.content-section h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #333;
  border-bottom: 2px solid #667eea;
  padding-bottom: 10px;
}

.intro-content p {
  line-height: 1.8;
  color: #666;
  font-size: 15px;
}

/* 教学成就样式 */
.achievements-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.achievement-item {
  display: flex;
  gap: 20px;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
  border-left: 4px solid #667eea;
}

.achievement-icon {
  font-size: 32px;
  flex-shrink: 0;
}

.achievement-content h4 {
  margin: 0 0 8px 0;
  font-size: 16px;
  color: #333;
}

.achievement-content p {
  margin: 0;
  font-size: 14px;
  color: #666;
}

/* 教学特色样式 */
.features-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.feature-item {
  padding: 20px;
  background: linear-gradient(135deg, #f5f7fa 0%, #fff 100%);
  border-radius: 8px;
  border: 1px solid #e8eaed;
  transition: all 0.3s ease;
}

.feature-item:hover {
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.1);
  transform: translateY(-2px);
}

.feature-item h4 {
  margin: 0 0 10px 0;
  font-size: 16px;
  color: #667eea;
}

.feature-item p {
  margin: 0;
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

/* 评论样式 */
.reviews-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.review-item {
  padding: 20px;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  background: #fafafa;
}

.review-header {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

.review-info {
  flex: 1;
}

.reviewer-name {
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
  font-size: 14px;
}

.review-content p {
  margin: 10px 0;
  line-height: 1.6;
  color: #666;
  font-size: 14px;
}

.review-time {
  font-size: 12px;
  color: #999;
  margin-top: 10px;
}

/* 课程信息样式 */
.course-info {
  background: #f9f9f9;
  padding: 30px;
  border-radius: 8px;
}

.info-row {
  display: flex;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
  font-size: 15px;
}

.info-row:last-child {
  border-bottom: none;
}

.label {
  font-weight: bold;
  color: #333;
  min-width: 120px;
}

.value {
  color: #666;
}

.value.price {
  color: #e6a23c;
  font-size: 18px;
  font-weight: bold;
}

/* 聊天系统样式 */
.chat-container {
  display: flex;
  flex-direction: column;
  height: 500px;
  background: #f5f5f5;
  border-radius: 8px;
  overflow: hidden;
}

.messages-box {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background: #fff;
}

.empty-message {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.messages-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.message-wrapper {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.message-item {
  display: flex;
  animation: slideIn 0.3s ease-in-out;
}

.message-item.own {
  justify-content: flex-end;
}

.message-item.other {
  justify-content: flex-start;
}

.message-bubble {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 12px;
  word-break: break-word;
}

.message-item.own .message-bubble {
  background: #667eea;
  color: white;
}

.message-item.other .message-bubble {
  background: #e0e0e0;
  color: #333;
}

.message-bubble p {
  margin: 0 0 5px 0;
  line-height: 1.5;
}

.message-time {
  display: block;
  font-size: 12px;
  margin-top: 5px;
  opacity: 0.7;
}

.input-area {
  padding: 15px;
  background: #f9f9f9;
  border-top: 1px solid #eee;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  
  .name {
    font-size: 24px;
  }
  
  .achievements-list,
  .features-list {
    grid-template-columns: 1fr;
  }
  
  .info-row {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .label {
    margin-bottom: 8px;
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  .message-bubble {
    max-width: 90%;
  }
}
</style>
