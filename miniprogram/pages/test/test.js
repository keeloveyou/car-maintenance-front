Page({
  data: {
    count: 0
  },

  onLoad() {
    console.log('=== 测试页面加载 ===')
  },

  onAdd() {
    console.log('点击增加')
    this.setData({
      count: this.data.count + 1
    })
  },

  onNavigate() {
    console.log('点击导航')
    wx.navigateTo({
      url: '/pages/index/vehicle-form?mode=add',
      fail: (err) => {
        console.error('导航失败:', err)
      }
    })
  }
})
