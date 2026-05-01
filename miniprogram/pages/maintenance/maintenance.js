const app = getApp()
const { API, MoneyUtils, DateUtils } = app

Page({
  data: {
    maintenances: [],
    vehicles: [],
    selectedVehicleId: null,
    showModal: false,
    deleteId: null,
    slideButtons: [
      {
        type: 'warn',
        text: '删除'
      }
    ],
    dialogButtons: [
      { text: '取消', className: 'dialog-cancel' },
      { text: '删除', type: 'warn' }
    ]
  },

  onLoad() {
    console.log('===== 页面加载 =====')
    API.getUserInfo()
    console.log('保养页面加载')
    this.loadVehicles()
  },

  onShow() {
    console.log('保养页面显示')
    if (this.data.selectedVehicleId) {
      this.loadMaintenances(this.data.selectedVehicleId)
    }
    
    // 更新自定义 tabBar 选中状态
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 })
    }
  },

  loadVehicles() {
    console.log('加载车辆列表')
    API.showLoading('加载中...')
    API.get('/vehicles').then(res => {
      API.hideLoading()
      const vehicles = res.data || []
      console.log('车辆数据:', vehicles)
      this.setData({ vehicles })
      if (vehicles.length > 0 && !this.data.selectedVehicleId) {
        this.setData({ selectedVehicleId: vehicles[0].id })
        this.loadMaintenances(vehicles[0].id)
      }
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

  loadMaintenances(vehicleId) {
    console.log('加载保养记录:', vehicleId)
    API.showLoading('加载中...')
    API.get(`/maintenances?vehicleId=${vehicleId}`).then(res => {
      API.hideLoading()
      let list = res.data || []
      list = list.map(item => ({
        ...item,
        date_formatted: DateUtils.formatDate(item.date),
        cost_formatted: MoneyUtils.formatMoney(item.cost)
      }))
      console.log('保养记录:', list)
      this.setData({ maintenances: list })
    }).catch(err => {
      API.hideLoading()
      console.error('加载保养记录失败:', err)
      // 如果是登录错误，不重复显示 toast
      if (!err.isLoginError) {
        API.showToast(err.message || '加载保养记录失败')
      }
      this.setData({ maintenances: [] })
    })
  },

  onVehicleChange(e) {
    const id = e.detail.value !== undefined ? this.data.vehicles[e.detail.value].id : null
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('切换车辆, ID:', id)
    this.setData({ selectedVehicleId: id })
    if (id) {
      this.loadMaintenances(id)
    }
  },

  onAddMaintenance() {
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('点击添加保养记录')
    if (!this.data.selectedVehicleId) {
      return API.showToast('请先选择车辆')
    }
    wx.navigateTo({ 
      url: `/pages/maintenance/maintenance-form?mode=add&vehicleId=${this.data.selectedVehicleId}` 
    })
  },

  onEditMaintenance(e) {
    const id = e.currentTarget.dataset.id
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('编辑保养记录, ID:', id)
    wx.navigateTo({ url: `/pages/maintenance/maintenance-form?mode=edit&id=${id}` })
  },

  onSlideTap(e) {
    const id = e.currentTarget.dataset.id
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('滑动删除保养记录, ID:', id)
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
    const { deleteId, selectedVehicleId } = this.data
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('确认删除保养记录, ID:', deleteId)
    API.showLoading('删除中...')
    API.del(`/maintenances/${deleteId}`).then(() => {
      API.hideLoading()
      API.showToast('删除成功', 'success')
      this.setData({ showModal: false, deleteId: null })
      this.loadMaintenances(selectedVehicleId)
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
