const Validator = require('./utils/validator')
const ErrorUtils = require('./utils/error')
const PerformanceUtils = require('./utils/performance')
const UXUtils = require('./utils/ux')
const API = require('./utils/api')
const ReminderUtils = require('./utils/reminder')
const { formatMoney, formatAmount } = require('./utils/money')
const { formatDate, formatDateTime } = require('./utils/date')
const { carBrands } = require('./utils/car-data')

App({
  globalData: {
    userInfo: null
  },

  Validator,
  ErrorUtils,
  PerformanceUtils,
  UXUtils,
  API,
  MoneyUtils: {
    formatMoney,
    formatAmount
  },
  DateUtils: {
    formatDate,
    formatDateTime
  },
  CarData: {
    carBrands
  },
  ReminderUtils,

  onLaunch() {
    console.log('===== 小程序启动 =====')
    this.checkLogin()
  },

  checkLogin() {
    try {
      const userInfo = wx.getStorageSync('userInfo')
      if (userInfo) {
        this.globalData.userInfo = userInfo
      }
    } catch (err) {
      console.error('获取用户信息失败:', err)
    }
  }
})
