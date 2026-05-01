# 《养车兄弟》微信小程序技术架构文档

## 1. 技术架构概述

### 1.1 整体架构

本项目采用前后端分离架构：

- **前端**：微信小程序原生框架（WXML、WXSS、JavaScript）
- **后端**：独立后端服务（RESTful API）
- **数据库**：Supabase（PostgreSQL）
- **数据交互**：HTTP 请求 + 页面间跳转传参

### 1.2 技术栈

| 层级 | 技术选型 | 说明 |
|------|----------|------|
| 框架 | 微信小程序原生框架 | 不使用第三方UI框架 |
| 样式 | WXSS | 支持 CSS 特性 |
| 脚本 | JavaScript | ES6+ 语法 |
| 后端 | Node.js/Express | 独立后端服务 |
| 数据库 | Supabase | PostgreSQL 数据库 |
| 构建 | 微信开发者工具 | 编译运行 |

---

## 2. 项目结构

```
├── miniprogram/           # 微信小程序前端
│   ├── app.js            # 应用入口
│   ├── app.json          # 应用配置
│   ├── app.wxss          # 全局样式
│   ├── project.config.json # 项目配置
│   ├── sitemap.json     # 站点地图
│   ├── utils/           # 工具函数
│   │   ├── api.js       # API 请求工具
│   │   ├── date.js      # 日期工具
│   │   └── money.js     # 金额工具
│   ├── components/       # 公共组件
│   │   ├── empty-state/ # 空状态组件
│   │   ├── form-input/  # 表单输入组件
│   │   ├── date-picker/ # 日期选择器组件
│   │   └── modal/       # 确认对话框组件
│   └── pages/           # 页面
│       ├── index/       # 首页（车辆管理）
│       ├── maintenance/ # 保养页面
│       ├── expense/     # 费用页面
│       └── profile/     # 我的页面
│
└── server/               # 后端服务
    ├── index.js         # 服务入口
    ├── routes/          # 路由
    ├── controllers/    # 控制器
    ├── config/         # 配置文件
    └── supabase.js     # Supabase 客户端配置
```

---

## 3. 数据模型设计

### 3.1 车辆表（vehicles）

```javascript
{
  id: UUID,            // Supabase 自动生成唯一标识
  brand: String,       // 品牌
  model: String,       // 车型
  plate_number: String, // 车牌号
  purchase_date: String, // 购买日期
  registration_date: String, // 车辆登记日期（新增）
  insurance_compulsory_date: String, // 交强险有效期止（新增）
  insurance_commercial_date: String, // 商业险有效期止（新增）
  mileage: Number,     // 行驶里程
  created_at: TIMESTAMP, // 创建时间
  updated_at: TIMESTAMP  // 更新时间
}
```

### 3.2 保养表（maintenance）

```javascript
{
  id: UUID,            // Supabase 自动生成唯一标识
  vehicle_id: UUID,    // 关联车辆ID
  type: String,        // 保养类型
  date: String,        // 保养日期
  mileage: Number,      // 保养时里程
  cost: Number,        // 费用
  remark: String,      // 备注
  reminder_date: String, // 提醒日期
  created_at: TIMESTAMP, // 创建时间
  updated_at: TIMESTAMP  // 更新时间
}
```

### 3.3 加油费用表（fuel_expenses）

```javascript
{
  id: UUID,            // Supabase 自动生成唯一标识
  vehicle_id: UUID,    // 关联车辆ID
  date: String,        // 加油日期
  amount: Number,      // 加油金额
  mileage: Number,     // 行驶里程
  fuel_amount: Number, // 油量（升）
  fuel_price: Number,  // 油价（元/升）
  is_full_tank: Boolean, // 是否加满
  had_fuel_warning: Boolean, // 加油前是否报警
  last_oil_change: String, // 上次机油标识
  remark: String,      // 备注
  created_at: TIMESTAMP, // 创建时间
  updated_at: TIMESTAMP  // 更新时间
}
```

