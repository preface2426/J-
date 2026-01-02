# 家教平台部署到华为云指南

## 一、准备工作

### 1. 华为云账号
- 注册华为云账号：https://www.huaweicloud.com/
- 完成实名认证

### 2. 安装必要工具
- Node.js 16+ 和 npm/yarn
- Git
- 华为云CLI工具（可选）

## 二、本地构建项目

### 1. 安装依赖
```bash
cd tutoring-platform
npm install
```

### 2. 构建生产版本
```bash
npm run build
```

构建完成后，会在 `dist` 目录生成静态文件。

## 三、华为云部署方案

### 方案一：使用华为云OBS（对象存储）+ CDN（推荐）

#### 1. 创建OBS桶
1. 登录华为云控制台
2. 进入"对象存储OBS"服务
3. 创建桶：
   - 桶名称：tutoring-platform-xxx（唯一）
   - 区域：选择靠近用户的区域
   - 存储类别：标准存储
   - 桶策略：公共读

#### 2. 上传静态文件
```bash
# 安装华为云OBS工具
npm install -g @huaweicloud/obs-cli

# 配置OBS工具
obs configure

# 上传文件到OBS
obs cp ./dist/ obs://tutoring-platform-xxx/ -r
```

#### 3. 配置CDN加速
1. 进入"CDN"服务
2. 创建CDN域名加速：
   - 源站类型：OBS桶域名
   - 业务类型：网站加速
   - 域名：your-domain.com
3. 配置CNAME记录到CDN提供的域名

#### 4. 配置自定义域名
1. 在DNS服务商处添加CNAME记录
2. 指向CDN域名
3. 等待DNS生效

### 方案二：使用华为云ECS（云服务器）

#### 1. 创建ECS实例
1. 进入"弹性云服务器ECS"服务
2. 创建实例：
   - 镜像：CentOS 8.x / Ubuntu 20.04
   - 规格：2核4GB（最低）
   - 系统盘：40GB
   - 带宽：5Mbps

#### 2. 安装Nginx
```bash
# CentOS
sudo yum install -y nginx

# Ubuntu
sudo apt update
sudo apt install -y nginx
```

#### 3. 配置Nginx
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        root /var/www/tutoring-platform;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
}
```

#### 4. 上传文件
```bash
# 使用scp上传
scp -r ./dist/* root@your-server-ip:/var/www/tutoring-platform/
```

#### 5. 启动Nginx
```bash
sudo systemctl start nginx
sudo systemctl enable nginx
```

### 方案三：使用华为云云容器引擎CCE

#### 1. 创建CCE集群
1. 进入"云容器引擎CCE"服务
2. 创建集群：
   - 集群类型：虚拟机集群
   - 集群版本：v1.23+
   - 节点规格：2核4GB

#### 2. 创建Docker镜像
```dockerfile
# Dockerfile
FROM node:16-alpine as build-stage
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine as production-stage
COPY --from=build-stage /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### 3. 构建并推送镜像
```bash
# 登录华为云容器镜像服务
docker login swr.cn-north-4.myhuaweicloud.com

# 构建镜像
docker build -t swr.cn-north-4.myhuaweicloud.com/your-namespace/tutoring-platform:latest .

# 推送镜像
docker push swr.cn-north-4.myhuaweicloud.com/your-namespace/tutoring-platform:latest
```

#### 4. 部署到CCE
1. 在CCE控制台创建工作负载
2. 选择镜像：swr.cn-north-4.myhuaweicloud.com/your-namespace/tutoring-platform:latest
3. 配置服务暴露：NodePort/LoadBalancer
4. 部署应用

## 四、后端API部署

### 1. 准备后端服务
本项目需要后端API支持，可以使用：
- 华为云函数工作流（FunctionGraph）
- 华为云应用运维管理AOM
- 华为云云容器引擎CCE
- 华为云ECS自建

### 2. 配置API地址
修改前端配置：
```typescript
// src/utils/request.ts
const service = axios.create({
  baseURL: 'https://your-api-domain.com/api', // 修改为您的API地址
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})
```

## 五、数据库配置

### 使用华为云RDS
1. 进入"云数据库RDS"服务
2. 创建MySQL实例
3. 配置数据库连接信息
4. 初始化数据库表结构

### 使用华为云DCS（Redis）
1. 进入"分布式缓存服务DCS"服务
2. 创建Redis实例
3. 配置缓存策略

## 六、域名和SSL证书

### 1. 购买域名
在华为云或其他域名服务商购买域名

### 2. 配置SSL证书
1. 进入"SSL证书管理"服务
2. 申请免费SSL证书或购买商业证书
3. 部署证书到CDN或负载均衡

### 3. 配置HTTPS
```nginx
server {
    listen 443 ssl;
    server_name your-domain.com;
    
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    location / {
        root /var/www/tutoring-platform;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
}
```

## 七、监控和日志

### 1. 使用华为云AOM
- 监控应用性能
- 查看日志
- 设置告警

### 2. 使用华为云CES
- 监控资源使用情况
- 设置告警规则

## 八、备份和恢复

### 1. 数据库备份
- 配置RDS自动备份
- 定期手动备份

### 2. 静态文件备份
- OBS版本控制
- 定期同步到本地

## 九、费用优化

### 1. 使用资源包
- 购买流量包、存储包等

### 2. 按需调整配置
- 根据访问量调整规格
- 使用弹性伸缩

### 3. 使用CDN
- 减少流量费用
- 提升访问速度

## 十、安全加固

### 1. 配置WAF
- 启用Web应用防火墙
- 配置防护规则

### 2. 配置DDoS防护
- 启用DDoS高防

### 3. 安全配置
- 配置安全组规则
- 定期更新系统和软件
- 使用强密码

## 常见问题

### 1. 跨域问题
确保API服务器允许前端域名访问：
```
Access-Control-Allow-Origin: https://your-domain.com
```

### 2. 路由刷新404
配置Nginx/Apache重写规则：
```nginx
try_files $uri $uri/ /index.html;
```

### 3. 性能优化
- 启用Gzip压缩
- 配置浏览器缓存
- 使用CDN加速静态资源

## 联系支持

如有问题，请联系：
- 华为云技术支持
- 项目开发团队

---

**部署完成！您的家教平台已成功部署到华为云。**
