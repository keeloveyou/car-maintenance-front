const ErrorCode = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
  AUTH_ERROR: 'AUTH_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR'
}

const ErrorMessage = {
  [ErrorCode.NETWORK_ERROR]: '网络连接失败，请检查网络设置',
  [ErrorCode.SERVER_ERROR]: '服务器错误，请稍后重试',
  [ErrorCode.AUTH_ERROR]: '登录已过期，请重新登录',
  [ErrorCode.VALIDATION_ERROR]: '数据验证失败',
  [ErrorCode.NOT_FOUND]: '请求的资源不存在',
  [ErrorCode.UNKNOWN_ERROR]: '发生未知错误',
  [ErrorCode.TIMEOUT_ERROR]: '请求超时，请稍后重试'
}

const handleRequestError = (error) => {
  console.error('请求错误:', error)
  
  let errorCode = ErrorCode.UNKNOWN_ERROR
  let errorMessage = ErrorMessage[ErrorCode.UNKNOWN_ERROR]

  if (error.errMsg) {
    if (error.errMsg.includes('timeout')) {
      errorCode = ErrorCode.TIMEOUT_ERROR
      errorMessage = ErrorMessage[ErrorCode.TIMEOUT_ERROR]
    } else if (error.errMsg.includes('fail') || error.errMsg.includes('network')) {
      errorCode = ErrorCode.NETWORK_ERROR
      errorMessage = ErrorMessage[ErrorCode.NETWORK_ERROR]
    }
  }

  if (error.statusCode) {
    if (error.statusCode === 401) {
      errorCode = ErrorCode.AUTH_ERROR
      errorMessage = ErrorMessage[ErrorCode.AUTH_ERROR]
    } else if (error.statusCode === 404) {
      errorCode = ErrorCode.NOT_FOUND
      errorMessage = ErrorMessage[ErrorCode.NOT_FOUND]
    } else if (error.statusCode >= 500) {
      errorCode = ErrorCode.SERVER_ERROR
      errorMessage = ErrorMessage[ErrorCode.SERVER_ERROR]
    } else if (error.statusCode === 400) {
      errorCode = ErrorCode.VALIDATION_ERROR
      errorMessage = error.data?.message || ErrorMessage[ErrorCode.VALIDATION_ERROR]
    }
  }

  if (error.message) {
    errorMessage = error.message
  }

  return {
Code: errorCode,
    message: errorMessage,
    originalError: error
  }
}

const showErrorToast = (error) => {
  const { message } = handleRequestError(error)
  wx.showToast({
    title: message,
    icon: 'none',
    duration: 2500
  })
}

const showErrorModal = (error, onConfirm) => {
  const { message } = handleRequestError(error)
  wx.showModal({
    title: '提示',
    content: message,
    showCancel: false,
    success: (res) => {
      if (res.confirm && onConfirm) {
        onConfirm()
      }
    }
  })
}

module.exports = {
  ErrorCode,
  ErrorMessage,
  handleRequestError,
  showErrorToast,
  showErrorModal
}
