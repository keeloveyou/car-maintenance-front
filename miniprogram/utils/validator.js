const Validator = {
  required(value, message = '此项为必填') {
    if (value === undefined || value === null || value === '') {
      return { valid: false, message }
    }
    if (typeof value === 'string' && value.trim() === '') {
      return { valid: false, message }
    }
    return { valid: true }
  },

  minLength(value, min, message) {
    if (!value) return { valid: true }
    if (String(value).length < min) {
      return { valid: false, message: message || `最少需要${min}个字符` }
    }
    return { valid: true }
  },

  maxLength(value, max, message) {
    if (!value) return { valid: true }
    if (String(value).length > max) {
      return { valid: false, message: message || `最多${max}个字符` }
    }
    return { valid: true }
  },

  isNumber(value, message = '请输入有效的数字') {
    if (!value && value !== 0) return { valid: true }
    if (isNaN(Number(value))) {
      return { valid: false, message }
    }
    return { valid: true }
  },

  isPositive(value, message = '请输入正数') {
    if (!value && value !== 0) return { valid: true }
    const num = Number(value)
    if (isNaN(num) || num <= 0) {
      return { valid: false, message }
    }
    return { valid: true }
  },

  isNonNegative(value, message = '请输入非负数') {
    if (!value && value !== 0) return { valid: true }
    const num = Number(value)
    if (isNaN(num) || num < 0) {
      return { valid: false, message }
    }
    return { valid: true }
  },

  isInteger(value, message = '请输入整数') {
    if (!value && value !== 0) return { valid: true }
    const num = Number(value)
    if (isNaN(num) || !Number.isInteger(num)) {
      return { valid: false, message }
    }
    return { valid: true }
  },

  min(value, min, message) {
    if (!value && value !== 0) return { valid: true }
    const num = Number(value)
    if (num < min) {
      return { valid: false, message: message || `最小值为${min}` }
    }
    return { valid: true }
  },

  max(value, max, message) {
    if (!value && value !== 0) return { valid: true }
    const num = Number(value)
    if (num > max) {
      return { valid: false, message: message || `最大值为${max}` }
    }
    return { valid: true }
  },

  isPhone(value, message = '请输入有效的手机号') {
    if (!value) return { valid: true }
    const reg = /^1[3-9]\d{9}$/
    if (!reg.test(value)) {
      return { valid: false, message }
    }
    return { valid: true }
  },

  isEmail(value, message = '请输入有效的邮箱') {
    if (!value) return { valid: true }
    const reg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!reg.test(value)) {
      return { valid: false, message }
    }
    return { valid: true }
  },

  isPlateNumber(value, message = '请输入有效的车牌号') {
    if (!value) return { valid: true }
    const reg = /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z][A-Z0-9]{4,5}[A-Z0-9挂学警港澳]$/
    if (!reg.test(value)) {
      return { valid: false, message }
    }
    return { valid: true }
  },

  isDate(value, message = '请选择有效的日期') {
    if (!value) return { valid: true }
    const date = new Date(value)
    if (isNaN(date.getTime())) {
      return { valid: false, message }
    }
    return { valid: true }
  },

  validate(rules, data) {
    const errors = {}
    let isValid = true

    for (const field in rules) {
      const fieldRules = rules[field]
      const value = data[field]

      for (const rule of fieldRules) {
        let result
        if (typeof rule.validator === 'function') {
          result = rule.validator(value)
        } else if (rule.type === 'required') {
          result = this.required(value, rule.message)
        } else if (rule.type === 'number') {
          result = this.isNumber(value, rule.message)
        } else if (rule.type === 'positive') {
          result = this.isPositive(value, rule.message)
        } else if (rule.type === 'nonNegative') {
          result = this.isNonNegative(value, rule.message)
        } else if (rule.type === 'integer') {
          result = this.isInteger(value, rule.message)
        } else if (rule.type === 'min') {
          result = this.min(value, rule.min, rule.message)
        } else if (rule.type === 'max') {
          result = this.max(value, rule.max, rule.message)
        } else if (rule.type === 'minLength') {
          result = this.minLength(value, rule.minLength, rule.message)
        } else if (rule.type === 'maxLength') {
          result = this.maxLength(value, rule.maxLength, rule.message)
        } else if (rule.type === 'phone') {
          result = this.isPhone(value, rule.message)
        } else if (rule.type === 'email') {
          result = this.isEmail(value, rule.message)
        } else if (rule.type === 'plateNumber') {
          result = this.isPlateNumber(value, rule.message)
        } else if (rule.type === 'date') {
          result = this.isDate(value, rule.message)
        }

        if (!result.valid) {
          errors[field] = result.message
          isValid = false
          break
        }
      }
    }

    return { isValid, errors }
  }
}

module.exports = Validator
