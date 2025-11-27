// Error handling utilities
export class APIError extends Error {
  constructor(
    message: string,
    public status: number = 500,
    public code?: string
  ) {
    super(message)
    this.name = 'APIError'
  }
}

export interface ErrorResponse {
  error: string
  message: string
  status: number
  timestamp: string
  path?: string
}

export function createErrorResponse(
  error: string | Error,
  status: number = 500,
  path?: string
): ErrorResponse {
  const message = typeof error === 'string' ? error : error.message
  
  return {
    error: status >= 500 ? 'Internal Server Error' : 'Client Error',
    message,
    status,
    timestamp: new Date().toISOString(),
    path,
  }
}

export function handleAPIError(error: unknown, path?: string): Response {
  console.error('API Error:', error)
  
  if (error instanceof APIError) {
    return Response.json(
      createErrorResponse(error.message, error.status, path),
      { status: error.status }
    )
  }
  
  if (error instanceof Error) {
    // Don't expose internal error details in production
    const message = process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : error.message
      
    return Response.json(
      createErrorResponse(message, 500, path),
      { status: 500 }
    )
  }
  
  return Response.json(
    createErrorResponse('Unknown error occurred', 500, path),
    { status: 500 }
  )
}

// Rate limiting
const rateLimitMap = new Map<string, { count: number; lastReset: number }>()

export function rateLimit(
  identifier: string,
  limit: number = 100,
  windowMs: number = 15 * 60 * 1000 // 15 minutes
): boolean {
  const now = Date.now()
  const record = rateLimitMap.get(identifier)
  
  if (!record || now - record.lastReset > windowMs) {
    rateLimitMap.set(identifier, { count: 1, lastReset: now })
    return false
  }
  
  if (record.count >= limit) {
    return true // Rate limited
  }
  
  record.count++
  return false
}

// Input validation
export function validateRequired(value: unknown, fieldName: string): asserts value is NonNullable<typeof value> {
  if (value === null || value === undefined || value === '') {
    throw new APIError(`${fieldName} is required`, 400)
  }
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validateTicker(ticker: string): boolean {
  // Basic ticker validation (1-5 uppercase letters)
  const tickerRegex = /^[A-Z]{1,5}$/
  return tickerRegex.test(ticker)
}

// Sanitization
export function sanitizeString(input: string): string {
  return input.trim().replace(/[<>]/g, '')
}

export function sanitizeTicker(ticker: string): string {
  return ticker.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5)
}