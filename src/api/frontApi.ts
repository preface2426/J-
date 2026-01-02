import request from '../utils/request'

// 获取教师列表
export function getTeacherList(params: any) {
  return request({
    url: '/front/teacher/list',
    method: 'get',
    params
  })
}

// 提交教师申请
export function submitTeacherApply(data: any) {
  return request({
    url: '/teacher/apply',
    method: 'post',
    data
  })
}

// 获取我的申请记录
export function getMyApplications() {
  return request({
    url: '/teacher/my-applications',
    method: 'get'
  })
}

// 获取教师详情
export function getTeacherDetail(id: number) {
  return request({
    url: `/front/teacher/${id}`,
    method: 'get'
  })
}

// 个人中心：获取用户信息
export function getUserInfo() {
  return request({
    url: '/usercenter/info',
    method: 'get'
  })
}

// 个人中心：修改用户信息
export function updateUserInfo(data: any) {
  return request({
    url: '/usercenter/update',
    method: 'put',
    data
  })
}

// 账号安全相关
export function updatePassword(data: {
  oldPassword: string
  newPassword: string
  confirmPassword: string
}) {
  return request({
    url: '/usercenter/security/password',
    method: 'post',
    data
  })
}

export function bindPhone(data: { phone: string; code: string }) {
  return request({
    url: '/usercenter/security/phone',
    method: 'post',
    data
  })
}

export function bindEmail(data: { email: string; code: string }) {
  return request({
    url: '/usercenter/security/email',
    method: 'post',
    data
  })
}

// 消息管理相关
export function getMessageList(params?: {
  type?: string // system | chat
  page?: number
  pageSize?: number
}) {
  return request({
    url: '/usercenter/message/list',
    method: 'get',
    params
  })
}

export function getMessageDetail(id: number | string) {
  return request({
    url: `/usercenter/message/detail/${id}`,
    method: 'get'
  })
}

export function markMessageAsRead(id: number | string) {
  return request({
    url: `/usercenter/message/read/${id}`,
    method: 'patch'
  })
}

// 聊天/交流功能
export function getChatList(params?: {
  page?: number
  pageSize?: number
}) {
  return request({
    url: '/usercenter/chat/list',
    method: 'get',
    params
  })
}

export function getChatHistory(params: {
  targetUserId: number | string
  page?: number
  pageSize?: number
}) {
  return request({
    url: '/usercenter/chat/history',
    method: 'get',
    params
  })
}

export function sendMessage(data: {
  targetUserId: number | string
  content: string
  type?: 'text' | 'image'
}) {
  return request({
    url: '/usercenter/chat/send',
    method: 'post',
    data
  })
}

export function uploadImage(data: FormData) {
  return request({
    url: '/upload/image',
    method: 'post',
    data,
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}
