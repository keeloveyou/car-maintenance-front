const showConfirm = (options) => {
  return new Promise((resolve) => {
    wx.showModal({
      title: options.title || '提示',
      content: options.content || '',
      confirmText: options.confirmText || '确定',
      cancelText: options.cancelText || '取消',
      confirmColor: options.confirmColor || '#1890ff',
      success: (res) => {
        resolve(res.confirm)
      },
      fail: () => {
        resolve(false)
      }
    })
  })
}

const showActionSheet = (items) => {
  return new Promise((resolve) => {
    wx.showActionSheet({
      itemList: items,
      success: (res) => {
        resolve(res.tapIndex)
      },
      fail: () => {
        resolve(-1)
      }
    })
  })
}

const showLoading = (title = '加载中...') => {
  wx.showLoading({ title, mask: true })
}

const hideLoading = () => {
  wx.hideLoading()
}

const showToast = (title, icon = 'none', duration = 2000) => {
  wx.showToast({ title, icon, duration })
}

const showSuccess = (title = '操作成功') => {
  showToast(title, 'success', 1500)
}

const showError = (title = '操作失败') => {
  showToast(title, 'none', 2500)
}

const showLoadingWithTimeout = (title = '加载中...', timeout = 30000) => {
  showLoading(title)
  return setTimeout(() => {
    hideLoading()
    showError('请求超时，请稍后重试')
  }, timeout)
}

class LoadingManager {
  constructor() {
    this.loadingCount = 0
  }

  show(title = '加载中...') {
    if (this.loadingCount === 0) {
      showLoading(title)
    }
    this.loadingCount++
  }

  hide() {
    this.loadingCount = Math.max(0, this.loadingCount - 1)
    if (this.loadingCount === 0) {
      hideLoading()
    }
  }

  forceHide() {
    this.loadingCount = 0
    hideLoading()
  }
}

const loadingManager = new LoadingManager()

const navigateTo = (url, options = {}) => {
  const { title = '加载中...', showLoading: needLoading = true } = options
  
  if (needLoading) {
    showLoading(title)
  }
  
  return new Promise((resolve, reject) => {
    wx.navigateTo({
      url,
      success: resolve,
      fail: (err) => {
        console.error('导航失败:', err)
        showError('页面加载失败')
        reject(err)
      },
      complete: () => {
        if (needLoading) {
          hideLoading()
        }
      }
    })
  })
}

const navigateBack = (delta = 1) => {
  return new Promise((resolve) => {
    wx.navigateBack({
      delta,
      complete: resolve
    })
  })
}

class PullRefreshManager {
  constructor(options = {}) {
    this.isRefreshing = false
    this.onRefresh = options.onRefresh
    this.onComplete = options.onComplete
  }

  async start() {
    if (this.isRefreshing) return
    
    this.isRefreshing = true
    wx.startPullDownRefresh()
    
    try {
      if (this.onRefresh) {
        await this.onRefresh()
      }
    } finally {
      this.stop()
    }
  }

  stop() {
    this.isRefreshing = false
    wx.stopPullDownRefresh()
    if (this.onComplete) {
      this.onComplete()
    }
  }
}

class ToastQueue {
  constructor() {
    this.queue = []
    this.isShowing = false
  }

  add(title, icon = 'none', duration = 2000) {
    this.queue.push({ title, icon, duration })
    this.process()
  }

  process() {
    if (this.isShowing || this.queue.length === 0) return
    
    this.isShowing = true
    const item = this.queue.shift()
    
    wx.showToast({
      title: item.title,
      icon: item.icon,
      duration: item.duration,
      complete: () => {
        setTimeout(() => {
          this.isShowing = false
          this.process()
        }, 100)
      }
    })
  }

  clear() {
    this.queue = []
  }
}

const toastQueue = new ToastQueue()

const copyToClipboard = (data, showSuccessMsg = true) => {
  return new Promise((resolve, reject) => {
    wx.setClipboardData({
      data,
      success: () => {
        if (showSuccessMsg) {
          showSuccess('已复制到剪贴板')
        }
        resolve()
      },
      fail: (err) => {
        showError('复制失败')
        reject(err)
      }
    })
  })
}

const uploadImage = (options = {}) => {
  const { count = 1, sizeType = ['compressed'], sourceType = ['album', 'camera'] } = options
  
  return new Promise((resolve, reject) => {
    wx.chooseImage({
      count,
      sizeType,
      sourceType,
      success: (res) => {
        resolve(res.tempFilePaths)
      },
      fail: (err) => {
        console.error('选择图片失败:', err)
        showError('选择图片失败')
        reject(err)
      }
    })
  })
}

const previewImage = (urls, current = 0) => {
  wx.previewImage({
    urls,
    current: urls[current]
  })
}

const makePhoneCall = (phoneNumber) => {
  return new Promise((resolve, reject) => {
    wx.makePhoneCall({
      phoneNumber,
      success: resolve,
      fail: (err) => {
        showError('拨号失败')
        reject(err)
      }
    })
  })
}

const showShareMenu = (options = {}) => {
  wx.showShareMenu({
    withShareTicket: options.withShareTicket || false,
    menus: options.menus || ['shareAppMessage', 'shareTimeline']
  })
}

const vibrateShort = () => {
  wx.vibrateShort({ type: 'medium' })
}

const vibrateLong = () => {
  wx.vibrateLong()
}

const getSystemInfo = () => {
  return new Promise((resolve) => {
    wx.getSystemInfo({
      success: resolve,
      fail: () => resolve(null)
    })
  })
}

const checkNetwork = () => {
  return new Promise((resolve) => {
    wx.getNetworkType({
      success: (res) => {
        resolve({
          isConnected: res.networkType !== 'none',
          networkType: res.networkType
        })
      },
      fail: () => {
        resolve({ isConnected: false, networkType: 'unknown' })
      }
    })
  })
}

const onNetworkStatusChange = (callback) => {
  wx.onNetworkStatusChange((res) => {
    callback({
      isConnected: res.isConnected,
      networkType: res.networkType
    })
  })
}

module.exports = {
  showConfirm,
  showActionSheet,
  showLoading,
  hideLoading,
  showToast,
  showSuccess,
  showError,
  showLoadingWithTimeout,
  LoadingManager,
  loadingManager,
  navigateTo,
  navigateBack,
  PullRefreshManager,
  ToastQueue,
  toastQueue,
  copyToClipboard,
  uploadImage,
  previewImage,
  makePhoneCall,
  showShareMenu,
  vibrateShort,
  vibrateLong,
  getSystemInfo,
  checkNetwork,
  onNetworkStatusChange
}
