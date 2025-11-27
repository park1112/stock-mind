// WebSocket client for real-time stock updates
export class StockWebSocketClient {
  private ws: WebSocket | null = null
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5
  private reconnectInterval = 1000
  private subscribers = new Map<string, Set<(data: any) => void>>()

  constructor(private url: string = 'ws://localhost:3004') {}

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.ws = new WebSocket(this.url)

        this.ws.onopen = () => {
          console.log('WebSocket connected')
          this.reconnectAttempts = 0
          resolve()
        }

        this.ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data)
            this.handleMessage(data)
          } catch (error) {
            console.error('Error parsing WebSocket message:', error)
          }
        }

        this.ws.onclose = (event) => {
          console.log('WebSocket closed:', event.code, event.reason)
          this.handleReconnect()
        }

        this.ws.onerror = (error) => {
          console.error('WebSocket error:', error)
          reject(error)
        }
      } catch (error) {
        reject(error)
      }
    })
  }

  private handleMessage(data: any) {
    const { type, ticker, payload } = data

    switch (type) {
      case 'price_update':
        this.notifySubscribers(`price:${ticker}`, payload)
        this.notifySubscribers('price:*', { ticker, ...payload })
        break
      case 'market_update':
        this.notifySubscribers('market', payload)
        break
      case 'alert_triggered':
        this.notifySubscribers('alerts', payload)
        break
      default:
        console.log('Unknown message type:', type)
    }
  }

  private notifySubscribers(channel: string, data: any) {
    const subscribers = this.subscribers.get(channel)
    if (subscribers) {
      subscribers.forEach(callback => callback(data))
    }
  }

  private handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++
      console.log(`Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`)
      
      setTimeout(() => {
        this.connect().catch(console.error)
      }, this.reconnectInterval * this.reconnectAttempts)
    } else {
      console.error('Max reconnection attempts reached')
    }
  }

  subscribe(channel: string, callback: (data: any) => void) {
    if (!this.subscribers.has(channel)) {
      this.subscribers.set(channel, new Set())
    }
    this.subscribers.get(channel)!.add(callback)

    // Subscribe to ticker updates
    if (channel.startsWith('price:') && this.ws?.readyState === WebSocket.OPEN) {
      const ticker = channel.split(':')[1]
      if (ticker && ticker !== '*') {
        this.ws.send(JSON.stringify({
          type: 'subscribe',
          ticker
        }))
      }
    }

    // Return unsubscribe function
    return () => {
      const subscribers = this.subscribers.get(channel)
      if (subscribers) {
        subscribers.delete(callback)
        if (subscribers.size === 0) {
          this.subscribers.delete(channel)
          
          // Unsubscribe from ticker updates
          if (channel.startsWith('price:') && this.ws?.readyState === WebSocket.OPEN) {
            const ticker = channel.split(':')[1]
            if (ticker && ticker !== '*') {
              this.ws.send(JSON.stringify({
                type: 'unsubscribe',
                ticker
              }))
            }
          }
        }
      }
    }
  }

  send(data: any) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data))
    }
  }

  disconnect() {
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
    this.subscribers.clear()
  }

  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN
  }
}

// Singleton instance
let wsClient: StockWebSocketClient | null = null

export function getWebSocketClient(): StockWebSocketClient {
  if (!wsClient) {
    wsClient = new StockWebSocketClient()
  }
  return wsClient
}

// Hook for React components
import { useEffect, useState } from 'react'

export function useRealtimePrice(ticker: string) {
  const [price, setPrice] = useState<number | null>(null)
  const [change, setChange] = useState<number | null>(null)
  const [changePercent, setChangePercent] = useState<number | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  useEffect(() => {
    const client = getWebSocketClient()
    
    const connectAndSubscribe = async () => {
      try {
        if (!client.isConnected()) {
          await client.connect()
        }
        
        const unsubscribe = client.subscribe(`price:${ticker}`, (data) => {
          setPrice(data.currentPrice)
          setChange(data.change)
          setChangePercent(data.changePercent)
          setLastUpdated(new Date(data.lastUpdated))
        })

        return unsubscribe
      } catch (error) {
        console.error('Failed to connect to WebSocket:', error)
        return null
      }
    }

    let unsubscribe: (() => void) | null = null
    connectAndSubscribe().then(unsub => {
      unsubscribe = unsub
    })

    return () => {
      if (unsubscribe) {
        unsubscribe()
      }
    }
  }, [ticker])

  return { price, change, changePercent, lastUpdated }
}

export function useRealtimeMarket() {
  const [marketData, setMarketData] = useState<any[]>([])
  const [indices, setIndices] = useState<any>(null)

  useEffect(() => {
    const client = getWebSocketClient()
    
    const connectAndSubscribe = async () => {
      try {
        if (!client.isConnected()) {
          await client.connect()
        }
        
        const unsubscribe = client.subscribe('market', (data) => {
          if (data.stocks) {
            setMarketData(data.stocks)
          }
          if (data.indices) {
            setIndices(data.indices)
          }
        })

        return unsubscribe
      } catch (error) {
        console.error('Failed to connect to WebSocket:', error)
        return null
      }
    }

    let unsubscribe: (() => void) | null = null
    connectAndSubscribe().then(unsub => {
      unsubscribe = unsub
    })

    return () => {
      if (unsubscribe) {
        unsubscribe()
      }
    }
  }, [])

  return { marketData, indices }
}