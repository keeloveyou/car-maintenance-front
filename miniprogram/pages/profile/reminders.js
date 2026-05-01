const app = getApp()
const { API, DateUtils, ReminderUtils } = app

Page({
  data: {
    vehicles: [],
    licenseList: [],
    allReminders: [],
    filteredReminders: [],
    activeTab: 'all', // 'all' | 'license' | vehicleId
    tabs: []
  },

  onLoad() {
    console.log('===== 页面加载 =====')
    API.getUserInfo()
    console.log('提醒页面加载')
    this.loadData()
  },

  onShow() {
    console.log('提醒页面显示')
    this.loadData()
  },

  loadData() {
    console.log('加载数据')
    API.showLoading('加载中...')
    
    Promise.all([
      API.get('/vehicles'),
      API.get('/driver-licenses'),
      API.get('/maintenances')
    ]).then(([vehiclesRes, licenseRes, maintenancesRes]) => {
      API.hideLoading()
      
      const vehicles = vehiclesRes.data || []
      const licenseList = licenseRes.data || []
      const maintenances = maintenancesRes.data || []
      
      // 生成所有提醒
      const allReminders = ReminderUtils.getAllReminders(vehicles, licenseList, maintenances)
      
      // 构建标签页数据
      const tabs = this.buildTabs(vehicles)
      
      this.setData({ 
        vehicles,
        licenseList,
        allReminders,
        tabs
      })
      
      this.filterReminders()
    }).catch(err => {
      API.hideLoading()
      console.error('加载数据失败:', err)
      API.showToast(err.message || '加载数据失败')
    })
  },

  buildTabs(vehicles) {
    const tabs = [
      { id: 'all', label: '全部' },
      { id: 'license', label: '驾照' }
    ]
    
    vehicles.forEach(vehicle => {
      tabs.push({
        id: vehicle.id,
        label: vehicle.plate_number || `${vehicle.brand} ${vehicle.model}`
      })
    })
    
    return tabs
  },

  onTabChange(e) {
    const tabId = e.currentTarget.dataset.id
    console.log('切换标签:', tabId)
    this.setData({ activeTab: tabId })
    this.filterReminders()
  },

  filterReminders() {
    const { allReminders, activeTab } = this.data
    
    if (activeTab === 'all') {
      this.setData({ filteredReminders: allReminders })
    } else if (activeTab === 'license') {
      const licenseReminders = allReminders.filter(r => 
        r.reminder_type === 'license'
      )
      this.setData({ filteredReminders: licenseReminders })
    } else {
      // 具体车辆
      const vehicleReminders = allReminders.filter(r => r.vehicle_id === activeTab)
      this.setData({ filteredReminders: vehicleReminders })
    }
  },

  getTypeName(type) {
    const map = {
      license: '驾照到期',
      license_inspection: '驾照审验',
      insurance_compulsory: '交强险',
      insurance_commercial: '商业险',
      inspection: '车辆年检'
    }
    return map[type] || '其他'
  },

  getDaysUntilText(daysUntil) {
    if (daysUntil === null) return ''
    if (daysUntil < 0) return `已过期${Math.abs(daysUntil)}天`
    if (daysUntil === 0) return '今天'
    if (daysUntil === 1) return '明天'
    return `${daysUntil}天后`
  },

  getUrgencyClass(daysUntil) {
    if (daysUntil === null) return ''
    if (daysUntil < 0) return 'urgency-expired'
    if (daysUntil <= 7) return 'urgency-soon'
    if (daysUntil <= 30) return 'urgency-medium'
    return 'urgency-normal'
  }
})
