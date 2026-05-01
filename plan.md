# 《养车兄弟》微信小程序开发计划

## 1. 项目概述

**项目名称**: 养车兄弟  
**项目类型**: 微信小程序  
**核心功能**: 车辆信息管理、保养项目跟踪、日常费用记录、保养提醒功能  
**目标用户**: 私家车车主

---

## 2. 页面结构规划

| 页面 | 路径 | 功能说明 |
|------|------|----------|
| 首页 | pages/index/index | 车辆列表、车辆详情、快速入口 |
| 保养 | pages/maintenance/maintenance | 保养记录列表、添加保养、保养提醒 |
| 费用 | pages/expense/expense | 费用记录列表、添加费用 |
| 我的 | pages/profile/profile | 个人中心、设置、数据统计、驾照换证提醒 |

---

## 3. 开发任务清单

### 3.1 项目基础配置
- [ ] 创建 app.json 全局配置（页面路由、窗口样式、tabBar）
- [ ] 创建 app.js 全局逻辑（应用生命周期、数据存储）
- [ ] 创建 app.wxss 全局样式

### 3.2 首页 - 车辆管理
- [ ] 创建首页目录和文件结构
- [ ] 实现车辆列表展示
- [ ] 实现添加车辆功能
- [ ] 实现编辑/删除车辆功能
- [ ] 实现车辆详情展示

### 3.3 保养页面
- [ ] 创建保养页面目录和文件结构
- [ ] 实现保养记录列表（按车辆分类展示）
- [ ] 实现添加保养记录（关联具体车辆）
- [ ] 实现编辑/删除保养记录
- [ ] 实现保养提醒功能（到期自动提醒）
- [ ] 支持多种提醒类型（保养到期、保险、年检等）

### 3.4 费用页面
- [ ] 创建费用页面目录和文件结构
- [ ] 实现费用记录列表（按车辆分类，按加油/维保分类）
- [ ] 实现添加费用记录（关联具体车辆，支持加油/维保类型）
- [ ] 实现编辑/删除费用记录

### 3.5 我的页面
- [ ] 创建我的页面目录和文件结构
- [ ] 实现个人中心展示
- [ ] 实现数据统计功能（按车辆切入，支持整体费用、加油费用、维保费用三种统计模式）
- [ ] 实现设置入口
- [ ] 实现驾照换证提醒功能

### 3.6 公共组件
- [ ] 创建空状态组件 EmptyState
- [ ] 创建表单输入组件 FormInput
- [ ] 创建日期选择器组件 DatePicker
- [ ] 创建确认对话框组件 Modal

### 3.7 工具函数
- [ ] 创建数据存储工具 StorageUtil
- [ ] 创建日期格式化工具 DateUtil
- [ ] 创建金额格式化工具 MoneyUtil

---

## 4. 技术实现方案

### 4.1 数据存储
- 使用 wx.getStorageSync / wx.setStorageSync 本地存储
- 数据结构采用分表存储：vehicles, maintenance, expenses

### 4.2 页面间通信
- 使用 wx.navigateTo 带参数跳转
- 使用全局数据 app.globalData 共享状态

### 4.3 UI 框架
- 使用原生微信小程序组件
- 采用 Flex 布局
- 统一使用 vant-weapp 风格的设计规范

---

## 5. 验收标准

1. 所有页面可以正常加载和显示
2. 车辆信息可以正常添加、编辑、删除
3. 保养记录可以正常添加、编辑、删除
4. 费用记录可以正常添加、编辑、删除
5. 保养提醒功能可以正常工作
6. 驾照换证提醒功能可以正常工作
7. 数据可以正确持久化存储
8. 页面交互流畅，无明显卡顿

---

## 6. 预计文件结构

```
├── app.js
├── app.json
├── app.wxss
├── project.config.json
├── sitemap.json
├── utils/
│   ├── storage.js
│   ├── date.js
│   └── money.js
├── components/
│   ├── empty-state/
│   ├── form-input/
│   ├── date-picker/
│   └── modal/
└── pages/
    ├── index/
    │   ├── index.js
    │   ├── index.json
    │   ├── index.wxml
    │   └── index.wxss
    ├── maintenance/
    │   ├── maintenance.js
    │   ├── maintenance.json
    │   ├── maintenance.wxml
    │   └── maintenance.wxss
    ├── expense/
    │   ├── expense.js
    │   ├── expense.json
    │   ├── expense.wxml
    │   └── expense.wxss
    └── profile/
        ├── profile.js
        ├── profile.json
        ├── profile.wxml
        └── profile.wxss
```
