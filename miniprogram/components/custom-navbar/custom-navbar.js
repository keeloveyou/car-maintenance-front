Component({
  properties: {
    title: {
      type: String,
      value: '养车宝'
    },
    backgroundColor: {
      type: String,
      value: '#1890ff'
    }
  },

  data: {
    statusBarHeight: 20,
    navbarHeight: 44
  },

  lifetimes: {
    attached() {
      const systemInfo = wx.getSystemInfoSync()
      this.setData({
        statusBarHeight: systemInfo.statusBarHeight || 20
      })
    }
  }
})
