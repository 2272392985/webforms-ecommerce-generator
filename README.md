# ASP.NET WebForms 商城代码生成器

一个面向 .NET Framework 的 **ASP.NET WebForms 商城网站通用代码生成器**。  
通过可视化配置界面或 `config.json`，可以快速生成一套可直接编译运行的商城解决方案，包含前台页面、后台管理、分层项目、数据库脚本、基础测试数据与常用电商模块。

## 项目简介

这个项目的目标不是只生成一个页面骨架，而是生成一套更接近真实项目交付物的商城源码，包括：

- Visual Studio 解决方案 `.sln`
- `Web / BLL / DAL / Model / Common` 分层项目
- WebForms 页面、母版页、用户中心、后台管理页
- SQL Server / MySQL 建库建表脚本
- 按功能模块生成的测试数据
- 前端样式、脚本、SignalR、邮件模板等配套文件

适合以下场景：

- WebForms 课程设计 / 毕业设计
- 传统 ASP.NET 商城项目原型搭建
- WebForms 电商后台模板快速生成
- 需要按模块裁剪商城代码骨架的开发场景

## 技术栈

- 后端：ASP.NET WebForms
- 目标框架：.NET Framework 4.7.2
- 数据库：SQL Server 2012 / MySQL 8
- 前端：HTML5、CSS3、JavaScript、jQuery
- 实时通信：SignalR（按配置启用）
- 生成器：Node.js + EJS

## 功能清单

### 1. 架构与基础能力

- 两层架构 / 三层架构切换
- SQL Server / MySQL 切换
- 两类用户 / 三类用户切换
- FormsAuthentication 身份认证
- 自定义成员资格提供程序
- 数据库脚本与基础测试数据生成

### 2. 商城核心模块

- 商品分类、商品管理、SKU、商品图片
- 购物车 / 立即购买
- 订单、支付、发货、物流信息
- 商品收藏、浏览历史、商品评价
- 优惠券 / 满减促销
- 首页轮播图、楼层榜单

### 3. 增强模块

- SignalR 实时客服聊天
- 图形验证码
- 邮件通知
- 数据统计图表
- 后台数据导出
- 通知中心
- 回收站（软删除可恢复）
- 库存监控与预测预警

### 4. 后台管理能力

- 搜索
- 分页
- 状态切换
- 增删改查
- 回收站恢复 / 永久删除
- 角色化菜单与权限控制

## 目录结构

```text
ASP.NET网站生成器
├─ templates/          模板目录
├─ output/             生成结果目录（默认已忽略，不提交）
├─ config.json         当前生成配置
├─ configurator.html   可视化配置界面
├─ generator.js        生成核心逻辑
├─ index.js            启动入口（Web 界面 / CLI）
├─ seed-data.js        测试数据生成逻辑
└─ verify.ps1          本地验证脚本
```

## 环境要求

- Node.js 14 及以上
- Visual Studio 2022 或支持 .NET Framework 4.7.2 的开发环境
- SQL Server 2012 或 MySQL 8

## 快速开始

### 1. 安装依赖

```powershell
npm install
```

### 2. 启动可视化配置界面

```powershell
npm start
```

或：

```powershell
node index.js
```

然后在浏览器打开：

[http://localhost:3000](http://localhost:3000)

### 3. 或直接按配置文件生成

先修改根目录下的 `config.json`，再执行：

```powershell
node index.js --cli
```

### 4. 打开生成项目并运行

1. 打开生成后的解决方案 `.sln`
2. 在 `Database` 目录中执行对应数据库脚本
3. 根据本机数据库环境修改 `Web.config` 连接字符串
4. 使用 Visual Studio 编译运行

也可以使用命令行编译：

```powershell
msbuild .\你的项目名.sln /restore /p:Configuration=Debug /p:Platform="Any CPU"
```

## 配置说明

`config.json` 支持以下核心配置：

- `projectName`：生成项目名称
- `architecture`：两层 / 三层
- `userSystem`：两类用户 / 三类用户
- `database`：`sqlserver` / `mysql`
- `seedTheme`：测试数据主题
- `modules`：功能模块开关

示例：

```json
{
  "projectName": "FUzhuang_sqlserver",
  "architecture": "two-layer",
  "userSystem": "three-types",
  "database": "sqlserver",
  "seedTheme": "clothing-male",
  "modules": {
    "shoppingCart": true,
    "homeCarousel": true,
    "floorModules": true,
    "signalRChat": true,
    "productReviews": true,
    "coupons": true,
    "emailNotification": true,
    "dataCharts": true,
    "favorites": true,
    "captcha": true,
    "dataExport": true,
    "browsingHistory": true,
    "rememberMe": true,
    "passwordEncryption": false,
    "notificationCenter": true,
    "recycleBin": true,
    "payment": "mock"
  }
}
```

## 生成示例

### 示例输入

- 项目名：`FUzhuang_sqlserver`
- 架构：两层
- 用户体系：三类用户
- 数据库：SQL Server
- 主题：男装商城
- 模块：购物车、轮播图、评价、聊天、优惠券、图表、通知、回收站等

### 示例输出

```text
output/FUzhuang_sqlserver
├─ Common/
├─ DAL/
├─ Database/
├─ Model/
├─ Web/
├─ FUzhuang_sqlserver.sln
└─ README.md
```

## 界面截图

下面这些位置建议后续补充真实截图，仓库首页展示效果会更完整：

- 可视化配置界面
- 生成后的前台首页
- 商品详情页
- 聊天页 / 客服会话页
- 后台仪表盘
- 后台商品管理页
- 后台预测预警页

你后续可以把截图放到：

```text
docs/screenshots/
```

推荐命名：

- `configurator.png`
- `home.png`
- `product-detail.png`
- `chat.png`
- `admin-dashboard.png`
- `admin-products.png`
- `admin-forecast.png`

## 开发与维护说明

如果你要继续扩展生成器，建议优先关注这些文件：

- `generator.js`：模板渲染、项目输出、后处理逻辑
- `seed-data.js`：测试数据与初始化脚本生成
- `templates/`：所有页面、类库、SQL、配置模板
- `index.js`：本地配置服务与 CLI 入口

## 注意事项

- `output/` 为生成产物目录，默认不纳入 Git 管理
- `node_modules/` 默认不提交
- 若生成的是 SQL Server 项目，建议使用 UTF-8 编码执行 SQL 脚本
- 若启用了 SignalR、邮件、支付等模块，请根据本机环境补充对应配置

## 路线图

- [x] 支持两层 / 三层架构
- [x] 支持 SQL Server / MySQL
- [x] 支持主要商城业务模块勾选生成
- [x] 支持后台图表、通知、回收站、预测预警
- [x] 支持基础测试数据自动生成
- [ ] 补充更多主题风格模板
- [ ] 提供更完整的截图与演示说明
- [ ] 增加自动化验证脚本与配置矩阵测试
- [ ] 提供更细粒度的模块依赖校验

## 参与贡献

欢迎通过以下方式一起完善项目：

- 提交 Issue
- 提交 Pull Request
- 补充模板、示例配置与截图
- 改进 README、部署说明和验证脚本

## 开源说明

本项目适合作为学习、课程设计、项目原型或二次开发基础使用。  
如果你基于本项目做了扩展，欢迎继续完善并开源。
