/**
 * Card utility functions for detecting card types and formatting card numbers
 * Based on industry-standard card number patterns
 */

export interface CardType {
  id: number
  key: string
  name: string
  regex: RegExp
  predict: RegExp
  maxLength: number
  maskPattern: string
  logo?: string
}

export const cardTypes: CardType[] = [
  {
    id: 1,
    key: 'visa',
    name: 'Visa',
    regex: /^4(?:[0-9]{11}|[0-9]{14})[0-9]$/,
    predict: /^4[0-9]*$/,
    maxLength: 16,
    maskPattern: '9999 9999 9999 9999',
    logo: '/src/assets/visa.svg'
  },
  {
    id: 15,
    name: 'Mastercard',
    key: 'mastercard',
    regex: /^5[1-5][0-9]{14}$/,
    predict: /^5[1-5][0-9]*$/,
    maxLength: 16,
    maskPattern: '9999 9999 9999 9999',
    logo: '/src/assets/mastercard.svg'
  },
  {
    id: 6,
    name: 'American Express',
    key: 'amex',
    regex: /^3[47][0-9]{13}$/,
    predict: /^3[47][0-9]*$/,
    maxLength: 15,
    maskPattern: '9999 999999 99999',
    logo: '/src/assets/amex.svg'
  },
  {
    id: 8,
    name: 'Diners Club',
    key: 'diners',
    regex: /^3(?:0[0-5]|[68][0-9])[0-9]{11}$/,
    predict: /^3(?:0[0-5]|[68][0-9])[0-9]*/,
    maxLength: 14,
    maskPattern: '9999 999999 9999',
    logo: '/src/assets/diners.svg'
  },
  {
    id: 82,
    name: 'Discover',
    key: 'discover',
    regex: /^6(?:011|5[0-9]{2})[0-9]{12}$/,
    predict: /^6(?:011|5[0-9]{2})[0-9]*/,
    maxLength: 16,
    maskPattern: '9999 9999 9999 9999',
    logo: '/src/assets/discover.svg'
  },
  {
    id: 23,
    name: 'Tarjeta Shopping',
    key: 'tarjeta',
    regex: /^279[0-9]{3,}$/,
    predict: /^279[0-9]{3}[0-9]*/,
    maxLength: 15,
    maskPattern: '9999 9999 9999 9999'
  },
  {
    id: 56,
    name: 'Club Dia',
    key: 'clubdia',
    regex: /^636897[0-9]{0,}$/,
    predict: /^636897[0-9]{0,}/,
    maxLength: 15,
    maskPattern: '9999 9999 9999 9999'
  },
  {
    id: 57,
    name: 'Musicred',
    key: 'musicred',
    regex: /^636435[0-9]{0,}$/,
    predict: /^636435[0-9]{0,}/,
    maxLength: 15,
    maskPattern: '9999 9999 9999 9999'
  },
  {
    id: 27,
    name: 'Cabal',
    key: 'cabal',
    regex: /^589657[0-9]{0,}$/,
    predict: /^589657[0-9]{0,}/,
    maxLength: 15,
    maskPattern: '9999 9999 9999 9999'
  },
  {
    id: 43,
    name: 'Cencosud',
    key: 'cencosud',
    regex: /^603493[0-9]{0,}$/,
    predict: /^603493[0-9]{0,}/,
    maxLength: 15,
    maskPattern: '9999 9999 9999 9999'
  },
  {
    id: 38,
    name: 'Credimas',
    key: 'credimas',
    regex: /^504520[0-9]{0,}$/,
    predict: /^504520[0-9]{0,}/,
    maxLength: 15,
    maskPattern: '9999 9999 9999 9999'
  },
  {
    id: 44,
    name: 'Tarjeta Carrefour',
    key: 'carrefour',
    regex: /^(507858|585274)[0-9]{0,}$/,
    predict: /^(507858|585274)[0-9]{0,}/,
    maxLength: 15,
    maskPattern: '9999 9999 9999 9999'
  },
  {
    id: 54,
    name: 'Tarjeta grupar',
    key: 'grupar',
    regex: /^(605915)[0-9]{0,}$/,
    predict: /^(605915)[0-9]{0,}/,
    maxLength: 15,
    maskPattern: '9999 9999 9999 9999'
  },
  {
    id: 102,
    name: 'Tarjeta wishgift',
    key: 'wishgift',
    regex: /^(637046)[0-9]{0,}$/,
    predict: /^(637046)[0-9]{0,}/,
    maxLength: 15,
    maskPattern: '9999 9999 9999 9999'
  },
  {
    id: 103,
    name: 'JCB',
    key: 'jcb',
    regex: /^(?:2131|1800|35\d{2})\d{12}$/,
    predict: /^(?:2131|1800|35\d{2})\d{12}/,
    maxLength: 16,
    maskPattern: '9999 9999 9999 9999',
    logo: '/src/assets/jcb.svg'
  },
  {
    id: 109,
    name: 'Maestro',
    key: 'maestro',
    regex: /^(5[06789]|6)[0-9]{0,}$/,
    predict: /^(5[06789]|6)[0-9]{0,}/,
    maxLength: 15,
    maskPattern: '9999 9999 9999 9999',
    logo: '/src/assets/maestro.svg'
  },
  {
    id: 101,
    name: 'Unionpay',
    key: 'unionpay',
    regex: /^(62|88)\d+$/,
    predict: /^(62|88)\d+/,
    maxLength: 19,
    maskPattern: '9999 9999 9999 9999',
    logo: '/src/assets/unionpay.svg'
  },
  {
    id: 1022,
    name: 'ELO',
    key: 'elo',
    regex: /^((((636368)|(438935)|(504175)|(451416)|(636297))\d{0,10})|((5067)|(4576)|(4011))\d{0,12})$/,
    predict: /^((((636368)|(438935)|(504175)|(451416)|(636297))\d{0,10})|((5067)|(4576)|(4011))\d{0,12})/,
    maxLength: 16,
    maskPattern: '9999 9999 9999 9999',
    logo: '/src/assets/elo.svg'
  },
  {
    id: 68,
    name: 'HIPERCARD',
    key: 'hipercard',
    regex: /^(606282\d{10}(\d{3})?)|(3841\d{15})$/,
    predict: /^(606282\d{10}(\d{3})?)|(3841\d{15})/,
    maxLength: 16,
    maskPattern: '9999 9999 9999 9999',
    logo: '/src/assets/hipercard.svg'
  },
  {
    id: 69,
    name: 'MIR',
    key: 'mir',
    regex: /^(?:220[0-4])\d+$/,
    predict: /^(?:220[0-4])\d+/,
    maxLength: 16,
    maskPattern: '9999 9999 9999 9999',
    logo: '/src/assets/mir.svg'
  }
]

