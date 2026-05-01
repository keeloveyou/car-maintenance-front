const app = getApp()
const { API, MoneyUtils, DateUtils } = app

Page({
  data: {
    vehicles: [],
    selectedVehicleId: null,
    currentTab: 'fuel',
    fuelExpenses: [],
    maintenanceExpenses: [],
    showModal: false,
    deleteId: null,
    deleteType: '',
    tabs: [
      { title: '加油' },
      { title: '维保' }
    ],
    slideButtons: [
      {
        type: 'default',
        text: '编辑',
        extClass: 'edit-btn'
      },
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
    console.log('费用页面加载')
    this.loadVehicles()
  },

  onShow() {
    console.log('费用页面显示')
    if (this.data.selectedVehicleId) {
      this.loadExpenses(this.data.selectedVehicleId)
    }
    
    // 更新自定义 tabBar 选中状态
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 })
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
        this.loadExpenses(vehicles[0].id)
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

  loadExpenses(vehicleId) {
    console.log('加载费用记录:', vehicleId)
    API.showLoading('加载中...')
    Promise.all([
      API.get(`/fuel-expenses?vehicleId=${vehicleId}`),
      API.get(`/maintenance-expenses?vehicleId=${vehicleId}`)
    ]).then(([fuelRes, maintenanceRes]) => {
      API.hideLoading()
      let fuelExpenses = fuelRes.data || []
      let maintenanceExpenses = maintenanceRes.data || []
      
      fuelExpenses = fuelExpenses.map(item => ({
        ...item,
        date_formatted: DateUtils.formatDate(item.date),
        amount_formatted: MoneyUtils.formatMoney(item.amount)
      }))
      
      maintenanceExpenses = maintenanceExpenses.map(item => ({
        ...item,
        date_formatted: DateUtils.formatDate(item.date),
        amount_formatted: MoneyUtils.formatMoney(item.amount)
      }))
      
      console.log('加油费用:', fuelExpenses)
      console.log('保养费用:', maintenanceExpenses)
      this.setData({ fuelExpenses, maintenanceExpenses })
    }).catch(err => {
      API.hideLoading()
      console.error('加载费用记录失败:', err)
      // 如果是登录错误，不重复显示 toast
      if (!err.isLoginError) {
        API.showToast(err.message || '加载费用记录失败')
      }
      this.setData({ fuelExpenses: [], maintenanceExpenses: [] })
    })
  },

  onVehicleChange(e) {
    const id = e.detail.value !== undefined ? this.data.vehicles[e.detail.value].id : null
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('切换车辆, ID:', id)
    this.setData({ selectedVehicleId: id })
    if (id) {
      this.loadExpenses(id)
    }
  },

  switchTab(e) {
    const tab = e.detail.index === 0 ? 'fuel' : 'maintenance'
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('切换标签:', tab === 'fuel' ? '加油' : '维保')
    this.setData({ currentTab: tab })
  },

  onAddExpense() {
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('点击添加费用记录')
    if (!this.data.selectedVehicleId) {
      return API.showToast('请先选择车辆')
    }
    const type = this.data.currentTab
    wx.navigateTo({
      url: `/pages/expense/expense-form?mode=add&type=${type}&vehicleId=${this.data.selectedVehicleId}`
    })
  },

  onAddFuel() {
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('点击添加加油记录')
    if (!this.data.selectedVehicleId) {
      return API.showToast('请先选择车辆')
    }
    wx.navigateTo({
      url: `/pages/expense/expense-form?mode=add&type=fuel&vehicleId=${this.data.selectedVehicleId}`
    })
  },

  onAddMaintenance() {
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('点击添加维保记录')
    if (!this.data.selectedVehicleId) {
      return API.showToast('请先选择车辆')
    }
    wx.navigateTo({
      url: `/pages/expense/expense-form?mode=add&type=maintenance&vehicleId=${this.data.selectedVehicleId}`
    })
  },

  onSlideTap(e) {
    const id = e.currentTarget.dataset.id
    const type = e.currentTarget.dataset.type
    const index = e.detail.index
    
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    
    if (index === 0) {
      console.log('点击编辑费用记录, ID:', id, '类型:', type)
      wx.navigateTo({
        url: `/pages/expense/expense-form?mode=edit&id=${id}&type=${type}&vehicleId=${this.data.selectedVehicleId}`
      })
    } else {
      console.log('滑动删除费用记录, ID:', id, '类型:', type)
      this.setData({
        showModal: true,
        deleteId: id,
        deleteType: type
      })
    }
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
    const { deleteId, deleteType, selectedVehicleId } = this.data
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('确认删除费用记录, ID:', deleteId, '类型:', deleteType)
    const endpoint = deleteType === 'fuel' ? 'fuel-expenses' : 'maintenance-expenses'
    API.showLoading('删除中...')
    API.del(`/${endpoint}/${deleteId}`).then(() => {
      API.hideLoading()
      API.showToast('删除成功', 'success')
      this.setData({ showModal: false, deleteId: null, deleteType: '' })
      this.loadExpenses(selectedVehicleId)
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
    this.setData({ showModal: false, deleteId: null, deleteType: '' })
  }
})
