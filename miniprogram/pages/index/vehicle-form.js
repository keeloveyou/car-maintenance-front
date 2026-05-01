const app = getApp()

const { API, Validator, UXUtils, CarData } = app

Page({
  data: {
    mode: 'add',
    id: null,
    brands: CarData.carBrands,
    currentModels: [],
    brandIndex: -1,
    modelIndex: -1,
    form: {
      brand: '',
      model: '',
      plate_number: '',
      purchase_date: '',
      registration_date: '',
      insurance_compulsory_date: '',
      insurance_commercial_date: '',
      mileage: ''
    },
    errors: {}
  },

  onLoad(options) {
    console.log('===== 页面加载 =====')
    API.getUserInfo()
    console.log('=== 车辆表单 onLoad 开始 ===')
    console.log('options:', options)
    try {
      if (options.mode === 'edit' && options.id) {
        console.log('编辑模式，ID:', options.id)
        this.setData({ mode: 'edit', id: options.id })
        wx.setNavigationBarTitle({ title: '编辑车辆' })
        this.loadVehicle(options.id)
      } else {
        console.log('添加模式')
        wx.setNavigationBarTitle({ title: '添加车辆' })
      }
      console.log('=== 车辆表单 onLoad 结束 ===')
    } catch (err) {
      console.error('onLoad 错误:', err)
      UXUtils.showError('页面加载失败')
    }
  },

  loadVehicle(id) {
    console.log('加载车辆信息:', id)
    API.showLoading('加载中...')
    API.get(`/vehicles/${id}`).then(res => {
      API.hideLoading()
      const vehicle = res.data
      if (vehicle) {
        const brandIndex = this.data.brands.findIndex(b => b.brand === vehicle.brand)
        let currentModels = []
        let modelIndex = -1
        
        if (brandIndex !== -1) {
          currentModels = this.data.brands[brandIndex].models
          modelIndex = currentModels.findIndex(m => m === vehicle.model)
        }
        
        this.setData({
          form: {
            brand: vehicle.brand || '',
            model: vehicle.model || '',
            plate_number: vehicle.plate_number || '',
            purchase_date: vehicle.purchase_date || '',
            registration_date: vehicle.registration_date || '',
            insurance_compulsory_date: vehicle.insurance_compulsory_date || '',
            insurance_commercial_date: vehicle.insurance_commercial_date || '',
            mileage: vehicle.mileage ? String(vehicle.mileage) : ''
          },
          brandIndex: brandIndex,
          currentModels: currentModels,
          modelIndex: modelIndex
        })
      }
    }).catch(err => {
      API.hideLoading()
      console.error('加载车辆信息失败:', err)
      UXUtils.showError(err.message || '加载失败')
    })
  },

  onBrandChange(e) {
    const index = Number(e.detail.value)
    const selectedBrand = this.data.brands[index]
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('选择品牌:', selectedBrand ? selectedBrand.brand : '未选择')
    this.setData({
      brandIndex: index,
      modelIndex: -1,
      currentModels: selectedBrand ? selectedBrand.models : [],
      'form.brand': selectedBrand ? selectedBrand.brand : '',
      'form.model': ''
    })
    this.clearError('brand')
  },

  onModelChange(e) {
    const index = Number(e.detail.value)
    const selectedModel = this.data.currentModels[index]
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('选择车型:', selectedModel || '未选择')
    this.setData({
      modelIndex: index,
      'form.model': selectedModel || ''
    })
    this.clearError('model')
  },

  onInputChange(e) {
    const field = e.currentTarget.dataset.field
    const value = e.detail.value
    
    this.setData({
      [`form.${field}`]: value
    })
    
    this.clearError(field)
  },

  onDateChange(e) {
    const field = e.currentTarget.dataset.field
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('选择日期:', e.detail.value, '字段:', field)
    this.setData({
      [`form.${field}`]: e.detail.value
    })
    this.clearError(field)
  },

  validateForm() {
    const { form, brandIndex, modelIndex } = this.data
    
    const rules = {
      brand: [
        { type: 'required', message: '请选择车辆品牌' }
      ],
      model: [
        { type: 'required', message: '请选择车辆型号' }
      ],
      plate_number: [
        { type: 'required', message: '请输入车牌号' },
        { type: 'minLength', minLength: 7, message: '车牌号格式不正确' },
        { validator: (val) => Validator.isPlateNumber(val, '车牌号格式不正确') }
      ],
      mileage: [
        { validator: (val) => {
          if (!val) return { valid: true }
          return Validator.isNonNegative(val, '里程数不能为负数')
        }}
      ]
    }

    const dataToValidate = {
      ...form,
      brand: brandIndex !== -1 ? form.brand : ''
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
    const { form, mode, id } = this.data
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('提交车辆表单, 模式:', mode === 'add' ? '添加' : '编辑')
    console.log('表单数据:', form)

    if (!this.validateForm()) {
      const firstError = Object.values(this.data.errors)[0]
      if (firstError) {
        UXUtils.showError(firstError)
      }
      return
    }

    const data = {
      brand: form.brand,
      model: form.model,
      plate_number: form.plate_number,
      purchase_date: form.purchase_date,
      registration_date: form.registration_date,
      insurance_compulsory_date: form.insurance_compulsory_date,
      insurance_commercial_date: form.insurance_commercial_date,
      mileage: form.mileage ? Number(form.mileage) : 0
    }

    API.showLoading('保存中...')

    if (mode === 'add') {
      API.post('/vehicles', data).then(() => {
        API.hideLoading()
        UXUtils.showSuccess('添加成功')
        setTimeout(() => {
          const pages = getCurrentPages()
          const indexPage = pages.find(p => p.route === 'pages/index/index')
          if (indexPage) {
            indexPage.loadVehicles()
          }
          wx.navigateBack()
        }, 1500)
      }).catch(err => {
        API.hideLoading()
        console.error('保存失败:', err)
        UXUtils.showError(err.message || '保存失败')
      })
    } else {
      API.put(`/vehicles/${id}`, data).then(() => {
        API.hideLoading()
        UXUtils.showSuccess('更新成功')
        setTimeout(() => {
          const pages = getCurrentPages()
          const indexPage = pages.find(p => p.route === 'pages/index/index')
          if (indexPage) {
            indexPage.loadVehicles()
          }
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