### 3.4 维保费用表（maintenance_expenses）

```javascript
{
  id: UUID,            // Supabase 自动生成唯一标识
  vehicle_id: UUID,    // 关联车辆ID
  date: String,        // 维保日期
  amount: Number,      // 维保金额
  mileage: Number,     // 行驶里程
  maintenance_items: String, // 维保子项目，多个项目用逗号分隔
                           // 可选值：空调滤芯、空气滤芯、机油滤芯、机油、刹车片、雨刷、电瓶、轮胎、其他
  remark: String,      // 备注
  created_at: TIMESTAMP, // 创建时间
  updated_at: TIMESTAMP  // 更新时间
}
```

### 3.5 驾照信息表（driver_licenses）（新增）

```javascript
{
  id: UUID,            // Supabase 自动生成唯一标识
  openid: String,      // 用户 OpenID
  driving_type: String, // 准驾车型
  license_expire_date: String, // 驾驶证有效期止
  inspection_expire_date: String, // 审验有效期止
  created_at: TIMESTAMP, // 创建时间
  updated_at: TIMESTAMP  // 更新时间
}
```

### 3.6 提醒表（reminders）（保留但不再使用）

```javascript
{
  id: UUID,            // Supabase 自动生成唯一标识
  vehicle_id: UUID,    // 关联车辆ID，仅维保/保险/年检提醒使用
  reminder_type: String, // 提醒类型：maintenance（维保提醒）、license（驾照提醒）、insurance（保险提醒）、inspection（年检提醒）
  title: String,       // 提醒标题
  content: String,     // 提醒内容
  remind_date: String, // 提醒日期
  license_type: String, // 驾照类型，仅驾照提醒使用
  issue_date: String,  // 领证日期，仅驾照提醒使用
  expire_date: String, // 到期日期，驾照/保险/年检提醒使用
  is_completed: Boolean, // 是否已完成
  created_at: TIMESTAMP, // 创建时间
  updated_at: TIMESTAMP  // 更新时间
}
```

**注意**：提醒表保留在数据库中，但前端已不再使用。所有提醒现在均由系统根据以下信息实时计算生成：
- **驾照提醒**：根据 driver_licenses 表中的信息
- **保险提醒**：根据 vehicles 表中的保险日期
- **年检提醒**：根据 vehicles 表中的登记日期自动计算

---

## 4. 页面设计

### 4.1 首页（pages/index/index）

**功能**：车辆列表管理

**页面结构**：
- 车辆列表展示区
- 添加车辆按钮
- 车辆卡片（点击进入详情/编辑）

**交互流程**：
1. 进入页面 → 加载车辆列表
2. 点击添加 → 进入添加车辆页面
3. 点击车辆卡片 → 进入编辑页面

### 4.2 保养页面（pages/maintenance/maintenance）

**功能**：保养记录管理

**页面结构**：
- 车辆筛选器
- 保养记录列表
- 添加保养按钮

**提醒说明**：保养提醒功能已整合至「我的」页面

### 4.3 费用页面（pages/expense/expense）

**功能**：费用记录管理

**页面结构**：
- 车辆筛选器
- 费用类型筛选（加油/维保）
- 费用记录列表
- 添加费用按钮

### 4.4 我的页面（pages/profile/profile）

**功能**：个人中心、数据统计、提醒管理

**页面结构**：
- 个人头像/昵称区
- 数据统计入口
- 提醒管理入口（维保提醒、驾照提醒、保险提醒、年检提醒）
- 设置入口

**数据统计**：
- 按车辆统计
- 支持整体费用、加油费用、维保费用筛选

---

## 5. 接口设计

### 5.1 API 接口

后端使用 Node.js/Express 提供 RESTful API，数据存储使用 Supabase（PostgreSQL）：

