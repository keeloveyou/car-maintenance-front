const app = getApp()

Component({
  data: {
    selected: 0,
    color: "#999999",
    selectedColor: "#1890ff",
    list: [
      {
        pagePath: "/pages/index/index",
        text: "首页",
        iconPath: "/assets/icons/home.png",
        selectedIconPath: "/assets/icons/home-active.png"
      },
      {
        pagePath: "/pages/expense/expense",
        text: "加油",
        iconPath: "/assets/icons/expense.png",
        selectedIconPath: "/assets/icons/expense-active.png"
      },
      {
        pagePath: "/pages/maintenance/maintenance",
        text: "保养",
        iconPath: "/assets/icons/maintenance.png",
        selectedIconPath: "/assets/icons/maintenance-active.png"
      },
      {
        pagePath: "/pages/profile/profile",
        text: "我的",
        iconPath: "/assets/icons/profile.png",
        selectedIconPath: "/assets/icons/profile-active.png"
      }
    ]
  },
  
  lifetimes: {
    attached() {
      this.updateSelectedTab()
    }
  },

  methods: {
    switchTab(e) {
      const data = e.currentTarget.dataset
      const url = data.path
      wx.switchTab({ url })
      this.setData({ selected: data.index })
    },
    
    updateSelectedTab() {
      const pages = getCurrentPages()
      const currentPage = pages[pages.length - 1]
      const currentRoute = '/' + currentPage.route
      
      const list = this.data.list
      const index = list.findIndex(item => item.pagePath === currentRoute)
      
      if (index !== -1) {
        this.setData({ selected: index })
      }
    }
  }
})
