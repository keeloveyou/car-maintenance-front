const app = getApp()
const { API, Validator, UXUtils } = app

Page({
  data: {
    mode: 'add',
    id: null,
    vehicleId: null,
    typeOptions: [
      '更换机油-矿物油',
      '更换机油-半合成',
      '更换机油-全合成',
      '更换机油滤芯',
      '更换空气滤芯',
      '更换空调滤芯',
      '更换刹车片',
      '更换轮胎',
      '四轮定位',
      '更换刹车油',
      '更换防冻液-普通型',
      '更换防冻液-长效型',
      '清洗节气门',
      '清洗喷油嘴',
      '更换火花塞-镍合金',
      '更换火花塞-铂金',
      '更换火花塞-铱金',
      '更换变速箱油-手动挡',
      '更换变速箱油-自动挡',
      '更换电瓶',
      '其他'
    ],
    typeIndex: -1,
    form: {
      type: '',
      date: '',
      mileage: '',
      cost: '',
      remark: ''
    },
    errors: {}
  },

  onLoad(options) {
    console.log('===== 页面加载 =====')
    API.getUserInfo()
    console.log('保养表单加载:', options)
    if (options.vehicleId) {
      this.setData({ vehicleId: options.vehicleId })
    }
    
    if (options.mode === 'edit' && options.id) {
      this.setData({ mode: 'edit', id: options.id })
      wx.setNavigationBarTitle({ title: '编辑保养记录' })
      this.loadMaintenance(options.id)
    } else {
      wx.setNavigationBarTitle({ title: '添加保养记录' })
    }
  },

  loadMaintenance(id) {
    console.log('加载保养信息:', id)
    API.showLoading('加载中...')
    API.get(`/maintenances/${id}`).then(res => {
      API.hideLoading()
      const item = res.data
      if (item) {
        const typeIndex = this.data.typeOptions.indexOf(item.type)
        this.setData({
          vehicleId: item.vehicle_id,
          typeIndex: typeIndex !== -1 ? typeIndex : -1,
          form: {
            type: item.type || '',
            date: item.date || '',
            mileage: item.mileage ? String(item.mileage) : '',
            cost: item.cost ? String(item.cost) : '',
            remark: item.remark || ''
          }
        })
      }
    }).catch(err => {
      API.hideLoading()
      console.error('加载保养信息失败:', err)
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
    const index = Number(e.detail.value)
    const selectedType = this.data.typeOptions[index]
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('选择保养类型:', selectedType)
    this.setData({
      typeIndex: index,
      'form.type': selectedType
    })
    this.clearError('type')
  },

  onDateChange(e) {
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('选择日期:', e.detail.value)
    this.setData({
      'form.date': e.detail.value
    })
    this.clearError('date')
  },

  validateForm() {
    const { form, typeIndex } = this.data
    
    const rules = {
      type: [
        { validator: () => ({
          valid: typeIndex !== -1 && form.type,
          message: '请选择保养类型'
        })}
      ],
      date: [
        { type: 'required', message: '请选择保养日期' }
      ],
      mileage: [
        { validator: (val) => {
          if (!val) return { valid: true }
          return Validator.isNonNegative(val, '里程数不能为负数')
        }}
      ],
      cost: [
        { validator: (val) => {
          if (!val) return { valid: true }
          return Validator.isNonNegative(val, '费用不能为负数')
        }}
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
    const { form, mode, id, vehicleId, typeIndex } = this.data
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('提交保养表单, 模式:', mode === 'add' ? '添加' : '编辑')
    console.log('表单数据:', form)

    if (!this.validateForm()) {
      const firstError = Object.values(this.data.errors)[0]
      if (firstError) {
        UXUtils.showError(firstError)
      }
      return
    }

    const data = {
      vehicle_id: vehicleId,
      type: form.type,
      date: form.date,
      mileage: form.mileage ? Number(form.mileage) : 0,
      cost: form.cost ? Number(form.cost) : 0,
      remark: form.remark
    }

    API.showLoading('保存中...')

    if (mode === 'add') {
      API.post('/maintenances', data).then(() => {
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
      API.put(`/maintenances/${id}`, data).then(() => {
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
