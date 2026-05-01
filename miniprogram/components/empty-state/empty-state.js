Component({
  properties: {
    show: {
      type: Boolean,
      value: true
    },
    icon: {
      type: String,
      value: ''
    },
    image: {
      type: String,
      value: ''
    },
    title: {
      type: String,
      value: '暂无数据'
    },
    description: {
      type: String,
      value: ''
    },
    showButton: {
      type: Boolean,
      value: false
    },
    buttonText: {
      type: String,
      value: '去添加'
    }
  },

  data: {},

  methods: {
    onButtonTap() {
      this.triggerEvent('buttontap')
    }
  }
})
