// Currency conversion utility
// Exchange rate: 1 USD = 1300 RWF (Rwandan Franc)
export const EXCHANGE_RATE = 1300

export const CURRENCY = {
  USD: 'USD',
  RWF: 'RWF',
}

export function convertToRWF(amountInUSD) {
  return Math.round(amountInUSD * EXCHANGE_RATE)
}

export function formatCurrency(amount, currency = CURRENCY.RWF) {
  if (currency === CURRENCY.RWF) {
    const rwfAmount = convertToRWF(amount)
    return rwfAmount.toLocaleString() + ' FRW'
  }
  return '$' + amount.toLocaleString()
}

export function formatPrice(amount) {
  const rwfAmount = convertToRWF(amount)
  return rwfAmount.toLocaleString()
}
