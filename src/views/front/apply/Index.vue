<template>
  <FrontLayout>
    <div class="apply-container">
      <div class="main">
        <!-- 左侧侧边栏 -->
        <div class="sidebar card">
          <!-- 顶部增加返回按钮 -->
          <div style="margin-bottom: 15px;">
            <el-button
              type="text"
              @click="router.push('/')"
              style="width: 100%; color: #409eff; font-weight: 600; padding: 8px 0;"
            >
              ← 返回前台首页
            </el-button>
          </div>

          <!-- 用户信息 -->
          <div class="user-info">
            <el-avatar :size="80" :src="userInfo.avatar">
              <img src="https://picsum.photos/80/80?random=100" alt="默认头像" />
            </el-avatar>
            <p style="margin-top: 10px; font-size: 16px; font-weight: 600; color: var(--text-primary);">
              {{ userInfo.nickname || '未设置昵称' }}
            </p>
            <p style="font-size: 12px; color: var(--text-placeholder); margin-bottom: 15px;">
              欢迎使用家教平台
            </p>
            <div style="display: flex; justify-content: center; gap: 30px;">
              <div>
                <p style="color: var(--text-placeholder); font-size: 12px;">收藏</p>
                <p style="color: var(--text-primary); font-weight: 600;">{{ userInfo.collectCount || 0 }}</p>
              </div>
              <div>
                <p style="color: var(--text-placeholder); font-size: 12px;">心愿单</p>
                <p style="color: var(--text-primary); font-weight: 600;">{{ userInfo.wishCount || 0 }}</p>
              </div>
            </div>
          </div>

          <!-- 菜单 -->
          <el-menu
            :default-active="activeMenu"
            @select="handleMenuChange"
            style="border: none;"
            background-color="transparent"
          >
            <el-menu-item index="apply" style="border-radius: 6px; margin-bottom: 8px;">
              <template #title>
                <span style="color: var(--text-primary);">家教入驻</span>
              </template>
            </el-menu-item>
            <el-menu-item index="edit" style="border-radius: 6px; margin-bottom: 8px;">
              <template #title>
                <span style="color: var(--text-primary);">编辑资料</span>
              </template>
            </el-menu-item>
            <el-menu-item index="security" style="border-radius: 6px; margin-bottom: 8px;">
              <template #title>
                <span style="color: var(--text-primary);">账号安全</span>
              </template>
            </el-menu-item>
            <el-menu-item index="push" style="border-radius: 6px; margin-bottom: 8px;">
              <template #title>
                <span style="color: var(--text-primary);">推送设置</span>
              </template>
            </el-menu-item>
            <el-menu-item index="message" style="border-radius: 6px; margin-bottom: 8px;">
              <template #title>
                <span style="color: var(--text-primary);">消息管理</span>
              </template>
            </el-menu-item>
          </el-menu>
        </div>

        <!-- 右侧表单区域 -->
        <div class="form-content card">
          <!-- 加载状态 -->
          <div v-if="loading" class="loading-wrap" style="height: 500px;">
            <el-skeleton :rows="8" animated />
          </div>

          <!-- 家教入驻表单 -->
          <div v-else-if="activeMenu === 'apply'">
            <h3 style="font-size: 20px; font-weight: 600; color: var(--text-primary); margin-bottom: 25px; padding-bottom: 15px; border-bottom: 1px solid var(--border-color);">
              家教入驻
            </h3>
            <el-form
              ref="applyFormRef"
              :model="applyForm"
              :rules="applyRules"
              label-width="100px"
              style="max-width: 700px;"
              label-position="left"
            >
              <!-- 头像上传 -->
              <el-form-item label="头像" prop="avatar">
                <el-upload
                  action="/api/upload/avatar"
                  list-type="picture-card"
                  :show-file-list="false"
                  :on-success="handleAvatarSuccess"
                  :before-upload="beforeAvatarUpload"
                  accept="image/jpeg,image/jpg,image/png,image/gif"
                >
                  <img
                    v-if="applyForm.avatar"
                    :src="applyForm.avatar"
                    style="width: 100%; height: 100%; border-radius: 6px;"
                    alt="教师照片"
                  />
                  <div v-else style="display: flex; flex-direction: column; align-items: center; justify-content: center;">
                    <el-icon size="24"><Plus /></el-icon>
                    <div style="margin-top: 8px; font-size: 12px; color: var(--text-placeholder);">点击上传</div>
                  </div>
                  <template #tip>
                    <div style="font-size: 12px; color: #999; margin-top: 5px;">
                      请上传本人真实照片，支持JPEG/PNG/GIF格式，尺寸不小于200×200px，小于4MB
                    </div>
                  </template>
                </el-upload>
              </el-form-item>

              <el-form-item label="姓名" prop="name">
                <el-input
                  v-model="applyForm.name"
                  placeholder="请输入真实姓名"
                  maxlength="20"
                  show-word-limit
                />
                <div style="font-size: 12px; color: #999; margin-top: 5px;">支持中英文，长度不超过20个字符</div>
              </el-form-item>

              <el-form-item label="性别" prop="gender">
                <el-select v-model="applyForm.gender" placeholder="请选择性别">
                  <el-option label="男" value="男" />
                  <el-option label="女" value="女" />
                  <el-option label="其他" value="其他" />
                </el-select>
              </el-form-item>

              <el-form-item label="年龄" prop="age">
                <el-input
                  v-model="applyForm.age"
                  placeholder="请输入年龄"
                  type="number"
                  min="18"
                  max="60"
                />
              </el-form-item>

              <el-form-item label="地区" prop="area">
                <el-input v-model="applyForm.area" placeholder="请输入所在地区（如：山东济南）" />
              </el-form-item>

              <el-form-item label="小时价格" prop="price">
                <el-input
                  v-model="applyForm.price"
                  placeholder="请输入每小时收费价格"
                  type="number"
                  min="0"
                >
                  <template #append>元/时</template>
                </el-input>
              </el-form-item>

              <el-form-item label="手机号" prop="phone">
                <el-input
                  v-model="applyForm.phone"
                  placeholder="请输入手机号"
                  maxlength="11"
                />
              </el-form-item>

              <el-form-item label="科目" prop="subject">
                <el-select v-model="applyForm.subject" placeholder="请选择擅长科目">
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

              <el-form-item label="个人简介" prop="intro">
                <el-input
                  v-model="applyForm.intro"
                  placeholder="请输入个人简介（突出教学优势）"
                  type="textarea"
                  :rows="5"
                  maxlength="200"
                  show-word-limit
                />
                <div style="font-size: 12px; color: #999; margin-top: 5px;">限制200字以内，清晰描述教学经验/优势</div>
              </el-form-item>

              <el-form-item style="margin-top: 20px;">
                <el-button type="primary" @click="handleSubmitApply" size="large">
                  提交入驻申请
                </el-button>
                <el-button @click="resetApplyForm" style="margin-left: 10px;" size="large">
                  重置
                </el-button>
              </el-form-item>
            </el-form>
          </div>

          <!-- 编辑资料表单 -->
          <div v-else-if="activeMenu === 'edit'">
            <h3 style="font-size: 20px; font-weight: 600; color: var(--text-primary); margin-bottom: 25px; padding-bottom: 15px; border-bottom: 1px solid var(--border-color);">
              编辑个人资料
            </h3>
            <el-form
              ref="editFormRef"
              :model="editForm"
              :rules="editRules"
              label-width="100px"
              style="max-width: 700px;"
              label-position="left"
            >
              <el-form-item label="头像" prop="avatar">
                <el-upload
                  action="/api/upload/avatar"
                  list-type="picture-card"
                  :show-file-list="false"
                  :on-success="handleEditAvatarSuccess"
                  :before-upload="beforeAvatarUpload"
                  accept="image/jpeg,image/jpg,image/png,image/gif"
                >
                  <img
                    v-if="editForm.avatar"
                    :src="editForm.avatar"
                    style="width: 100%; height: 100%; border-radius: 6px;"
                    alt="用户头像"
                  />
                  <div v-else style="display: flex; flex-direction: column; align-items: center; justify-content: center;">
                    <el-icon size="24"><Plus /></el-icon>
                    <div style="margin-top: 8px; font-size: 12px; color: var(--text-placeholder);">点击更换头像</div>
                  </div>
                </el-upload>
              </el-form-item>

              <el-form-item label="昵称" prop="nickname">
                <el-input
                  v-model="editForm.nickname"
                  placeholder="请输入昵称"
                  maxlength="20"
                  show-word-limit
                />
              </el-form-item>

              <el-form-item label="手机号" prop="phone">
                <el-input v-model="editForm.phone" placeholder="请输入手机号" disabled />
                <div style="font-size: 12px; color: #999; margin-top: 5px;">如需修改手机号，请联系客服</div>
              </el-form-item>

              <el-form-item label="邮箱" prop="email">
                <el-input
                  v-model="editForm.email"
                  placeholder="请输入邮箱"
                  type="email"
                />
              </el-form-item>

              <el-form-item label="个人简介" prop="intro">
                <el-input
                  v-model="editForm.intro"
                  placeholder="请输入个人简介"
                  type="textarea"
                  :rows="5"
                  maxlength="200"
                  show-word-limit
                />
              </el-form-item>

              <el-form-item style="margin-top: 20px;">
                <el-button type="primary" @click="handleSubmitEdit" size="large">
                  保存修改
                </el-button>
                <el-button @click="resetEditForm" style="margin-left: 10px;" size="large">
                  重置
                </el-button>
              </el-form-item>
            </el-form>
          </div>

          <!-- 其他菜单占位 -->
          <div v-else class="other-menu">
            <el-empty description="该功能正在开发中，敬请期待~" style="margin-top: 50px;" />
          </div>
        </div>
      </div>

      <!-- 底部版权 -->
      <div class="footer" style="text-align: center; margin-top: 50px; font-size: 12px; color: #999; padding: 20px 0; border-top: 1px solid var(--border-color);">
        <p style="margin-bottom: 5px;">
          <a href="#" style="color: #999; text-decoration: none; margin: 0 10px;">源码</a>
          <a href="#" style="color: #999; text-decoration: none; margin: 0 10px;">后台管理</a>
          <a href="#" style="color: #999; text-decoration: none; margin: 0 10px;">关于我们</a>
        </p>
        <p style="margin-bottom: 5px;">© 2025 家教平台 版权所有</p>
      </div>
    </div>
  </FrontLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import FrontLayout from '../../../components/layout/FrontLayout.vue'
