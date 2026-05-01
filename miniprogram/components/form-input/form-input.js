Component({
  properties: {
    label: {
      type: String,
      value: ''
    },
    value: {
      type: String,
      value: ''
    },
    placeholder: {
      type: String,
      value: '请输入'
    },
    type: {
      type: String,
      value: 'text'
    },
    required: {
      type: Boolean,
      value: false
    }
  },
  data: {},
  methods: {
    onInput(e) {
      this.triggerEvent('input', e.detail.value)
    }
  }
})
