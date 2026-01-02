import request from '../utils/request'

// 后台：获取家教管理列表
export function getAdminTeacherList(params?: {
  name?: string // 姓名搜索
  status?: string // 状态（上架/下架）
  page?: number
  pageSize?: number
}) {
  return request({
    url: '/admin/teacher/list',
    method: 'get',
    params
  })
}

// 后台：新增家教
export function addAdminTeacher(data: any) {
  return request({
    url: '/admin/teacher/add',
    method: 'post',
    data
  })
}

// 后台：编辑家教
export function updateAdminTeacher(data: any) {
  return request({
    url: '/admin/teacher/update',
    method: 'put',
    data
  })
}

// 后台：删除家教
export function deleteAdminTeacher(id: number | string) {
  return request({
    url: `/admin/teacher/delete/${id}`,
    method: 'delete'
  })
}

// 后台：修改家教状态（上架/下架）
export function changeTeacherStatus(id: number | string, status: string) {
  return request({
    url: `/admin/teacher/status/${id}`,
    method: 'patch',
    data: { status }
  })
}

// 后台消息管理
export function getAdminMessageList(params?: {
  type?: string
  page?: number
  pageSize?: number
}) {
  return request({
    url: '/admin/message/list',
    method: 'get',
    params
  })
}

export function sendSystemMessage(data: {
  userId?: number | string
  title: string
  content: string
  sendAll?: boolean
}) {
  return request({
    url: '/admin/message/send',
    method: 'post',
    data
  })
}

export function deleteMessage(id: number | string) {
  return request({
    url: `/admin/message/delete/${id}`,
    method: 'delete'
  })
}

// 仪表板统计信息
export function getDashboardStats() {
  return request({
    url: '/admin/dashboard/stats',
    method: 'get'
  })
}

// 获取申请列表
export function getApplicationsList(params?: {
  status?: string
  page?: number
  pageSize?: number
}) {
  return request({
    url: '/admin/applications/list',
    method: 'get',
    params
  })
}

// 审核申请
export function reviewApplication(data: {
  id: number
  status: 'approved' | 'rejected'
  reply?: string
}) {
  return request({
    url: '/admin/applications/review',
    method: 'post',
    data
  })
}

// 用户管理相关
export function getUserList(params?: {
  keyword?: string
  role?: string
  status?: string
  page?: number
  pageSize?: number
}) {
  return request({
    url: '/admin/user/list',
    method: 'get',
    params
  })
}

export function updateUserStatus(id: number | string, status: string) {
  return request({
    url: `/admin/user/status/${id}`,
    method: 'patch',
    data: { status }
  })
}

export function deleteUser(id: number | string) {
  return request({
    url: `/admin/user/delete/${id}`,
    method: 'delete'
  })
}
