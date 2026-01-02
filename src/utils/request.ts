import axios from 'axios'
import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import { ElMessage } from 'element-plus'

// 创建axios实例
const service = axios.create({
  baseURL: '/api', // API基础URL
  timeout: 10000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
service.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    // 在请求发送之前做一些处理
    const token = localStorage.getItem('token')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    // 处理请求错误
    console.error('Request error:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse) => {
    // 对响应数据做处理
    const { data } = response
    
    // 如果返回的状态码为200，说明接口请求成功，可以直接返回数据
    if (response.status === 200) {
      // 这里假设后端返回的数据格式为：{ code: 200, data: ..., message: '...' }
      if (data.code === 200) {
        return data
      } else {
        // 业务错误
        ElMessage.error(data.message || '请求失败')
        return Promise.reject(new Error(data.message || 'Error'))
      }
    } else {
      // HTTP状态码错误
      ElMessage.error('网络错误')
      return Promise.reject(new Error('Network Error'))
    }
  },
  (error) => {
    // 处理响应错误
    console.error('Response error:', error)
    
    let message = '网络错误'
    
    if (error.response) {
      // 请求已发出，但服务器响应的状态码不在 2xx 范围内
      const { status, data } = error.response
      
      switch (status) {
        case 400:
          message = '请求参数错误'
          break
        case 401:
          message = '未授权，请重新登录'
          // 清除本地存储的登录信息
          localStorage.removeItem('token')
          localStorage.removeItem('isLogin')
          // 可以在这里跳转到登录页面
          window.location.href = '/login'
          break
        case 403:
          message = '拒绝访问'
          break
        case 404:
          message = '请求地址不存在'
          break
        case 500:
          message = '服务器内部错误'
          break
        default:
          message = data?.message || `请求失败(${status})`
      }
    } else if (error.request) {
      // 请求已发出，但没有收到响应
      message = '网络连接超时，请稍后重试'
    } else {
      // 其他错误
      message = error.message || '请求失败'
    }
    
    ElMessage.error(message)
    return Promise.reject(error)
  }
)

export default service
