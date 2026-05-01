const app = getApp()
const { API, ReminderUtils } = app

Page({
  data: {
    vehicles: [],
    showModal: false,
    deleteId: null,
    slideButtons: [
      {
        type: 'warn',
        text: '删除',
        extClass: 'slideview-delete'
      }
    ],
    dialogButtons: [
      { text: '取消', className: 'dialog-cancel' },
      { text: '删除', type: 'warn' }
    ]
  },

  onLoad() {
    console.log('===== 小程序启动 =====')
    API.getUserInfo()
    console.log('首页加载')
    this.loadVehicles()
  },

  onShow() {
    console.log('首页显示')
    this.loadVehicles()
    
    // 更新自定义 tabBar 选中状态
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 })
    }
  },

  loadVehicles() {
    console.log('加载车辆列表')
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
      
      const vehiclesWithStatus = vehicles.map(vehicle => {
        const allReminders = ReminderUtils.getAllReminders([vehicle], licenseList, maintenances)
        const vehicleReminders = allReminders.filter(r => r.vehicle_id === vehicle.id)
        
        // 驾照、保险、车检提醒始终显示，保养提醒显示30天内和超期的
        const filteredReminders = vehicleReminders.filter(r => {
          const isMaintenance = r.reminder_type && r.reminder_type.startsWith('maintenance')
          if (isMaintenance) {
            // 保养提醒：显示30天内和超期的（days_until <= 30 包括超期的负数）
            return r.days_until !== null && r.days_until <= 30
          }
          // 驾照、保险、车检：始终显示
          return true
        })
        
        return {
          ...vehicle,
          hasUrgentReminder: filteredReminders.length > 0,
          urgentReminderCount: filteredReminders.length
        }
      })
      
      console.log('车辆数据:', vehiclesWithStatus)
      this.setData({ vehicles: vehiclesWithStatus })
    }).catch(err => {
      API.hideLoading()
      console.error('加载车辆列表失败:', err)
      // 如果是登录错误，不重复显示 toast
      if (!err.isLoginError) {
        API.showToast(err.message || '加载车辆列表失败')
      }
      this.setData({ vehicles: [] })
    })
  },

  onAddVehicle() {
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('点击添加车辆')
    wx.navigateTo({
      url: '/pages/index/vehicle-form?mode=add',
      fail: (err) => {
        console.error('导航失败:', err)
        API.showToast('页面加载失败')
      }
    })
  },

  onEditVehicle(e) {
    const id = e.currentTarget.dataset.id
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('编辑车辆, ID:', id)
    wx.navigateTo({ url: `/pages/index/vehicle-form?mode=edit&id=${id}` })
  },

  onSlideTap(e) {
    const id = e.currentTarget.dataset.id
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('滑动删除车辆, ID:', id)
    this.setData({
      showModal: true,
      deleteId: id
    })
  },

  onDialogTap(e) {
    const index = e.detail.index
    if (index === 1) {
      this.confirmDelete()
    } else {
      this.cancelDelete()
    }
  },

  confirmDelete() {
    const { deleteId } = this.data
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('确认删除车辆, ID:', deleteId)
    API.showLoading('删除中...')
    API.del(`/vehicles/${deleteId}`).then(() => {
      API.hideLoading()
      API.showToast('删除成功', 'success')
      this.setData({ showModal: false, deleteId: null })
      this.loadVehicles()
    }).catch(err => {
      API.hideLoading()
      console.error('删除失败:', err)
      API.showToast(err.message || '删除失败')
    })
  },

  cancelDelete() {
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('取消删除')
    this.setData({ showModal: false, deleteId: null })
  }
})
