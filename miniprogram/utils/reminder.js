const ReminderUtils = {
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  },

  // 保养周期配置（公里/月）
  MAINTENANCE_SCHEDULE: {
    '更换机油-矿物油': { mileage: 5000, months: 6, name: '机油更换-矿物油' },
    '更换机油-半合成': { mileage: 7500, months: 8, name: '机油更换-半合成' },
    '更换机油-全合成': { mileage: 10000, months: 12, name: '机油更换-全合成' },
    '更换机油滤芯': { mileage: 5000, months: 6, name: '机油滤芯更换' },
    '更换空气滤芯': { mileage: 15000, months: 12, name: '空气滤芯更换' },
    '更换空调滤芯': { mileage: 15000, months: 12, name: '空调滤芯更换' },
    '更换刹车片': { mileage: 40000, months: 36, name: '刹车片检查更换' },
    '更换刹车油': { mileage: 40000, months: 24, name: '刹车油更换' },
    '更换防冻液-普通型': { mileage: 40000, months: 24, name: '防冻液更换-普通型' },
    '更换防冻液-长效型': { mileage: 100000, months: 60, name: '防冻液更换-长效型' },
    '更换火花塞-镍合金': { mileage: 30000, months: 36, name: '火花塞更换-镍合金' },
    '更换火花塞-铂金': { mileage: 60000, months: 60, name: '火花塞更换-铂金' },
    '更换火花塞-铱金': { mileage: 100000, months: 120, name: '火花塞更换-铱金' },
    '更换变速箱油-手动挡': { mileage: 70000, months: 72, name: '变速箱油更换-手动挡' },
    '更换变速箱油-自动挡': { mileage: 80000, months: 84, name: '变速箱油更换-自动挡' },
    '更换轮胎': { mileage: 60000, months: 48, name: '轮胎检查更换' }
  },

  calculateDaysUntil(dateStr) {
    if (!dateStr) return null
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const target = new Date(dateStr)
    target.setHours(0, 0, 0, 0)
    const diffTime = target - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  },

  calculateInspectionDate(registrationDate, purchaseDate) {
    const baseDate = registrationDate || purchaseDate
    if (!baseDate) return null
    
    const regDate = new Date(baseDate)
    const now = new Date()
    now.setHours(0, 0, 0, 0)
    
    // 计算车辆年龄（月数）
    const monthsDiff = (now.getFullYear() - regDate.getFullYear()) * 12 + (now.getMonth() - regDate.getMonth())
    
    let inspectionDate = null
    
    if (monthsDiff < 72) {
      // 6年以内：找下一个节点
      const inspectionPoints = [24, 48, 72] // 第2年、第4年、第6年（月数）
      for (let i = 0; i < inspectionPoints.length; i++) {
        const candidateDate = new Date(regDate)
        candidateDate.setMonth(candidateDate.getMonth() + inspectionPoints[i])
        if (candidateDate >= now) {
          inspectionDate = candidateDate
          break
        }
      }
      if (!inspectionDate) {
        inspectionDate = new Date(regDate)
        inspectionDate.setMonth(inspectionDate.getMonth() + 72)
      }
    } else if (monthsDiff < 120) {
      // 6-10年：先到第10年，如果已经过了，就往后推一年
      inspectionDate = new Date(regDate)
      inspectionDate.setMonth(inspectionDate.getMonth() + 120)
      if (inspectionDate <= now) {
        inspectionDate = new Date(now)
        inspectionDate.setFullYear(inspectionDate.getFullYear() + 1)
      }
    } else {
      // 10年以上：每年检测，找下一个周年日期
      inspectionDate = new Date(regDate)
      inspectionDate.setFullYear(inspectionDate.getFullYear() + 10)
      while (inspectionDate <= now) {
        inspectionDate.setFullYear(inspectionDate.getFullYear() + 1)
      }
    }
    
    console.log('年检日期计算', { registrationDate, purchaseDate, monthsDiff, inspectionDate: this.formatDate(inspectionDate) })
    return this.formatDate(inspectionDate)
  },

  formatDate(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  },

  getLicenseReminders(licenseList) {
    const reminders = []
    const licenseInfo = (licenseList && licenseList.length > 0) ? licenseList[0] : null
    
    if (licenseInfo && licenseInfo.license_expire_date) {
      const daysUntil = this.calculateDaysUntil(licenseInfo.license_expire_date)
      if (daysUntil !== null) {
        reminders.push({
          id: this.generateId(),
          reminder_type: 'license',
          type_name: '驾照到期',
          title: '驾驶证到期提醒',
          description: `准驾车型: ${licenseInfo.driving_type || '未设置'}`,
          remind_date: licenseInfo.license_expire_date,
          remind_date_formatted: licenseInfo.license_expire_date,
          days_until: daysUntil,
          is_virtual: true
        })
      }
    }
    
    return reminders
  },

  getVehicleReminders(vehicles) {
    const reminders = []
    
    if (!vehicles || !Array.isArray(vehicles)) {
      return reminders
    }
    
    vehicles.forEach(vehicle => {
      const vehicleName = `${vehicle.brand} ${vehicle.model} (${vehicle.plate_number})`
      
      const inspectionDate = this.calculateInspectionDate(
        vehicle.registration_date,
        vehicle.purchase_date
      )
      
      if (inspectionDate) {
        const daysUntil = this.calculateDaysUntil(inspectionDate)
        if (daysUntil !== null) {
          let inspectionTitle = '车辆年检提醒'
          let inspectionDesc = vehicleName
          
          // 添加年审周期说明（2025年新规）
          const baseDate = vehicle.registration_date || vehicle.purchase_date
          if (baseDate) {
            const regDate = new Date(baseDate)
            const now = new Date()
            const monthsDiff = (now.getFullYear() - regDate.getFullYear()) * 12 + (now.getMonth() - regDate.getMonth())
            
            if (monthsDiff < 72) {
              inspectionDesc = `${vehicleName} - 6年以内，2年一检（免上线）`
            } else if (monthsDiff < 120) {
              inspectionDesc = `${vehicleName} - 6-10年，第6年、第10年上线检测`
            } else {
              inspectionDesc = `${vehicleName} - 10年以上，1年一检（上线）`
            }
          }
          
          reminders.push({
            id: this.generateId(),
            reminder_type: 'inspection',
            type_name: '车辆年检',
            title: inspectionTitle,
            description: inspectionDesc,
            remind_date: inspectionDate,
            remind_date_formatted: inspectionDate,
            days_until: daysUntil,
            is_virtual: true,
            vehicle_id: vehicle.id
          })
        }
      }
      
      if (vehicle.insurance_compulsory_date) {
        const daysUntil = this.calculateDaysUntil(vehicle.insurance_compulsory_date)
        if (daysUntil !== null) {
          reminders.push({
            id: this.generateId(),
            reminder_type: 'insurance_compulsory',
            type_name: '交强险',
            title: '交强险到期提醒',
            description: `${vehicleName} - 交强险有效期至 ${vehicle.insurance_compulsory_date}`,
            remind_date: vehicle.insurance_compulsory_date,
            remind_date_formatted: vehicle.insurance_compulsory_date,
            days_until: daysUntil,
            is_virtual: true,
            vehicle_id: vehicle.id
          })
        }
      }
      
      if (vehicle.insurance_commercial_date) {
        const daysUntil = this.calculateDaysUntil(vehicle.insurance_commercial_date)
        if (daysUntil !== null) {
          reminders.push({
            id: this.generateId(),
            reminder_type: 'insurance_commercial',
            type_name: '商业险',
            title: '商业险到期提醒',
            description: `${vehicleName} - 商业险有效期至 ${vehicle.insurance_commercial_date}`,
            remind_date: vehicle.insurance_commercial_date,
            remind_date_formatted: vehicle.insurance_commercial_date,
            days_until: daysUntil,
            is_virtual: true,
            vehicle_id: vehicle.id
          })
        }
      }
    })
    
    return reminders
  },

  getMaintenanceReminders(vehicles, maintenances) {
    const reminders = []
    
    if (!vehicles || !Array.isArray(vehicles)) {
      return reminders
    }
    
    vehicles.forEach(vehicle => {
      const vehicleName = `${vehicle.brand} ${vehicle.model} (${vehicle.plate_number})`
      const vehicleMaintenances = maintenances
        ? maintenances.filter(m => m.vehicle_id === vehicle.id)
        : []
      
      const lastMaintenance = {}
      
      vehicleMaintenances.forEach(m => {
        const type = m.type
        if (!lastMaintenance[type] || new Date(m.date) > new Date(lastMaintenance[type].date)) {
          lastMaintenance[type] = m
        }
      })
      
      Object.keys(this.MAINTENANCE_SCHEDULE).forEach(type => {
        const schedule = this.MAINTENANCE_SCHEDULE[type]
        const last = lastMaintenance[type]
        
        if (last) {
          const lastDate = new Date(last.date)
          const nextDate = new Date(lastDate)
          nextDate.setMonth(nextDate.getMonth() + schedule.months)
          
          let nextMileage = null
          if (last.mileage && vehicle.mileage) {
            nextMileage = last.mileage + schedule.mileage
          }
          
          const daysUntil = this.calculateDaysUntil(this.formatDate(nextDate))
          
          reminders.push({
            id: this.generateId(),
            reminder_type: 'maintenance',
            type_name: '保养提醒',
            title: schedule.name,
            description: `${vehicleName} - 建议下次保养时间`,
            remind_date: this.formatDate(nextDate),
            remind_date_formatted: this.formatDate(nextDate),
            days_until: daysUntil,
            is_virtual: true,
            vehicle_id: vehicle.id
          })
        } else {
          reminders.push({
            id: this.generateId(),
            reminder_type: 'maintenance',
            type_name: '保养提醒',
            title: schedule.name,
            description: `${vehicleName} - 暂无保养记录，建议尽快进行首次保养`,
            remind_date: null,
            remind_date_formatted: '建议尽快',
            days_until: null,
            is_virtual: true,
            vehicle_id: vehicle.id
          })
        }
      })
    })
    
    return reminders
  },

  getAllReminders(vehicles, licenseList, maintenances) {
    const licenseReminders = this.getLicenseReminders(licenseList)
    const vehicleReminders = this.getVehicleReminders(vehicles)
    const maintenanceReminders = this.getMaintenanceReminders(vehicles, maintenances)
    
    const allReminders = [...licenseReminders, ...vehicleReminders, ...maintenanceReminders]
    
    allReminders.sort((a, b) => {
      if (a.days_until === null) return 1
      if (b.days_until === null) return -1
      return a.days_until - b.days_until
    })
    
    return allReminders
  },

  filterVehicleReminders(allReminders, vehicleId) {
    return allReminders.filter(r => {
      if (!r.vehicle_id) {
        return false
      }
      return r.vehicle_id === vehicleId
    })
  }
}

module.exports = ReminderUtils
