import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  // 用户信息（模拟）
  const userInfo = ref({
    id: 1,
    nickname: '测试用户',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png', // 默认头像
    role: 'student' // student/teacher/admin
  })

  // 登录状态
  const isLogin = ref(false)

  // 登录方法（模拟）
  const login = (username: string, password: string) => {
    // 管理员账号: 123456 / 123456
    if (username === '123456' && password === '123456') {
      isLogin.value = true
      localStorage.setItem('isLogin', 'true')
      userInfo.value = {
        id: 999,
        nickname: '管理员',
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        role: 'admin'
      }
      localStorage.setItem('role', 'admin')
      return true
    }
    // 其他用户账号
    if (username && password) {
      isLogin.value = true
      localStorage.setItem('isLogin', 'true')
      userInfo.value.role = 'student'
      localStorage.setItem('role', 'student')
      return true
    }
    return false
  }

  // 退出登录
  const logout = () => {
    isLogin.value = false
    localStorage.clear()
    userInfo.value = {
      id: 1,
      nickname: '测试用户',
      avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
      role: 'student'
    }
  }

  // 更新用户信息（如头像、昵称）
  const updateUserInfo = (info: Partial<typeof userInfo.value>) => {
    userInfo.value = { ...userInfo.value, ...info }
  }

  return { userInfo, isLogin, login, logout, updateUserInfo }
})
