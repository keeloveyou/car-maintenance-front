# 养车兄弟微信小程序 - 功能检查清单

## ✅ 项目结构检查

### 基础配置
- [x] app.json - 应用配置（页面路由、窗口样式、tabBar）
- [x] app.js - 应用入口（全局数据、本地存储模式）
- [x] app.wxss - 全局样式
- [x] project.config.json - 项目配置
- [x] sitemap.json - 站点地图

### 工具函数
- [x] utils/api.js - API 请求工具（本地存储模式）
- [x] utils/date.js - 日期工具
- [x] utils/money.js - 金额工具
- [x] utils/init-data.js - 测试数据初始化脚本

### 公共组件
- [x] components/empty-state - 空状态组件
- [x] components/form-input - 表单输入组件
- [x] components/date-picker - 日期选择器组件
- [x] components/modal - 确认对话框组件

### 页面文件
- [x] pages/index/index - 首页（车辆列表）
- [x] pages/index/vehicle-form - 车辆表单（添加/编辑）
- [x] pages/maintenance/maintenance - 保养列表
- [x] pages/maintenance/maintenance-form - 保养表单
- [x] pages/expense/expense - 费用列表
- [x] pages/expense/expense-form - 费用表单
- [x] pages/profile/profile - 个人中心
- [x] pages/profile/reminders - 提醒列表
- [x] pages/profile/reminder-form - 提醒表单

### 资源文件
- [x] assets/icons/home.png - 首页图标
- [x] assets/icons/home-active.png - 首页选中图标
- [x] assets/icons/maintenance.png - 保养图标
- [x] assets/icons/maintenance-active.png - 保养选中图标
- [x] assets/icons/expense.png - 费用图标
- [x] assets/icons/expense-active.png - 费用选中图标
- [x] assets/icons/profile.png - 我的图标
- [x] assets/icons/profile-active.png - 我的选中图标
- [x] assets/default-avatar.png - 默认头像

---

## 📋 功能测试步骤

### 1. 初始化测试数据

在微信开发者工具的控制台中运行：
```javascript
require('./utils/init-data.js').initTestData()
```

或直接运行：
```javascript
initTestData()
```

### 2. 首页 - 车辆管理测试

**测试项目：**
- [ ] 页面正常加载，显示车辆列表
- [ ] 点击"添加车辆"按钮，能跳转到表单页面
- [ ] 填写车辆信息并保存
- [ ] 返回后能看到新添加的车辆
- [ ] 点击车辆卡片，能进入编辑页面
- [ ] 修改车辆信息并保存
- [ ] 点击"删除"按钮，弹出确认框
- [ ] 确认删除后，车辆从列表中消失

**测试数据：**
- 品牌：大众
- 车型：帕萨特
- 车牌号：京 A88888
- 购买日期：2020-01-15
- 行驶里程：50000

### 3. 保养页面测试

**测试项目：**
- [ ] 页面正常加载，显示保养列表
- [ ] 选择车辆后，显示该车辆的保养记录
- [ ] 点击"添加保养"按钮，能跳转到表单页面
- [ ] 填写保养信息并保存
- [ ] 返回后能看到新添加的保养记录
- [ ] 点击保养记录，能进入编辑页面
- [ ] 修改保养信息并保存
- [ ] 删除保养记录

**测试数据：**
- 保养类型：常规保养
- 保养日期：2024-01-15
- 保养时里程：45000
- 费用：500
- 备注：更换机油和机滤

### 4. 费用页面测试

**测试项目：**
- [ ] 页面正常加载，默认显示加油费用
- [ ] 切换到"维保"标签，显示维保费用
- [ ] 选择车辆后，显示该车辆的费用记录
- [ ] 点击"添加费用"按钮，能跳转到表单页面
- [ ] 添加加油费用记录
- [ ] 添加维保费用记录
- [ ] 删除费用记录

**加油测试数据：**
- 日期：2024-01-20
- 金额：300
- 里程：46000
- 油量：40 升
- 油价：7.5 元/升
- 是否加满：是
- 加油前是否报警：否
- 上次机油标识：2024-01-15

**维保测试数据：**
- 日期：2024-01-15
- 金额：500
- 里程：45000
- 维保项目：机油滤芯，空气滤芯
- 备注：常规保养

### 5. 我的页面测试

