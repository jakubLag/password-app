// Common password patterns and words to check against
const COMMON_PATTERNS = [
  'password', 'qwerty', 'abc123', '123456', 'letmein', 'welcome',
  'admin', 'login', 'monkey', 'dragon', 'master', 'iloveyou',
  '111111', '12345', '123123', 'sunshine', 'princess', 'football',
  'baseball', 'shadow', 'superman', 'michael', 'jennifer', 'charlie'
]

const KEYBOARD_PATTERNS = [
  'qwerty', 'asdfgh', 'zxcvbn', 'qazwsx', '123456', '098765',
  'qwertyuiop', 'asdfghjkl', 'zxcvbnm'
]

export interface PasswordAnalysis {
  score: number // 0-100
  level: 'weak' | 'fair' | 'good' | 'strong'
  entropy: number
  timeToCrack: string
  checks: {
    length: boolean
    uppercase: boolean
    lowercase: boolean
    numbers: boolean
    symbols: boolean
    noCommonPatterns: boolean
    noKeyboardPatterns: boolean
    noRepeatingChars: boolean
  }
  suggestions: string[]
}

export function analyzePassword(password: string): PasswordAnalysis {
  if (!password) {
    return {
      score: 0,
      level: 'weak',
      entropy: 0,
      timeToCrack: 'Instant',
      checks: {
        length: false,
        uppercase: false,
        lowercase: false,
        numbers: false,
        symbols: false,
        noCommonPatterns: true,
        noKeyboardPatterns: true,
        noRepeatingChars: true
      },
      suggestions: ['Enter a password to analyze']
    }
  }

  const checks = {
    length: password.length >= 12,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    numbers: /[0-9]/.test(password),
    symbols: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(password),
    noCommonPatterns: !COMMON_PATTERNS.some(p => 
      password.toLowerCase().includes(p)
    ),
    noKeyboardPatterns: !KEYBOARD_PATTERNS.some(p => 
      password.toLowerCase().includes(p)
    ),
    noRepeatingChars: !/(.)\1{2,}/.test(password)
  }

  // Calculate entropy
  let charsetSize = 0
  if (checks.lowercase) charsetSize += 26
  if (checks.uppercase) charsetSize += 26
  if (checks.numbers) charsetSize += 10
  if (checks.symbols) charsetSize += 32

  const entropy = charsetSize > 0 
    ? Math.floor(password.length * Math.log2(charsetSize)) 
    : 0

  // Calculate score based on multiple factors
  let score = 0
  
  // Length scoring (up to 30 points)
  score += Math.min(30, password.length * 2.5)
  
  // Character diversity (up to 40 points)
  const diversityPoints = Object.values(checks).filter((v, i) => i < 5 && v).length * 8
  score += diversityPoints
  
  // Pattern penalties
  if (!checks.noCommonPatterns) score -= 20
  if (!checks.noKeyboardPatterns) score -= 15
  if (!checks.noRepeatingChars) score -= 10
  
  // Entropy bonus
  if (entropy > 60) score += 10
  else if (entropy > 40) score += 5

  score = Math.max(0, Math.min(100, Math.round(score)))

  // Determine level
  let level: 'weak' | 'fair' | 'good' | 'strong'
  if (score < 30) level = 'weak'
  else if (score < 55) level = 'fair'
  else if (score < 80) level = 'good'
  else level = 'strong'

  // Calculate time to crack (simplified estimation)
  const timeToCrack = estimateCrackTime(entropy)

  // Generate suggestions
  const suggestions: string[] = []
  if (!checks.length) suggestions.push('Use at least 12 characters')
  if (!checks.uppercase) suggestions.push('Add uppercase letters (A-Z)')
  if (!checks.lowercase) suggestions.push('Add lowercase letters (a-z)')
  if (!checks.numbers) suggestions.push('Include numbers (0-9)')
  if (!checks.symbols) suggestions.push('Add special characters (!@#$%)')
  if (!checks.noCommonPatterns) suggestions.push('Avoid common words and patterns')
  if (!checks.noKeyboardPatterns) suggestions.push('Avoid keyboard patterns like "qwerty"')
  if (!checks.noRepeatingChars) suggestions.push('Avoid repeating characters')
  
  if (suggestions.length === 0 && level !== 'strong') {
    suggestions.push('Consider making it longer for extra security')
  }
  
  if (level === 'strong') {
    suggestions.push('Excellent! This is a strong password')
  }

  return { score, level, entropy, timeToCrack, checks, suggestions }
}

function estimateCrackTime(entropy: number): string {
  // Assuming 10 billion guesses per second
  const guessesPerSecond = 10_000_000_000
  const possibleCombinations = Math.pow(2, entropy)
  const seconds = possibleCombinations / guessesPerSecond / 2 // Average case

  if (seconds < 1) return 'Instant'
  if (seconds < 60) return `${Math.round(seconds)} seconds`
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`
  if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`
  if (seconds < 31536000 * 100) return `${Math.round(seconds / 31536000)} years`
  if (seconds < 31536000 * 1000000) return `${Math.round(seconds / 31536000 / 1000)} thousand years`
  return 'Millions of years'
}

export interface GeneratorOptions {
  length: number
  uppercase: boolean
  lowercase: boolean
  numbers: boolean
  symbols: boolean
}

export function generatePassword(options: GeneratorOptions): string {
  const { length, uppercase, lowercase, numbers, symbols } = options
  
  let charset = ''
  if (lowercase) charset += 'abcdefghijklmnopqrstuvwxyz'
  if (uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  if (numbers) charset += '0123456789'
  if (symbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?'
  
  if (charset.length === 0) {
    charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  }
  
  // Use crypto.getRandomValues for secure random generation
  const array = new Uint32Array(length)
  crypto.getRandomValues(array)
  
  let password = ''
  for (let i = 0; i < length; i++) {
    password += charset[array[i] % charset.length]
  }
  
  return password
}
