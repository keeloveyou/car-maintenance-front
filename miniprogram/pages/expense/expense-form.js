const app = getApp()
const { API, Validator, UXUtils } = app

Page({
  data: {
    mode: 'add',
    id: null,
    type: 'fuel',
    vehicleId: null,
    form: {
      date: '',
      amount: '',
      mileage: '',
      remark: ''
    },
    fuelForm: {
      fuel_amount: '',
      fuel_price: '',
      is_full_tank: false,
      had_fuel_warning: false,
      recorded_oil_change: false
    },
    maintenanceForm: {
      maintenance_items: ''
    },
    errors: {}
  },

  onLoad(options) {
    console.log('===== 页面加载 =====')
    API.getUserInfo()
    console.log('费用表单加载:', options)
    const type = options.type || 'fuel'
    
    if (options.vehicleId) {
      this.setData({ 
        type, 
        vehicleId: options.vehicleId 
      })
      
      if (type === 'fuel') {
        wx.setNavigationBarTitle({ title: '添加加油记录' })
      } else {
        wx.setNavigationBarTitle({ title: '添加维保记录' })
      }
    }
    
    if (options.mode === 'edit' && options.id) {
      this.setData({ mode: 'edit', id: options.id })
      this.loadExpense(options.id)
    }
  },

  loadExpense(id) {
    console.log('加载费用信息:', id)
    const endpoint = this.data.type === 'fuel' ? 'fuel-expenses' : 'maintenance-expenses'
    API.showLoading('加载中...')
    API.get(`/${endpoint}/${id}`).then(res => {
      API.hideLoading()
      const item = res.data
      
      if (item) {
        this.setData({
          type: endpoint.includes('fuel') ? 'fuel' : 'maintenance',
          vehicleId: item.vehicle_id,
          form: {
            date: item.date || '',
            amount: item.amount ? String(item.amount) : '',
            mileage: item.mileage ? String(item.mileage) : '',
            remark: item.remark || ''
          }
        })
        
        if (this.data.type === 'fuel') {
          this.setData({
            fuelForm: {
              fuel_amount: item.fuel_amount ? String(item.fuel_amount) : '',
              fuel_price: item.fuel_price ? String(item.fuel_price) : '',
              is_full_tank: item.is_full_tank || false,
              had_fuel_warning: item.had_fuel_warning || false,
              recorded_oil_change: item.recorded_oil_change || false
            }
          })
        } else {
          this.setData({
            maintenanceForm: {
              maintenance_items: item.maintenance_items || ''
            }
          })
        }
        
        wx.setNavigationBarTitle({ title: `编辑${this.data.type === 'fuel' ? '加油' : '维保'}记录` })
      }
    }).catch(err => {
      API.hideLoading()
      console.error('加载费用信息失败:', err)
      UXUtils.showError(err.message || '加载失败')
    })
  },

  onInputChange(e) {
    const field = e.currentTarget.dataset.field
    const value = e.detail.value
    this.setData({
      [`form.${field}`]: value
    })
    this.clearError(field)
    if (field === 'amount') {
      this.calculateFuelFields('amount')
    }
  },

  onFuelInputChange(e) {
    const field = e.currentTarget.dataset.field
    const value = e.detail.value
    this.setData({
      [`fuelForm.${field}`]: value
    })
    this.clearError(field)
    if (field === 'fuel_amount') {
      this.calculateFuelFields('fuel_amount')
    } else if (field === 'fuel_price') {
      this.calculateFuelFields('fuel_price')
    }
  },

  calculateFuelFields(changedField) {
    const { form, fuelForm } = this.data
    const amount = parseFloat(form.amount) || 0
    const fuelAmount = parseFloat(fuelForm.fuel_amount) || 0
    const fuelPrice = parseFloat(fuelForm.fuel_price) || 0

    if (changedField === 'amount' && fuelAmount > 0 && fuelPrice === 0) {
      const newPrice = (amount / fuelAmount).toFixed(2)
      this.setData({ 'fuelForm.fuel_price': newPrice })
    } else if (changedField === 'fuel_amount' && fuelPrice > 0) {
      const newAmount = (fuelAmount * fuelPrice).toFixed(2)
      this.setData({ 'form.amount': newAmount })
    } else if (changedField === 'fuel_price' && fuelAmount > 0) {
      const newAmount = (fuelAmount * fuelPrice).toFixed(2)
      this.setData({ 'form.amount': newAmount })
    } else if (changedField === 'amount' && fuelAmount === 0 && fuelPrice > 0) {
      const newFuelAmount = (amount / fuelPrice).toFixed(2)
      this.setData({ 'fuelForm.fuel_amount': newFuelAmount })
    } else if (changedField === 'fuel_amount' && fuelPrice === 0 && amount > 0) {
      const newPrice = (amount / fuelAmount).toFixed(2)
      this.setData({ 'fuelForm.fuel_price': newPrice })
    } else if (changedField === 'fuel_price' && fuelAmount === 0 && amount > 0) {
      const newFuelAmount = (amount / fuelPrice).toFixed(2)
      this.setData({ 'fuelForm.fuel_amount': newFuelAmount })
    }
  },

  onMaintenanceInputChange(e) {
    const field = e.currentTarget.dataset.field
    this.setData({
      [`maintenanceForm.${field}`]: e.detail.value
    })
    this.clearError(field)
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

  onSwitchChange(e) {
    const field = e.currentTarget.dataset.field
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('切换开关:', field, '值:', e.detail.value)
    this.setData({
      [`fuelForm.${field}`]: e.detail.value
    })
  },

  validateForm() {
    const { form, type, fuelForm } = this.data
    
    const rules = {
      date: [
        { type: 'required', message: '请选择日期' }
      ],
      amount: [
        { type: 'required', message: '请输入金额' },
        { validator: (val) => Validator.isNonNegative(val, '金额不能为负数') }
      ],
      mileage: [
        { validator: (val) => {
          if (!val) return { valid: true }
          return Validator.isNonNegative(val, '里程数不能为负数')
        }}
      ]
    }

    if (type === 'fuel') {
      rules.fuel_amount = [
        { validator: (val) => {
          if (!val) return { valid: true }
          return Validator.isPositive(val, '加油量必须为正数')
        }}
      ]
      rules.fuel_price = [
        { validator: (val) => {
          if (!val) return { valid: true }
          return Validator.isPositive(val, '油价必须为正数')
        }}
      ]
    }

    const dataToValidate = {
      ...form,
      ...fuelForm
    }

    const { isValid, errors } = Validator.validate(rules, dataToValidate)
    this.setData({ errors })
    return isValid
  },

  clearError(field) {
    const errors = { ...this.data.errors }
    delete errors[field]
    this.setData({ errors })
  },

  onSubmit() {
    const { form, mode, id, type, vehicleId, fuelForm, maintenanceForm } = this.data
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('提交费用表单, 模式:', mode === 'add' ? '添加' : '编辑', '类型:', type === 'fuel' ? '加油' : '维保')
    console.log('表单数据:', form)

    if (!this.validateForm()) {
      const firstError = Object.values(this.data.errors)[0]
      if (firstError) {
        UXUtils.showError(firstError)
      }
      return
    }

    let data = {
      vehicle_id: vehicleId,
      date: form.date,
      amount: Number(form.amount),
      mileage: form.mileage ? Number(form.mileage) : 0,
      remark: form.remark
    }

    if (type === 'fuel') {
      data = {
        ...data,
        fuel_amount: fuelForm.fuel_amount ? Number(fuelForm.fuel_amount) : null,
        fuel_price: fuelForm.fuel_price ? Number(fuelForm.fuel_price) : null,
        is_full_tank: fuelForm.is_full_tank,
        had_fuel_warning: fuelForm.had_fuel_warning,
        recorded_oil_change: fuelForm.recorded_oil_change
      }
    } else {
      data = {
        ...data,
        maintenance_items: maintenanceForm.maintenance_items || null
      }
    }

    const endpoint = type === 'fuel' ? 'fuel-expenses' : 'maintenance-expenses'

    API.showLoading('保存中...')

    if (mode === 'add') {
      API.post(`/${endpoint}`, data).then(() => {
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
      API.put(`/${endpoint}/${id}`, data).then(() => {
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