**测试项目：**
- [ ] 页面正常加载，显示用户信息
- [ ] 显示车辆选择器
- [ ] 选择不同车辆，统计数据随之变化
- [ ] 显示总费用、加油费用、维保费用统计
- [ ] 点击"提醒管理"，能跳转到提醒列表

### 6. 提醒管理测试

**测试项目：**
- [ ] 页面正常加载，显示提醒列表
- [ ] 点击"添加提醒"按钮，能跳转到表单页面
- [ ] 添加维保提醒
- [ ] 添加驾照提醒
- [ ] 添加保险提醒
- [ ] 添加年检提醒
- [ ] 编辑提醒
- [ ] 删除提醒

**驾照提醒测试数据：**
- 提醒类型：驾照提醒
- 标题：驾照换证提醒
- 提醒日期：2024-03-01
- 驾照类型：C1
- 领证日期：2014-03-01
- 到期日期：2024-03-01

---

## 🔧 常见问题排查

### 问题 1：页面无法跳转
**原因：** 页面未在 app.json 中注册
**解决：** 检查 app.json 的 pages 数组是否包含目标页面

### 问题 2：组件无法加载
**原因：** 组件路径配置错误
**解决：** 检查页面 JSON 中的 usingComponents 路径是否正确

### 问题 3：数据无法保存
**原因：** 本地存储权限问题
**解决：** 在微信开发者工具中清除缓存后重试

### 问题 4：控制台报错 timeout
**原因：** 网络请求超时
**解决：** 确认 useLocal 配置为 true，使用本地存储模式

---

## 📊 数据模型说明

### vehicles (车辆表)
```javascript
{
  id: String,           // 唯一标识
  brand: String,       // 品牌
  model: String,       // 车型
  plate_number: String, // 车牌号
  purchase_date: String, // 购买日期
  mileage: Number,     // 行驶里程
  created_at: String,  // 创建时间
  updated_at: String   // 更新时间
}
```

### maintenance (保养表)
```javascript
{
  id: String,           // 唯一标识
  vehicle_id: String,   // 关联车辆 ID
  type: String,        // 保养类型
  date: String,        // 保养日期
  mileage: Number,     // 保养时里程
  cost: Number,        // 费用
  remark: String,      // 备注
  created_at: String,  // 创建时间
  updated_at: String   // 更新时间
}
```

### fuel_expenses (加油费用表)
```javascript
{
  id: String,           // 唯一标识
  vehicle_id: String,   // 关联车辆 ID
  date: String,        // 加油日期
  amount: Number,      // 金额
  mileage: Number,     // 行驶里程
  fuel_amount: Number, // 油量（升）
  fuel_price: Number,  // 油价（元/升）
  is_full_tank: Boolean, // 是否加满
  had_fuel_warning: Boolean, // 加油前是否报警
  last_oil_change: String, // 上次机油标识
  remark: String,      // 备注
  created_at: String,  // 创建时间
  updated_at: String   // 更新时间
}
```

### maintenance_expenses (维保费用表)
```javascript
{
  id: String,           // 唯一标识
  vehicle_id: String,   // 关联车辆 ID
  date: String,        // 维保日期
  amount: Number,      // 金额
  mileage: Number,     // 行驶里程
  maintenance_items: String, // 维保子项目
  remark: String,      // 备注
  created_at: String,  // 创建时间
  updated_at: String   // 更新时间
}
```

### reminders (提醒表)
```javascript
{
  id: String,           // 唯一标识
  vehicle_id: String,   // 关联车辆 ID（可选）
  reminder_type: String, // 提醒类型
  title: String,       // 标题
  content: String,     // 内容
  remind_date: String, // 提醒日期
  license_type: String, // 驾照类型（仅驾照提醒）
  issue_date: String,  // 领证日期（仅驾照提醒）
  expire_date: String, // 到期日期（仅驾照/保险/年检提醒）
  is_completed: Boolean, // 是否已完成
  created_at: String,  // 创建时间
  updated_at: String   // 更新时间
}
```

---

## ✅ 完成确认

- [x] 所有页面文件已创建
- [x] 所有组件已创建并配置
- [x] API 工具支持本地存储模式
- [x] 测试数据初始化脚本已创建
- [x] 所有页面已在 app.json 中注册
- [x] 图标资源已创建

**项目已准备就绪，可以开始测试！**
