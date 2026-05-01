Component({
  properties: {
    value: {
      type: String,
      value: ''
    },
    start: {
      type: String,
      value: ''
    },
    end: {
      type: String,
      value: ''
    }
  },
  data: {},
  methods: {
    onDateChange(e) {
      this.triggerEvent('change', e.detail.value)
    }
  }
})
