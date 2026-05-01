/**
 * 初始化测试数据
 * 在微信开发者工具的控制台中运行此函数来初始化测试数据
 */

function initTestData() {
  console.log('开始初始化测试数据...')
  
  // 初始化车辆数据
  const vehicles = [
    {
      id: 'test-vehicle-001',
      brand: '大众',
      model: '帕萨特',
      plate_number: '京 A88888',
      purchase_date: '2020-01-15',
      mileage: 50000,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: 'test-vehicle-002',
      brand: '丰田',
      model: '凯美瑞',
      plate_number: '沪 B66666',
      purchase_date: '2021-06-20',
      mileage: 30000,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ]
  
  wx.setStorageSync('vehicles', JSON.stringify(vehicles))
  console.log('✓ 车辆数据初始化完成')
  
  // 初始化保养数据
  const maintenance = [
    {
      id: 'test-maintenance-001',
      vehicle_id: 'test-vehicle-001',
      type: '常规保养',
      date: '2024-01-15',
      mileage: 45000,
      cost: 500,
      remark: '更换机油和机滤',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ]
  
  wx.setStorageSync('maintenance', JSON.stringify(maintenance))
  console.log('✓ 保养数据初始化完成')
  
  // 初始化加油费用数据
  const fuelExpenses = [
    {
      id: 'test-fuel-001',
      vehicle_id: 'test-vehicle-001',
      date: '2024-01-20',
      amount: 300,
      mileage: 46000,
      fuel_amount: 40,
      fuel_price: 7.5,
      is_full_tank: true,
      had_fuel_warning: false,
      last_oil_change: '2024-01-15',
      remark: '加满 95 号汽油',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ]
  
  wx.setStorageSync('fuel_expenses', JSON.stringify(fuelExpenses))
  console.log('✓ 加油费用数据初始化完成')
  
  // 初始化维保费用数据
  const maintenanceExpenses = [
    {
      id: 'test-maint-exp-001',
      vehicle_id: 'test-vehicle-001',
      date: '2024-01-15',
      amount: 500,
      mileage: 45000,
      maintenance_items: '机油滤芯，空气滤芯',
      remark: '常规保养',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ]
  
  wx.setStorageSync('maintenance_expenses', JSON.stringify(maintenanceExpenses))
  console.log('✓ 维保费用数据初始化完成')
  
  // 初始化提醒数据
  const reminders = [
    {
      id: 'test-reminder-001',
      vehicle_id: 'test-vehicle-001',
      reminder_type: 'maintenance',
      title: '下次保养提醒',
      content: '车辆已行驶 50000 公里，建议进行保养',
      remind_date: '2024-02-15',
      is_completed: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: 'test-reminder-002',
      reminder_type: 'license',
      title: '驾照换证提醒',
      content: '驾照即将到期，请及时换证',
      remind_date: '2024-03-01',
      license_type: 'C1',
      issue_date: '2014-03-01',
      expire_date: '2024-03-01',
      is_completed: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ]
  
  wx.setStorageSync('reminders', JSON.stringify(reminders))
  console.log('✓ 提醒数据初始化完成')
  
  console.log('🎉 测试数据初始化完成！请刷新页面查看效果。')
  console.log('提示：可以在控制台查看存储的数据：')
  console.log('  - 车辆：JSON.parse(wx.getStorageSync("vehicles"))')
  console.log('  - 保养：JSON.parse(wx.getStorageSync("maintenance"))')
  console.log('  - 加油：JSON.parse(wx.getStorageSync("fuel_expenses"))')
  console.log('  - 维保：JSON.parse(wx.getStorageSync("maintenance_expenses"))')
  console.log('  - 提醒：JSON.parse(wx.getStorageSync("reminders"))')
}

// 清除测试数据
function clearTestData() {
  console.log('开始清除测试数据...')
  wx.removeStorageSync('vehicles')
  wx.removeStorageSync('maintenance')
  wx.removeStorageSync('fuel_expenses')
  wx.removeStorageSync('maintenance_expenses')
  wx.removeStorageSync('reminders')
  console.log('✓ 测试数据已清除')
}

// 导出函数
module.exports = { initTestData, clearTestData }

// 自动执行（如果在控制台直接运行此文件）
console.log('测试数据初始化脚本已加载')
console.log('请在控制台运行：initTestData() 来初始化测试数据')
console.log('或在控制台运行：clearTestData() 来清除测试数据')