| 方法 | 说明 | 请求方式 |
|------|------|----------|
| 获取车辆列表 | GET /api/vehicles | GET |
| 添加车辆 | POST /api/vehicles | POST |
| 更新车辆 | PUT /api/vehicles/:id | PUT |
| 删除车辆 | DELETE /api/vehicles/:id | DELETE |
| 获取保养记录 | GET /api/maintenances?vehicleId=xxx | GET |
| 添加保养记录 | POST /api/maintenances | POST |
| 更新保养记录 | PUT /api/maintenances/:id | PUT |
| 删除保养记录 | DELETE /api/maintenances/:id | DELETE |
| 获取加油费用 | GET /api/fuel-expenses?vehicleId=xxx | GET |
| 添加加油费用 | POST /api/fuel-expenses | POST |
| 更新加油费用 | PUT /api/fuel-expenses/:id | PUT |
| 删除加油费用 | DELETE /api/fuel-expenses/:id | DELETE |
| 获取维保费用 | GET /api/maintenance-expenses?vehicleId=xxx | GET |
| 添加维保费用 | POST /api/maintenance-expenses | POST |
| 更新维保费用 | PUT /api/maintenance-expenses/:id | PUT |
| 删除维保费用 | DELETE /api/maintenance-expenses/:id | DELETE |
| 获取驾照信息 | GET /api/driver-licenses | GET |
| 添加驾照信息 | POST /api/driver-licenses | POST |
| 更新驾照信息 | PUT /api/driver-licenses/:id | PUT |
| 删除驾照信息 | DELETE /api/driver-licenses/:id | DELETE |

**注意**：提醒相关接口（GET/POST/PUT/DELETE /api/reminders）保留在后端，但前端已不再使用。

### 5.2 API 请求工具

前端提供统一的 API 请求封装（utils/api.js），包含：
- request() - 通用请求方法
- get() - GET 请求
- post() - POST 请求
- put() - PUT 请求
- delete() - DELETE 请求

### 5.3 工具接口

**DateUtil**：
- formatDate(date, format) - 格式化日期
- getDaysBetween(start, end) - 计算日期差
- addDays(date, days) - 日期加减

**MoneyUtil**：
- formatMoney(amount) - 格式化金额
- sum(amounts) - 金额汇总

---

## 6. 组件设计

### 6.1 EmptyState 组件

**用途**：数据为空时显示

**属性**：
- icon: String - 图标
- text: String - 提示文字

### 6.2 FormInput 组件

**用途**：表单输入

**属性**：
- label: String - 标签
- value: String - 值
- placeholder: String - 占位符
- type: String - 输入类型

### 6.3 DatePicker 组件

**用途**：日期选择

**属性**：
- value: String - 日期值
- start: String - 开始日期
- end: String - 结束日期

### 6.4 Modal 组件

**用途**：确认对话框

**属性**：
- show: Boolean - 显示状态
- title: String - 标题
- content: String - 内容

---

## 7. 开发规范

### 7.1 文件命名规范

- 页面目录：下划线命名法（如 `pages/index/`）
- 页面文件：小写字母（如 `index.js`）
- 组件目录：下划线命名法（如 `components/empty-state/`）

### 7.2 代码规范

- WXML 缩进 2 空格
- WXSS 缩进 2 空格
- JavaScript 使用 ES6+ 语法
- 变量命名采用 camelCase
- 常量命名采用 UPPER_SNAKE_CASE

### 7.3 目录结构规范

每个页面包含以下文件：
- `.js` - 逻辑脚本
- `.json` - 页面配置
- `.wxml` - 页面模板
- `.wxss` - 页面样式

---

## 8. 注意事项

### 8.1 最小化开发原则

- 只实现文档中明确列出的功能
- 不添加额外的扩展功能
- 不实现部署、监控、限流等非必要功能

### 8.2 前后端分离

- 前端为微信小程序，使用 HTTP 请求调用后端 API
- 后端为独立服务，使用 Node.js/Express 搭建
- 数据库使用 Supabase（PostgreSQL）存储数据
- 通过 RESTful API 进行数据交互

### 8.3 性能优化

- 减少不必要的数据请求
- 合理使用setData
- 避免频繁操作存储
