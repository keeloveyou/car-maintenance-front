const app = getApp()
const { API } = app

Page({
  data: {
    userInfo: null,
    isLoggedIn: false
  },

  onLoad() {
    console.log('===== 页面加载 =====')
    API.getUserInfo()
    console.log('个人中心加载')
    this.loadUserInfo()
  },

  onShow() {
    console.log('个人中心显示')
    this.loadUserInfo()
    
    // 更新自定义 tabBar 选中状态
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 3 })
    }
  },

  loadUserInfo() {
    const isLoggedIn = API.isLoggedIn()
    const userInfo = wx.getStorageSync('userInfo') || null
    
    console.log('===== 用户登录状态 =====')
    console.log('userInfo:', userInfo ? '有' : '无')
    console.log('isLoggedIn:', isLoggedIn)
    
    this.setData({ 
      userInfo: userInfo || { nickName: '', avatarUrl: '' },
      isLoggedIn
    })
  },

  onLogin() {
    console.log('===== 用户操作 =====')
    console.log('点击登录按钮')
    
    if (this.data.isLoggedIn) {
      console.log('用户已登录，显示退出选项')
      this.showLogoutConfirm()
      return
    }

    console.log('开始微信登录流程')
    this.doLogin()
  },

  async doLogin() {
    API.showLoading('登录中...')

    try {
      console.log('===== 开始微信登录 =====')
      console.log('步骤1: 获取用户基本信息')
      
      const userProfileRes = await wx.getUserProfile({
        desc: '用于完善用户资料'
      })
      
      console.log('wx.getUserProfile 成功')
      const userInfo = userProfileRes.userInfo
      wx.setStorageSync('userInfo', userInfo)
      
      console.log('===== 用户基本信息获取成功 =====')
      console.log('昵称:', userInfo.nickName)
      console.log('头像:', userInfo.avatarUrl)
      
      console.log('步骤2: 获取 OpenID 和 UnionID')
      const openidRes = await API.getOpenId()
      
      console.log('===== 登录成功 =====')
      console.log('用户昵称:', userInfo.nickName)
      console.log('用户头像:', userInfo.avatarUrl)
      console.log('OpenID:', openidRes.openid)
      console.log('UnionID:', openidRes.unionid || '无')
      
      this.setData({ 
        userInfo: userInfo,
        isLoggedIn: true
      })
      
      API.hideLoading()
      API.showToast('登录成功', 'success')
    } catch (err) {
      console.error('登录失败:', err)
      API.hideLoading()
      
      if (err.errMsg && err.errMsg.includes('cancel')) {
        console.log('用户取消授权')
        API.showToast('已取消登录', 'none')
      } else {
        API.showToast(err.message || '登录失败', 'none')
      }
    }
  },

  showLogoutConfirm() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      confirmText: '退出',
      confirmColor: '#ff4d4f',
      success: (res) => {
        if (res.confirm) {
          this.logout()
        }
      }
    })
  },

  logout() {
    console.log('===== 用户操作 =====')
    console.log('用户退出登录')
    
    wx.removeStorageSync('userInfo')
    wx.removeStorageSync('openid')
    wx.removeStorageSync('unionid')
    wx.removeStorageSync('session_key')
    
    this.setData({ 
      userInfo: { nickName: '', avatarUrl: '' },
      isLoggedIn: false
    })
    
    wx.showToast({ title: '已退出登录', icon: 'success' })
  },

  goToStats() {
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('点击数据统计')
    wx.navigateTo({ url: '/pages/stats/stats' })
  },

  goToReminders() {
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('点击提醒管理')
    wx.navigateTo({ url: '/pages/profile/reminders' })
  },
  
  goToSettings() {
    console.log('===== 用户操作 =====')
    API.getUserInfo()
    console.log('点击设置')
    wx.navigateTo({ url: '/pages/profile/license-form' })
  }
})