/**
 * Detect card type from card number
 */
export function detectCardType(cardNumber: string): CardType | null {
  const cleanNumber = cardNumber.replace(/\s/g, '')
  
  // Try predict patterns first for partial numbers
  for (const card of cardTypes) {
    if (card.predict.test(cleanNumber)) {
      return card
    }
  }
  
  return null
}

/**
 * Format card number according to mask pattern
 */
export function formatCardNumber(cardNumber: string, maskPattern?: string): string {
  const cleanNumber = cardNumber.replace(/\s/g, '')
  
  if (!maskPattern) {
    const cardType = detectCardType(cleanNumber)
    maskPattern = cardType?.maskPattern || '9999 9999 9999 9999'
  }
  
  let formatted = ''
  let numberIndex = 0
  
  for (let i = 0; i < maskPattern.length && numberIndex < cleanNumber.length; i++) {
    if (maskPattern[i] === '9') {
      formatted += cleanNumber[numberIndex]
      numberIndex++
    } else {
      formatted += maskPattern[i]
    }
  }
  
  return formatted
}

/**
 * Mask card number based on type
 */
export function maskCardNumber(
  cardNumber: string,
  maskType: 'full' | 'partial' | 'last-four' | 'custom' | 'none' = 'full',
  customRange?: string
): string {
  const cleanNumber = cardNumber.replace(/\s/g, '')
  
  switch (maskType) {
    case 'none':
      return formatCardNumber(cleanNumber)
      
    case 'full':
      return cleanNumber.replace(/./g, '•')
      
    case 'last-four':
      return cleanNumber.slice(0, -4).replace(/./g, '•') + cleanNumber.slice(-4)
      
    case 'partial':
      // Show first 4 and last 4 digits
      if (cleanNumber.length <= 8) return cleanNumber
      return cleanNumber.slice(0, 4) + ' ' + '•'.repeat(cleanNumber.length - 8) + ' ' + cleanNumber.slice(-4)
      
    case 'custom':
      if (!customRange) return formatCardNumber(cleanNumber)
      
      const [start, end] = customRange.split('-').map(Number)
      const masked = cleanNumber
        .split('')
        .map((char, index) => {
          if (index >= start && index <= end) return '•'
          return char
        })
        .join('')
      
      return formatCardNumber(masked)
      
    default:
      return formatCardNumber(cleanNumber)
  }
}

/**
 * Validate card number using Luhn algorithm
 */
export function validateCardNumber(cardNumber: string): boolean {
  const cleanNumber = cardNumber.replace(/\s/g, '')
  
  if (!/^\d+$/.test(cleanNumber)) return false
  
  let sum = 0
  let isEven = false
  
  for (let i = cleanNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cleanNumber[i], 10)
    
    if (isEven) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    
    sum += digit
    isEven = !isEven
  }
  
  return sum % 10 === 0
}
