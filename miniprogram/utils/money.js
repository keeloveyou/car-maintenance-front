const formatMoney = (amount, decimals = 2) => {
  if (amount === null || amount === undefined) return '0.00'
  const num = Number(amount)
  if (isNaN(num)) return '0.00'
  return num.toFixed(decimals)
}

const sum = (amounts) => {
  if (!Array.isArray(amounts)) return 0
  return amounts.reduce((total, item) => total + (Number(item) || 0), 0)
}

module.exports = { formatMoney, sum }
