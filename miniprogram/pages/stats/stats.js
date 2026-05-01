const api = require('../../utils/api.js')

Page({
  data: {
    vehicles: [],
    selectedVehicleId: null,
    stats: {
      totalExpense: '0.00',
      fuelExpense: '0.00',
      maintenanceExpense: '0.00',
      totalCount: 0,
      fuelCount: 0,
      maintenanceCount: 0
    },
    monthlyStats: [],
    yearlyStats: []
  },

  onLoad() {
    console.log('===== 页面加载 =====')
    api.getUserInfo()
    console.log('数据统计页面加载')
    this.loadVehicles()
  },

  onShow() {
    console.log('数据统计页面显示')
    if (this.data.selectedVehicleId) {
      this.loadStats(this.data.selectedVehicleId)
    }
  },

  loadVehicles() {
    console.log('加载车辆列表')
    api.get('/vehicles').then(res => {
      const vehicles = res.data || []
      console.log('车辆数据:', vehicles)
      this.setData({ vehicles })
      if (vehicles.length > 0 && !this.data.selectedVehicleId) {
        this.setData({ selectedVehicleId: vehicles[0].id })
        this.loadStats(vehicles[0].id)
      }
    }).catch(err => {
      console.error('加载车辆列表失败:', err)
      this.setData({ vehicles: [] })
    })
  },

  onVehicleChange(e) {
    const id = e.detail.value ? this.data.vehicles[e.detail.value].id : null
    console.log('===== 用户操作 =====')
    api.getUserInfo()
    console.log('切换车辆, ID:', id)
    this.setData({ selectedVehicleId: id })
    if (id) {
      this.loadStats(id)
    }
  },

  loadStats(vehicleId) {
    console.log('加载统计数据:', vehicleId)
    Promise.all([
      api.get(`/fuel-expenses?vehicleId=${vehicleId}`),
      api.get(`/maintenance-expenses?vehicleId=${vehicleId}`),
      api.get(`/maintenances?vehicleId=${vehicleId}`)
    ]).then(([fuelRes, maintenanceExpRes, maintenanceRes]) => {
      const fuelExpenses = fuelRes.data || []
      const maintenanceExpenses = maintenanceExpRes.data || []
      const maintenances = maintenanceRes.data || []
      
      const fuelTotal = fuelExpenses.reduce((sum, e) => sum + (e.amount || 0), 0)
      const maintenanceExpTotal = maintenanceExpenses.reduce((sum, e) => sum + (e.amount || 0), 0)
      const maintenanceRecordTotal = maintenances.reduce((sum, m) => sum + (m.cost || 0), 0)
      const maintenanceTotal = maintenanceExpTotal + maintenanceRecordTotal
      
      console.log('加油总计:', fuelTotal, '条数:', fuelExpenses.length)
      console.log('维保费用总计:', maintenanceExpTotal, '条数:', maintenanceExpenses.length)
      console.log('保养记录总计:', maintenanceRecordTotal, '条数:', maintenances.length)
      console.log('保养总计(含维保费用):', maintenanceTotal)
      
      this.setData({
        stats: {
          totalExpense: (fuelTotal + maintenanceTotal).toFixed(2),
          fuelExpense: fuelTotal.toFixed(2),
          maintenanceExpense: maintenanceTotal.toFixed(2),
          totalCount: fuelExpenses.length + maintenanceExpenses.length + maintenances.length,
          fuelCount: fuelExpenses.length,
          maintenanceCount: maintenanceExpenses.length + maintenances.length
        }
      })
    }).catch(err => {
      console.error('加载统计数据失败:', err)
      this.setData({
        stats: {
          totalExpense: '0.00',
          fuelExpense: '0.00',
          maintenanceExpense: '0.00',
          totalCount: 0,
          fuelCount: 0,
          maintenanceCount: 0
        }
      })
    })
  },

  goToFuelExpense() {
    console.log('===== 用户操作 =====')
    api.getUserInfo()
    console.log('点击加油记录')
    wx.navigateTo({ url: '/pages/expense/expense?type=fuel' })
  },

  goToMaintenanceExpense() {
    console.log('===== 用户操作 =====')
    api.getUserInfo()
    console.log('点击维保记录')
    wx.navigateTo({ url: '/pages/expense/expense?type=maintenance' })
  }
})