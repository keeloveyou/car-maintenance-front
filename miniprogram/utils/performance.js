const debounce = (fn, delay = 300) => {
  let timer = null
  return function (...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
      timer = null
    }, delay)
  }
}

const throttle = (fn, delay = 300) => {
  let lastTime = 0
  let timer = null
  return function (...args) {
    const now = Date.now()
    if (now - lastTime >= delay) {
      lastTime = now
      fn.apply(this, args)
    } else {
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => {
        lastTime = Date.now()
        fn.apply(this, args)
      }, delay)
    }
  }
}

class CacheManager {
  constructor(options = {}) {
    this.prefix = options.prefix || 'cache_'
    this.defaultTTL = options.defaultTTL || 5 * 60 * 1000
  }

  set(key, value, ttl) {
    const cacheKey = this.prefix + key
    const data = {
      value,
      timestamp: Date.now(),
      ttl: ttl || this.defaultTTL
    }
    try {
      wx.setStorageSync(cacheKey, JSON.stringify(data))
      return true
    } catch (e) {
      console.error('缓存写入失败:', e)
      return false
    }
  }

  get(key) {
    const cacheKey = this.prefix + key
    try {
      const cached = wx.getStorageSync(cacheKey)
      if (!cached) return null

      const data = JSON.parse(cached)
      const now = Date.now()
      
      if (now - data.timestamp > data.ttl) {
        this.delete(key)
        return null
      }
      
      return data.value
    } catch (e) {
      console.error('缓存读取失败:', e)
      return null
    }
  }

  delete(key) {
    const cacheKey = this.prefix + key
    try {
      wx.removeStorageSync(cacheKey)
      return true
    } catch (e) {
      console.error('缓存删除失败:', e)
      return false
    }
  }

  clear() {
    try {
      const info = wx.getStorageInfoSync()
      const keys = info.keys.filter(k => k.startsWith(this.prefix))
      keys.forEach(k => wx.removeStorageSync(k))
      return true
    } catch (e) {
      console.error('缓存清空失败:', e)
      return false
    }
  }

  has(key) {
    return this.get(key) !== null
  }
}

const createCache = (options) => new CacheManager(options)

const defaultCache = createCache()

const requestCache = (apiFn, cacheKey, ttl) => {
  return async (...args) => {
    const cached = defaultCache.get(cacheKey)
    if (cached) {
      console.log('使用缓存数据:', cacheKey)
      return cached
    }

    const result = await apiFn(...args)
    defaultCache.set(cacheKey, result, ttl)
    return result
  }
}

class ListVirtualizer {
  constructor(options = {}) {
    this.itemHeight = options.itemHeight || 100
    this.bufferSize = options.bufferSize || 5
    this.containerHeight = options.containerHeight || 800
    this.data = []
    this.startIndex = 0
    this.endIndex = 0
  }

  setData(data) {
    this.data = data
    this.updateRange(0)
  }

  updateRange(scrollTop) {
    const visibleCount = Math.ceil(this.containerHeight / this.itemHeight)
    const startIndex = Math.max(0, Math.floor(scrollTop / this.itemHeight) - this.bufferSize)
    const endIndex = Math.min(
      this.data.length,
      startIndex + visibleCount + this.bufferSize * 2
    )
    
    this.startIndex = startIndex
    this.endIndex = endIndex
  }

  getVisibleData() {
    return this.data.slice(this.startIndex, this.endIndex)
  }

  getListHeight() {
    return this.data.length * this.itemHeight
  }

  getOffsetTop() {
    return this.startIndex * this.itemHeight
  }
}

const createVirtualList = (options) => new ListVirtualizer(options)

class LazyLoader {
  constructor(options = {}) {
    this.pageSize = options.pageSize || 20
    this.currentPage = 1
    this.hasMore = true
    this.isLoading = false
    this.data = []
  }

  async loadMore(loadFn) {
    if (this.isLoading || !this.hasMore) return []

    this.isLoading = true
    try {
      const newData = await loadFn(this.currentPage, this.pageSize)
      if (newData.length < this.pageSize) {
        this.hasMore = false
      }
      this.data = [...this.data, ...newData]
      this.currentPage++
      return newData
    } finally {
      this.isLoading = false
    }
  }

  reset() {
    this.currentPage = 1
    this.hasMore = true
    this.data = []
  }

  getData() {
    return this.data
  }

  getIsLoading() {
    return this.isLoading
  }

  getHasMore() {
    return this.hasMore
  }
}

const createLazyLoader = (options) => new LazyLoader(options)

module.exports = {
  debounce,
  throttle,
  CacheManager,
  createCache,
  defaultCache,
  requestCache,
  ListVirtualizer,
  createVirtualList,
  LazyLoader,
  createLazyLoader
}
