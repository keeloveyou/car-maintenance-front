const app = getApp()
const { API, Validator, UXUtils } = app

Page({
  data: {
    mode: 'add',
    id: null,
    vehicles: [],
    form: {
      vehicle_id: '',
      reminder_type: 'maintenance',
      title: '',
      content: '',
      remind_date: '',
      license_type: '',
      issue_date: '',
      expire_date: ''
    },
    typeOptions: [
      { value: 'maintenance', label: '维保提醒' },
      { value: 'license', label: '驾照提醒' },
      { value: 'insurance', label: '保险提醒' },
      { value: 'inspection', label: '年检提醒' }
    ],
    typeIndex: 0,
    vehicleIndex: -1,
    errors: {}
  },

  onLoad(options) {
    console.log('===== 页面加载 =====')
    API.getUserInfo()
    console.log('提醒表单加载:', options)
    this.loadVehicles()
    
    if (options.mode === 'edit' && options.id) {
      this.setData({ mode: 'edit', id: options.id })
      wx.setNavigationBarTitle({ title: '编辑提醒' })
      this.loadReminder(options.id)
    } else {
      wx.setNavigationBarTitle({ title: '添加提醒' })
    }
  },

  loadVehicles() {
    console.log('加载车辆列表')
    API.get('/vehicles').then(res => {
      const vehicles = res.data || []
      console.log('车辆数据:', vehicles)
      this.setData({ vehicles })
    }).catch(err => {
      console.error('加载车辆列表失败:', err)
      UXUtils.showError(err.message || '加载车辆列表失败')
      this.setData({ vehicles: [] })
    })
  },

  loadReminder(id) {
    console.log('加载提醒信息:', id)
    API.showLoading('加载中...')
    API.get(`/reminders/${id}`).then(res => {
      API.hideLoading()
      const item = res.data
      if (item) {
        const typeIndex = this.data.typeOptions.findIndex(t => t.value === item.reminder_type)
        const vehicleIndex = this.data.vehicles.findIndex(v => v.id === item.vehicle_id)
        this.setData({
          typeIndex: typeIndex !== -1 ? typeIndex : 0,
          vehicleIndex: vehicleIndex !== -1 ? vehicleIndex : -1,
          form: {
            vehicle_id: item.vehicle_id || '',
            reminder_type: item.reminder_type || 'maintenance',
            title: item.title || '',
            content: item.content || '',
            remind_date: item.remind_date || '',
            license_type: item.license_type || '',
            issue_date: item.issue_date || '',
            expire_date: item.expire_date || ''
          }
        })
      }
    }).catch(err => {
      API.hideLoading()
      console.error('加载提醒信息失败:', err)
      UXUtils.showError(err.message || '加载失败')
    })
  },

  onInputChange(e) {
    const field = e.currentTarget.dataset.field
    this.setData({
      [`form.${field}`]: e.detail.value
    })
    this.clearError(field)
  },

  onTypeChange(e) {
    const index = e.detail.value
    const type = this.data.typeOptions[index].value
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('选择提醒类型:', this.data.typeOptions[index].label)
    this.setData({
      typeIndex: index,
      'form.reminder_type': type
    })
    this.clearError('reminder_type')
  },

  onVehicleChange(e) {
    const index = e.detail.value
    const vehicleId = this.data.vehicles[index]?.id || ''
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('选择车辆, ID:', vehicleId)
    this.setData({
      vehicleIndex: index,
      'form.vehicle_id': vehicleId
    })
    this.clearError('vehicle_id')
  },

  onDateChange(e) {
    const field = e.currentTarget.dataset.field
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('选择日期, 字段:', field, '值:', e.detail.value)
    this.setData({
      [`form.${field}`]: e.detail.value
    })
    this.clearError(field)
  },

  validateForm() {
    const { form } = this.data
    
    const rules = {
      title: [
        { type: 'required', message: '请输入标题' }
      ],
      remind_date: [
        { type: 'required', message: '请选择提醒日期' }
      ]
    }

    const { isValid, errors } = Validator.validate(rules, form)
    this.setData({ errors })
    return isValid
  },

  clearError(field) {
    const errors = { ...this.data.errors }
    delete errors[field]
    this.setData({ errors })
  },

  onSubmit() {
    const { form, mode, id } = this.data
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('提交提醒表单, 模式:', mode === 'add' ? '添加' : '编辑')
    console.log('表单数据:', form)

    if (!this.validateForm()) {
      const firstError = Object.values(this.data.errors)[0]
      if (firstError) {
        UXUtils.showError(firstError)
      }
      return
    }

    const data = {
      ...form,
      is_completed: false
    }

    API.showLoading('保存中...')

    if (mode === 'add') {
      API.post('/reminders', data).then(() => {
        API.hideLoading()
        UXUtils.showSuccess('添加成功')
        setTimeout(() => {
          wx.navigateBack()
        }, 1500)
      }).catch(err => {
        API.hideLoading()
        console.error('保存失败:', err)
        UXUtils.showError(err.message || '保存失败')
      })
    } else {
      API.put(`/reminders/${id}`, data).then(() => {
        API.hideLoading()
        UXUtils.showSuccess('更新成功')
        setTimeout(() => {
          wx.navigateBack()
        }, 1500)
      }).catch(err => {
        API.hideLoading()
        console.error('保存失败:', err)
        UXUtils.showError(err.message || '保存失败')
      })
    }
  }
})
