const app = getApp()
const { API, Validator, UXUtils } = app

Page({
  data: {
    form: {
      driving_type: '',
      license_expire_date: ''
    },
    licenseId: null,
    errors: {},
    loading: false
  },

  onLoad() {
    console.log('===== 页面加载 =====')
    API.getUserInfo()
    console.log('驾照信息页面加载')
    wx.setNavigationBarTitle({ title: '驾照信息' })
    this.loadLicenseInfo()
  },

  loadLicenseInfo() {
    console.log('加载驾照信息')
    API.showLoading('加载中...')
    API.get('/driver-licenses').then(res => {
      API.hideLoading()
      const licenseList = res.data || []
      if (licenseList.length > 0) {
        const licenseInfo = licenseList[0]
        this.setData({
          licenseId: licenseInfo.id,
          form: {
            driving_type: licenseInfo.driving_type || '',
            license_expire_date: licenseInfo.license_expire_date || ''
          }
        })
      } else {
        this.setData({
          licenseId: null,
          form: {
            driving_type: '',
            license_expire_date: ''
          }
        })
      }
    }).catch(err => {
      API.hideLoading()
      console.error('加载驾照信息失败:', err)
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
    const { form } = this.data
    
    const rules = {
      driving_type: [
        { type: 'required', message: '请输入准驾车型' }
      ],
      license_expire_date: [
        { type: 'required', message: '请选择驾驶证有效期止' }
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
    const { form, licenseId } = this.data
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('保存驾照信息')
    console.log('表单数据:', form)

    if (!this.validateForm()) {
      const firstError = Object.values(this.data.errors)[0]
      if (firstError) {
        UXUtils.showError(firstError)
      }
      return
    }

    this.setData({ loading: true })
    API.showLoading('保存中...')

    const request = licenseId 
      ? API.put(`/driver-licenses/${licenseId}`, form)
      : API.post('/driver-licenses', form)

    request.then(() => {
      API.hideLoading()
      this.setData({ loading: false })
      UXUtils.showSuccess('保存成功')
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
    }).catch(err => {
      API.hideLoading()
      this.setData({ loading: false })
      console.error('保存失败:', err)
      UXUtils.showError(err.message || '保存失败')
    })
  }
})