import { getUserInfo, submitTeacherApply, updateUserInfo } from '../../../api/frontApi'

const router = useRouter()

// 响应式数据
const activeMenu = ref('apply')
const loading = ref(false)
const applyFormRef = ref<any>(null)
const editFormRef = ref<any>(null)

// 用户基础信息
const userInfo = ref<any>({
  nickname: '',
  avatar: '',
  collectCount: 0,
  wishCount: 0
})

// 入驻表单数据 + 验证规则
const applyForm = ref<any>({
  avatar: '',
  name: '',
  gender: '',
  age: '',
  area: '',
  price: '',
  phone: '',
  subject: '',
  intro: ''
})

const applyRules = ref({
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  age: [
    { required: true, message: '请输入年龄', trigger: 'blur' },
    { type: 'number', min: 18, max: 60, message: '年龄需在18-60岁之间', trigger: 'blur' }
  ],
  area: [{ required: true, message: '请输入所在地区', trigger: 'blur' }],
  price: [
    { required: true, message: '请输入小时价格', trigger: 'blur' },
    { type: 'number', min: 0, message: '价格不能为负数', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  subject: [{ required: true, message: '请选择擅长科目', trigger: 'change' }],
  intro: [{ required: true, message: '请输入个人简介', trigger: 'blur' }],
  avatar: [{ required: true, message: '请上传头像', trigger: 'change' }]
})

// 编辑资料表单数据 + 验证规则
const editForm = ref<any>({
  avatar: '',
  nickname: '',
  phone: '',
  email: '',
  intro: ''
})

const editRules = ref({
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  email: [{ type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }],
  intro: [{ max: 200, message: '简介不能超过200字', trigger: 'blur' }]
})

// 初始化加载用户信息
onMounted(() => {
  loadUserInfo()
})

// 加载用户信息
const loadUserInfo = async () => {
  loading.value = true
  try {
    const res = await getUserInfo()
    // 模拟用户数据
    const userData = res?.data || {
      nickname: '测试用户',
      avatar: '',
      collectCount: 0,
      wishCount: 0,
      phone: '138****1234',
      email: 'test@example.com',
      intro: ''
    }
    userInfo.value = userData
    // 同步到编辑表单
    editForm.value = {
      avatar: userData.avatar,
      nickname: userData.nickname,
      phone: userData.phone,
      email: userData.email,
      intro: userData.intro
    }
  } catch (err) {
    ElMessage.error('加载用户信息失败')
    console.error(err)
  } finally {
    loading.value = false
  }
}

// 菜单切换
const handleMenuChange = (val: string) => {
  activeMenu.value = val
  // 切换菜单时重置表单验证
  if (val === 'apply' && applyFormRef.value) {
    applyFormRef.value.clearValidate()
  }
  if (val === 'edit' && editFormRef.value) {
    editFormRef.value.clearValidate()
  }
}

// 头像上传前验证
const beforeAvatarUpload = (file: File) => {
  const isImage = ['image/jpeg', 'image/png', 'image/gif'].includes(file.type)
  const isLt4M = file.size / 1024 / 1024 < 4

  if (!isImage) {
    ElMessage.error('头像只能是 JPG/PNG/GIF 格式!')
    return false
  }
  if (!isLt4M) {
    ElMessage.error('头像大小不能超过 4MB!')
    return false
  }
  return true
}

// 自定义上传函数 - 家教入驻表单
const handleAvatarSuccess = (response: any) => {
  try {
    const avatarUrl = response.data?.url || response.data?.path || response.data
    applyForm.value.avatar = avatarUrl
    userInfo.value.avatar = avatarUrl
    ElMessage.success('头像上传成功')
  } catch (error) {
    console.error('Upload error:', error)
    ElMessage.error('头像上传失败，请重试')
  }
}

// 自定义上传函数 - 编辑资料表单
const handleEditAvatarSuccess = (response: any) => {
  try {
    const avatarUrl = response.data?.url || response.data?.path || response.data
    editForm.value.avatar = avatarUrl
    userInfo.value.avatar = avatarUrl
    ElMessage.success('头像上传成功')
  } catch (error) {
    console.error('Upload error:', error)
    ElMessage.error('头像上传失败，请重试')
  }
}

// 提交入驻申请
const handleSubmitApply = async () => {
  if (!applyFormRef.value) return

  try {
    // 表单验证
    await applyFormRef.value.validate()

    // 确认提交
    await ElMessageBox.confirm(
      '确认提交入驻申请？提交后将等待管理员审核',
      '提示',
      {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )

    // 调用接口提交
    const res = await submitTeacherApply(applyForm.value)
    ElMessage.success('入驻申请提交成功，等待管理员审核')
    // 重置表单
    resetApplyForm()
  } catch (err: any) {
    if (err !== 'cancel') {
      ElMessage.error('提交失败：' + (err.message || '请检查表单填写'))
    }
  }
}

// 提交编辑资料
const handleSubmitEdit = async () => {
  if (!editFormRef.value) return

  try {
    // 表单验证
    await editFormRef.value.validate()

    // 调用接口更新
    const res = await updateUserInfo(editForm.value)
    ElMessage.success('资料修改成功')
    // 重新加载用户信息
    loadUserInfo()
  } catch (err: any) {
    ElMessage.error('修改失败：' + (err.message || '请检查表单填写'))
  }
}

// 重置入驻表单
const resetApplyForm = () => {
  if (applyFormRef.value) {
    applyFormRef.value.resetFields()
    applyForm.value.avatar = ''
  }
}

// 重置编辑表单
const resetEditForm = () => {
  if (editFormRef.value) {
    editFormRef.value.resetFields()
    // 恢复初始值
    editForm.value.avatar = userInfo.value.avatar
  }
}
</script>

<style scoped>
.apply-container {
  width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.main {
  display: flex;
  gap: 20px;
}

.card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.sidebar {
  width: 220px;
  padding: 20px;
  flex-shrink: 0;
}

.user-info {
  text-align: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e5e7eb;
}

.form-content {
  flex: 1;
  padding: 30px;
}

.footer {
  text-align: center;
  margin-top: 50px;
  font-size: 12px;
  color: #999;
  padding: 20px 0;
  border-top: 1px solid #e5e7eb;
}

.other-menu {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

@media (max-width: 768px) {
  .apply-container {
    width: 100%;
    padding: 10px;
  }

  .main {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    margin-bottom: 20px;
  }
}
</style>
