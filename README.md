# 家教平台

一个基于Vue 3 + TypeScript + Element Plus的现代家教服务平台，支持老师展示、搜索筛选、在线沟通、申请入驻等功能。

## 功能特性

### 前台功能
- 🏠 **首页展示**: 推荐老师、统计数据、搜索筛选
- 🔍 **智能搜索**: 支持按科目、价格区间、关键词搜索
- 👨‍🏫 **老师详情**: 展示老师信息、评价、教学特色
- 💬 **在线沟通**: 用户与老师之间的消息交流
- 📝 **申请入驻**: 用户可申请成为家教老师
- 👤 **个人中心**: 用户资料管理

### 后台管理
- 📊 **数据概览**: 平台数据统计和可视化
- 👥 **用户管理**: 用户信息查看、状态管理
- 🎓 **家教管理**: 家教信息审核、上下架管理
- 💌 **消息管理**: 系统消息发送、用户消息管理
- 🔐 **权限控制**: 管理员权限验证

### 技术特色
- ⚡ **Vue 3 + TypeScript**: 现代化技术栈
- 🎨 **Element Plus**: 美观的UI组件库
- 🔄 **Pinia**: 状态管理
- 🛡️ **路由守卫**: 登录和权限验证
- 📱 **响应式设计**: 支持移动端访问
- 🚀 **高性能**: 代码分割、懒加载优化

## 技术栈

- **前端框架**: Vue 3 + TypeScript
- **UI组件库**: Element Plus
- **状态管理**: Pinia
- **路由**: Vue Router 4
- **HTTP请求**: Axios
- **构建工具**: Vite
- **样式**: CSS3 + Flexbox/Grid

## 快速开始

### 环境要求
- Node.js 16+
- npm/yarn

### 安装依赖
```bash
cd tutoring-platform
npm install
```

### 开发运行
```bash
npm run dev
```
访问 http://localhost:3000

### 生产构建
```bash
npm run build
```

### 预览构建结果
```bash
npm run preview
```

## 项目结构

```
tutoring-platform/
├── public/                 # 静态资源
├── src/
│   ├── api/               # API接口
│   │   ├── adminApi.ts    # 后台API
│   │   └── frontApi.ts    # 前台API
│   ├── components/        # 公共组件
│   │   └── layout/        # 布局组件
│   ├── router/            # 路由配置
│   ├── stores/            # 状态管理
│   │   └── user.ts        # 用户状态
│   ├── utils/             # 工具函数
│   │   └── request.ts     # HTTP请求封装
│   ├── views/             # 页面组件
│   │   ├── admin/         # 后台页面
│   │   └── front/         # 前台页面
│   ├── App.vue            # 根组件
│   └── main.ts            # 入口文件
├── dist/                  # 构建输出
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 默认账号

### 管理员账号
- 用户名: `123456`
- 密码: `123456`
- 权限: 完整后台管理权限

### 普通用户
- 任意用户名和密码即可登录（演示模式）

## 部署指南

### 部署到华为云
详细部署步骤请参考 [deploy-to-huaweicloud.md](deploy-to-huaweicloud.md)

### 其他云平台
支持部署到阿里云、腾讯云、AWS等主流云平台

## 开发规范

### 代码风格
- 使用TypeScript进行类型检查
- 遵循Vue 3 Composition API规范
- 使用ESLint进行代码检查

### 组件命名
- 页面组件：PascalCase
- 普通组件：kebab-case
- 文件名与组件名保持一致

### 提交规范
- feat: 新功能
- fix: 修复bug
- docs: 文档更新
- style: 样式调整
- refactor: 代码重构
- test: 测试相关
- chore: 构建/工具相关

## 功能模块

### 1. 首页模块 (src/views/front/home/)
- 老师搜索和筛选
- 推荐老师展示
- 平台数据统计

### 2. 老师详情模块 (src/views/front/teacher/)
- 老师信息展示
- 在线沟通功能
- 预约功能

### 3. 申请入驻模块 (src/views/front/apply/)
- 申请表单
- 资料编辑
- 申请状态查看

### 4. 后台管理模块 (src/views/admin/)
- 数据概览
- 用户管理
- 家教管理
- 消息管理

## API接口

### 前台接口
- `GET /front/teacher/list` - 获取老师列表
- `GET /front/teacher/:id` - 获取老师详情
- `POST /teacher/apply` - 提交老师申请
- `POST /usercenter/chat/send` - 发送消息

### 后台接口
- `GET /admin/dashboard/stats` - 获取统计数据
- `GET /admin/teacher/list` - 获取家教列表
- `POST /admin/applications/review` - 审核申请
- `POST /admin/message/send` - 发送系统消息

## 性能优化

### 1. 代码分割
- 路由懒加载
- 组件按需加载

### 2. 资源优化
- 图片压缩
- CSS压缩
- JS压缩

### 3. 缓存策略
- 浏览器缓存
- CDN缓存

## 安全建议

### 1. 生产环境
- 使用HTTPS
- 配置CSP策略
- 启用WAF防护

### 2. 数据安全
- 敏感信息加密
- SQL注入防护
- XSS攻击防护

## 浏览器支持

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 更新日志

### v1.0.0 (2024-12-20)
- 🎉 项目初始化
- ✨ 完成基础功能开发
- 🎨 完成UI界面设计
- 🔧 完成后台管理系统

## 贡献指南

1. Fork本项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 联系方式

- 项目地址：[GitHub](https://github.com/your-username/tutoring-platform)
- 邮箱：your-email@example.com
- 技术支持：support@example.com

---

**感谢使用家教平台！** 🎓
