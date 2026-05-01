const { handleRequestError, showErrorToast } = require('./error')
const { defaultCache, debounce } = require('./performance')

const API_BASE_URL = 'https://homie-car-maintenance-server.onrender.com'

const REQUEST_TIMEOUT = 10000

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

const isLoggedIn = () => {
  try {
    const userInfo = wx.getStorageSync('userInfo')
    const openid = wx.getStorageSync('openid')
    return !!(userInfo && openid)
  } catch (err) {
    return false
  }
}

const getUserInfo = () => {
  try {
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      console.log('===== 用户信息 =====')
      console.log('昵称:', userInfo.nickName || '未设置')
      console.log('头像:', userInfo.avatarUrl || '未设置')
      console.log('OpenID:', wx.getStorageSync('openid') || '未获取')
      console.log('UnionID:', wx.getStorageSync('unionid') || '未获取')
      console.log('====================')
      return userInfo
    } else {
      console.log('===== 用户信息 =====')
      console.log('状态: 未登录')
      console.log('====================')
      return null
    }
  } catch (err) {
    console.error('获取用户信息失败:', err)
    return null
  }
}

const getOpenId = () => {
  return new Promise((resolve, reject) => {
    console.log('===== 获取 OpenID =====')
    console.log('开始获取 OpenID')
    
    wx.login({
      success: (res) => {
        console.log('wx.login 成功')
        console.log('code:', res.code)
        
        wx.request({
          url: API_BASE_URL + '/api/auth/code2Session',
          method: 'POST',
          data: { code: res.code },
          timeout: REQUEST_TIMEOUT,
          success: (response) => {
            console.log('后端响应状态:', response.statusCode)
            console.log('后端响应数据:', JSON.stringify(response.data))
            
            if (response.data && response.data.openid) {
              const { openid, unionid, session_key } = response.data
              
              wx.setStorageSync('openid', openid)
              if (unionid) {
                wx.setStorageSync('unionid', unionid)
              }
              wx.setStorageSync('session_key', session_key)
              
              console.log('===== OpenID 获取成功 =====')
              console.log('OpenID:', openid)
              console.log('UnionID:', unionid || '无')
              
              resolve({ openid, unionid, session_key })
            } else {
              console.error('后端返回错误:', response.data)
              const errMsg = response.data?.message || '获取 OpenID 失败'
              reject(new Error(errMsg))
            }
          },
          fail: (err) => {
            console.error('请求后端失败:', err)
            const { message } = handleRequestError(err)
            reject(new Error(message))
          }
        })
      },
      fail: (err) => {
        console.error('wx.login 失败:', err)
        const errMsg = err.errMsg || '微信登录失败'
        reject(new Error(errMsg))
      }
    })
  })
}

const checkLogin = () => {
  return new Promise((resolve, reject) => {
    if (isLoggedIn()) {
      resolve(true)
    } else {
      console.log('===== 检查登录 =====')
      console.log('用户未登录，显示登录提示')
      
      // 如果已经在显示弹窗，直接返回
      if (isShowingLoginModal) {
        console.log('登录弹窗已显示，跳过')
        reject({ isLoginError: true, message: '用户取消操作' })
        return
      }
      
      isShowingLoginModal = true
      
      wx.showModal({
        title: '提示',
        content: '该功能需要登录后使用，是否前往登录？',
        confirmText: '去登录',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            console.log('用户确认登录，跳转到个人中心')
            wx.switchTab({
              url: '/pages/profile/profile',
              fail: () => {
                wx.navigateTo({
                  url: '/pages/profile/profile'
                })
              }
            })
            reject({ isLoginError: true, message: '用户取消操作' })
          } else {
            console.log('用户取消登录')
            reject({ isLoginError: true, message: '用户取消操作' })
          }
        },
        complete: () => {
          // 弹窗关闭时重置标记
          isShowingLoginModal = false
        }
      })
    }
  })
}

const doLogin = () => {
  return new Promise(async (resolve, reject) => {
    console.log('===== 开始微信登录 =====')
    console.log('开始微信登录流程')
    
    showLoading('登录中...')

    try {
      const userProfileRes = await wx.getUserProfile({
        desc: '用于完善用户资料'
      })
      
      console.log('wx.getUserProfile 成功:', userProfileRes)
      const userInfo = userProfileRes.userInfo
      wx.setStorageSync('userInfo', userInfo)
      
      console.log('===== 用户基本信息获取成功 =====')
      console.log('用户昵称:', userInfo.nickName)
      console.log('用户头像:', userInfo.avatarUrl)
      
      const openidRes = await getOpenId()
      
      console.log('===== 登录成功 =====')
      console.log('用户昵称:', userInfo.nickName)
      console.log('用户头像:', userInfo.avatarUrl)
      console.log('OpenID:', openidRes.openid)
      console.log('UnionID:', openidRes.unionid || '无')
      
      hideLoading()
      showSuccess('登录成功')
      
      resolve({
        userInfo,
        openid: openidRes.openid,
        unionid: openidRes.unionid
      })
    } catch (err) {
      console.error('登录失败:', err)
      hideLoading()
      
      if (err.errMsg && err.errMsg.includes('cancel')) {
        console.log('用户取消授权')
        showToast('已取消登录')
      } else {
        showToast(err.message || '登录失败')
      }
      
      reject(err)
    }
  })
}

