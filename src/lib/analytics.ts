// Analytics and performance monitoring

declare global {
  interface Window {
    gtag: (command: string, ...args: any[]) => void
    dataLayer: any[]
  }
}

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID

// Google Analytics
export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_TRACKING_ID!, {
      page_path: url,
    })
  }
}

export const event = ({
  action,
  category,
  label,
  value,
}: {
  action: string
  category: string
  label?: string
  value?: number
}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    })
  }
}

// Performance monitoring
export interface PerformanceMetrics {
  name: string
  value: number
  id: string
  delta: number
}

export function reportWebVitals(metric: PerformanceMetrics) {
  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.log(metric)
  }
  
  // Send to analytics
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', metric.name, {
      event_category: 'Web Vitals',
      event_label: metric.id,
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      non_interaction: true,
    })
  }
  
  // Send to other monitoring services (e.g., Sentry, DataDog)
  if (process.env.NODE_ENV === 'production') {
    // Example: Send to your monitoring service
    // monitoringService.track(metric)
  }
}

// Custom event tracking
export const trackStockView = (ticker: string) => {
  event({
    action: 'view_stock',
    category: 'Stock',
    label: ticker,
  })
}

export const trackAIAnalysisRequest = (ticker: string) => {
  event({
    action: 'request_ai_analysis',
    category: 'AI',
    label: ticker,
  })
}

export const trackPortfolioAction = (action: 'add' | 'remove' | 'view') => {
  event({
    action: `portfolio_${action}`,
    category: 'Portfolio',
  })
}

export const trackWatchlistAction = (action: 'add' | 'remove' | 'view', ticker?: string) => {
  event({
    action: `watchlist_${action}`,
    category: 'Watchlist',
    label: ticker,
  })
}

export const trackAlertAction = (action: 'create' | 'delete' | 'trigger', type?: string) => {
  event({
    action: `alert_${action}`,
    category: 'Alerts',
    label: type,
  })
}

export const trackUserAction = (action: 'login' | 'register' | 'logout') => {
  event({
    action: action,
    category: 'User',
  })
}

export const trackSearchQuery = (query: string) => {
  event({
    action: 'search',
    category: 'Search',
    label: query.toLowerCase(),
  })
}

// Error tracking
export const trackError = (error: Error, context?: string) => {
  event({
    action: 'error',
    category: 'Error',
    label: `${context ? `${context}: ` : ''}${error.message}`,
  })
  
  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.error('Tracked error:', error, context)
  }
}

// Real-time connection tracking
export const trackWebSocketConnection = (status: 'connected' | 'disconnected' | 'error') => {
  event({
    action: 'websocket_connection',
    category: 'RealTime',
    label: status,
  })
}

// Performance tracking
export const trackApiCall = (endpoint: string, duration: number, status: number) => {
  event({
    action: 'api_call',
    category: 'Performance',
    label: `${endpoint}_${status}`,
    value: Math.round(duration),
  })
}

// User engagement tracking
export const trackTimeOnPage = (page: string, seconds: number) => {
  event({
    action: 'time_on_page',
    category: 'Engagement',
    label: page,
    value: Math.round(seconds),
  })
}

export const trackFeatureUsage = (feature: string) => {
  event({
    action: 'feature_usage',
    category: 'Features',
    label: feature,
  })
}