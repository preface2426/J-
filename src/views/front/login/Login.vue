<template>
  <div class="login-page">
    <div class="login-container">
      <!-- 左侧信息区 -->
      <div class="login-info">
        <h1>🎓 家教平台</h1>
        <p>连接优秀家教与学生的桥梁</p>
        <ul class="features">
          <li>✨ 海量优秀家教资源</li>
          <li>🎯 精准匹配学生需求</li>
          <li>📚 专业教学方案</li>
          <li>⭐ 用户口碑评价体系</li>
        </ul>
      </div>

      <!-- 右侧登录表单 -->
      <div class="login-box">
        <div class="form-header">
          <h2>{{ isLoginMode ? '登录账号' : '注册账号' }}</h2>
          <p>{{ isLoginMode ? '欢迎回来' : '加入我们' }}</p>
        </div>

        <el-form
          ref="formRef"
          :model="formData"
          :rules="formRules"
          @keyup.enter="handleSubmit"
        >
          <el-form-item prop="username">
            <el-input
              v-model="formData.username"
              placeholder="请输入用户名或邮箱"
              prefix-icon="User"
              clearable
              size="large"
            />
          </el-form-item>

          <el-form-item prop="password">
            <el-input
              v-model="formData.password"
              type="password"
              placeholder="请输入密码"
              prefix-icon="Lock"
              show-password
              size="large"
            />
          </el-form-item>

          <el-form-item v-if="!isLoginMode" prop="confirmPassword">
            <el-input
              v-model="formData.confirmPassword"
              type="password"
              placeholder="请确认密码"
              prefix-icon="Lock"
              show-password
              size="large"
            />
          </el-form-item>

          <div v-if="isLoginMode" class="form-options">
            <el-checkbox v-model="formData.remember">记住我</el-checkbox>
            <a href="#" class="forgot-link">忘记密码？</a>
          </div>

          <el-form-item>
            <el-button
              type="primary"
              @click="handleSubmit"
              style="width: 100%"
              size="large"
              :loading="isLoading"
            >
              {{ isLoginMode ? '立即登录' : '立即注册' }}
            </el-button>
          </el-form-item>

          <div class="switch-mode">
            <span>
              {{ isLoginMode ? '还没有账号？' : '已有账号？' }}
            </span>
            <el-button
              type="text"
              @click="toggleMode"
              style="margin-left: 5px;"
            >
              {{ isLoginMode ? '立即注册' : '立即登录' }}
            </el-button>
          </div>
        </el-form>

        <!-- 演示账号提示 -->
        <div class="demo-info">
          <p><strong>演示账号:</strong></p>
          <p>👤 普通用户: 任意账号 / 任意密码</p>
          <p>👨‍💼 管理员: <span class="admin-highlight">123456</span> / <span class="admin-highlight">123456</span></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '../../../stores/user'
import type { FormInstance, FormRules } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()
const formRef = ref<FormInstance>()
const isLoginMode = ref(true)
const isLoading = ref(false)

// 表单数据
const formData = reactive({
  username: '',
  password: '',
  confirmPassword: '',
  remember: false
})

// 表单验证规则
const formRules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度至少为 6 个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== formData.password) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
}

// 切换登录/注册模式
const toggleMode = () => {
  isLoginMode.value = !isLoginMode.value
  // 重置表单
  formRef.value?.resetFields()
  formData.remember = false
}

// 提交表单
const handleSubmit = async () => {
  try {
    await formRef.value?.validate()
    isLoading.value = true

    if (isLoginMode.value) {
      // 登录逻辑
      const success = userStore.login(formData.username, formData.password)
      if (success) {
        ElMessage.success('登录成功！')
        
        // 记住用户名
        if (formData.remember) {
          localStorage.setItem('rememberUsername', formData.username)
        }
        
        // 根据角色跳转
        if (userStore.userInfo.role === 'admin') {
          router.push('/admin/system')
        } else {
          router.push('/')
        }
      } else {
        ElMessage.error('用户名或密码错误')
      }
    } else {
      // 注册逻辑（模拟）
      await new Promise(resolve => setTimeout(resolve, 1000))
      ElMessage.success('注册成功！请登录')
      toggleMode()
    }
  } catch (error) {
    console.error('表单验证失败:', error)
  } finally {
    isLoading.value = false
  }
}

// 页面加载时检查是否记住用户名
const checkRememberedUsername = () => {
  const rememberedUsername = localStorage.getItem('rememberUsername')
  if (rememberedUsername) {
    formData.username = rememberedUsername
    formData.remember = true
  }
}

checkRememberedUsername()
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
}

.login-container {
  display: flex;
  width: 90%;
  max-width: 1000px;
  height: 600px;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.login-info {
  flex: 1;
  padding: 50px 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.login-info h1 {
  font-size: 32px;
  margin-bottom: 10px;
  font-weight: 700;
}

.login-info > p {
  font-size: 16px;
  margin-bottom: 30px;
  opacity: 0.9;
}

.features {
  list-style: none;
  padding: 0;
  margin: 0;
}

.features li {
  font-size: 14px;
  margin-bottom: 15px;
  opacity: 0.95;
}

.login-box {
  flex: 1;
  padding: 40px 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.form-header {
  margin-bottom: 30px;
}

.form-header h2 {
  margin: 0;
  font-size: 28px;
  color: #333;
  font-weight: 700;
}

.form-header p {
  margin: 5px 0 0 0;
  color: #999;
  font-size: 14px;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 15px 0 20px 0;
  font-size: 14px;
}

.forgot-link {
  color: #409eff;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.3s;
}

.forgot-link:hover {
  color: #66b1ff;
}

.switch-mode {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: #666;
}

.demo-info {
  margin-top: 25px;
  padding: 15px;
  background: #f0f9ff;
  border-left: 4px solid #409eff;
  border-radius: 4px;
  font-size: 12px;
  color: #333;
}

.demo-info p {
  margin: 5px 0;
}

.demo-info strong {
  color: #409eff;
}

.admin-highlight {
  color: #e6a23c;
  font-weight: bold;
  background: #fff3cd;
  padding: 2px 4px;
  border-radius: 2px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .login-container {
    flex-direction: column;
    width: 95%;
    height: auto;
  }

  .login-info {
    padding: 30px 20px;
    text-align: center;
  }

  .login-info h1 {
    font-size: 24px;
  }

  .login-box {
    padding: 30px 20px;
  }

  .form-header h2 {
    font-size: 22px;
  }
}
</style>