// 防止重复弹窗的标记
let isShowingLoginModal = false

const request = (options) => {
  return new Promise((resolve, reject) => {
    if (!isLoggedIn() && options.requireLogin) {
      console.log('===== 接口请求 =====')
      console.log('接口:', options.url, '需要登录')
      
      // 如果已经在显示弹窗，直接返回
      if (isShowingLoginModal) {
        console.log('登录弹窗已显示，跳过')
        // 返回特殊的错误标记，避免重复 toast
        reject({ isLoginError: true, message: '未登录' })
        return
      }
      
      isShowingLoginModal = true
      
      wx.showModal({
        title: '提示',
        content: '该操作需要登录，是否前往登录？',
        confirmText: '去登录',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            console.log('用户确认登录，跳转到个人中心')
            wx.switchTab({
              url: '/pages/profile/profile',
              fail: () => {
                wx.navigateTo({
                  url: '/pages/profile/profile'
                })
              }
            })
          }
        },
        complete: () => {
          // 弹窗关闭时重置标记
          isShowingLoginModal = false
        }
      })
      
      // 返回特殊的错误标记，避免重复 toast
      reject({ isLoginError: true, message: '未登录' })
      return
    }

    const openid = wx.getStorageSync('openid')
    const header = {
      'Content-Type': 'application/json'
    }
    
    if (openid) {
      header['X-OpenID'] = openid
    }
    
    if (options.header) {
      Object.assign(header, options.header)
    }

    wx.request({
      url: API_BASE_URL + '/api' + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: header,
      timeout: REQUEST_TIMEOUT,
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data)
        } else if (res.statusCode === 401) {
          console.log('===== 接口请求 =====')
          console.log('接口返回未授权')
          
          // 如果已经在显示弹窗，直接返回
          if (isShowingLoginModal) {
            console.log('登录弹窗已显示，跳过')
            // 返回特殊的错误标记，避免重复 toast
            reject({ isLoginError: true, message: '未授权' })
            return
          }
          
          isShowingLoginModal = true
          
          wx.showModal({
            title: '提示',
            content: '登录已过期，是否重新登录？',
            confirmText: '去登录',
            cancelText: '取消',
            success: (res) => {
              if (res.confirm) {
                wx.switchTab({
                  url: '/pages/profile/profile',
                  fail: () => {
                    wx.navigateTo({
                      url: '/pages/profile/profile'
                    })
                  }
                })
              }
            },
            complete: () => {
              // 弹窗关闭时重置标记
              isShowingLoginModal = false
            }
          })
          
          // 返回特殊的错误标记，避免重复 toast
          reject({ isLoginError: true, message: '未授权' })
        } else {
          const { message } = handleRequestError({
            statusCode: res.statusCode,
            data: res.data
          })
          reject(new Error(message))
        }
      },
      fail: (err) => {
        console.error('请求失败:', err)
        const { message } = handleRequestError(err)
        reject(new Error(message))
      }
    })
  })
}

const get = (url, data = {}, options = {}) => {
  const { useCache = false, cacheTTL } = options
  
  if (useCache) {
    const cacheKey = `api_get_${url}_${JSON.stringify(data)}`
    const cached = defaultCache.get(cacheKey)
    if (cached) {
      console.log('使用缓存数据:', cacheKey)
      return Promise.resolve(cached)
    }
    
    return request({ url, method: 'GET', data, requireLogin: true }).then(result => {
      defaultCache.set(cacheKey, result, cacheTTL)
      return result
    })
  }
  
  return request({ url, method: 'GET', data, requireLogin: true })
}

const post = (url, data = {}) => {
  return request({ url, method: 'POST', data, requireLogin: true })
}

const put = (url, data = {}) => {
  return request({ url, method: 'PUT', data, requireLogin: true })
}

const del = (url, data = {}) => {
  return request({ url, method: 'DELETE', data, requireLogin: true })
}

const debouncedGet = debounce(get, 300)

const requestWithRetry = async (options, retries = 2, delay = 1000) => {
  try {
    return await request(options)
  } catch (err) {
    if (retries > 0) {
      console.log(`请求失败，${retries}次重试中...`)
      await new Promise(resolve => setTimeout(resolve, delay))
      return requestWithRetry(options, retries - 1, delay * 2)
    }
    throw err
  }
}

module.exports = { 
  request, 
  get, 
  post, 
  put, 
  del, 
  getUserInfo,
  isLoggedIn,
  checkLogin,
  doLogin,
  getOpenId,
  showLoading,
  hideLoading,
  showToast,
  showSuccess,
  showErrorToast,
  debouncedGet,
  requestWithRetry
}
