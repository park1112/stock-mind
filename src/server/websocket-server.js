const WebSocket = require('ws')
const http = require('http')

// Mock stock data for simulation
const stockTickers = ['NVDA', 'AAPL', 'MSFT', 'TSLA', 'GOOGL', 'AMD', 'AMZN', 'META', 'NFLX', 'INTC']
const stockPrices = {
  'NVDA': 875.28,
  'AAPL': 195.89,
  'MSFT': 428.32,
  'TSLA': 238.45,
  'GOOGL': 138.21,
  'AMD': 178.91,
  'AMZN': 155.42,
  'META': 498.23,
  'NFLX': 601.89,
  'INTC': 42.67
}

class StockWebSocketServer {
  constructor(port = 3004) {
    this.port = port
    this.server = null
    this.wss = null
    this.clients = new Map()
    this.subscriptions = new Map() // ticker -> Set of client IDs
    this.priceUpdateInterval = null
  }

  start() {
    // Create HTTP server
    this.server = http.createServer()
    
    // Create WebSocket server
    this.wss = new WebSocket.Server({ 
      server: this.server,
      cors: {
        origin: '*',
        methods: ['GET', 'POST']
      }
    })

    this.wss.on('connection', (ws, request) => {
      const clientId = this.generateClientId()
      this.clients.set(clientId, {
        ws,
        subscriptions: new Set(),
        lastSeen: Date.now()
      })

      console.log(`Client ${clientId} connected`)

      ws.on('message', (message) => {
        try {
          const data = JSON.parse(message.toString())
          this.handleMessage(clientId, data)
        } catch (error) {
          console.error('Error parsing message:', error)
        }
      })

      ws.on('close', () => {
        console.log(`Client ${clientId} disconnected`)
        this.removeClient(clientId)
      })

      ws.on('error', (error) => {
        console.error(`Client ${clientId} error:`, error)
        this.removeClient(clientId)
      })

      // Send initial connection confirmation
      this.sendToClient(clientId, {
        type: 'connection_confirmed',
        clientId,
        timestamp: new Date().toISOString()
      })
    })

    // Start the server
    this.server.listen(this.port, () => {
      console.log(`WebSocket server running on port ${this.port}`)
    })

    // Start price simulation
    this.startPriceSimulation()

    // Cleanup inactive clients
    setInterval(() => {
      this.cleanupClients()
    }, 30000) // Every 30 seconds
  }

  generateClientId() {
    return 'client_' + Math.random().toString(36).substr(2, 9)
  }

  handleMessage(clientId, data) {
    const { type, ticker } = data

    switch (type) {
      case 'subscribe':
        this.subscribeClient(clientId, ticker)
        break
      case 'unsubscribe':
        this.unsubscribeClient(clientId, ticker)
        break
      case 'ping':
        this.sendToClient(clientId, { type: 'pong', timestamp: new Date().toISOString() })
        break
      default:
        console.log(`Unknown message type: ${type}`)
    }
  }

  subscribeClient(clientId, ticker) {
    const client = this.clients.get(clientId)
    if (!client) return

    // Add to client's subscriptions
    client.subscriptions.add(ticker)

    // Add to global subscriptions
    if (!this.subscriptions.has(ticker)) {
      this.subscriptions.set(ticker, new Set())
    }
    this.subscriptions.get(ticker).add(clientId)

    console.log(`Client ${clientId} subscribed to ${ticker}`)

    // Send current price immediately
    this.sendPriceUpdate(ticker)
  }

  unsubscribeClient(clientId, ticker) {
    const client = this.clients.get(clientId)
    if (!client) return

    // Remove from client's subscriptions
    client.subscriptions.delete(ticker)

    // Remove from global subscriptions
    const tickerSubscriptions = this.subscriptions.get(ticker)
    if (tickerSubscriptions) {
      tickerSubscriptions.delete(clientId)
      if (tickerSubscriptions.size === 0) {
        this.subscriptions.delete(ticker)
      }
    }

    console.log(`Client ${clientId} unsubscribed from ${ticker}`)
  }

  removeClient(clientId) {
    const client = this.clients.get(clientId)
    if (!client) return

    // Remove from all subscriptions
    client.subscriptions.forEach(ticker => {
      const tickerSubscriptions = this.subscriptions.get(ticker)
      if (tickerSubscriptions) {
        tickerSubscriptions.delete(clientId)
        if (tickerSubscriptions.size === 0) {
          this.subscriptions.delete(ticker)
        }
      }
    })

    // Remove client
    this.clients.delete(clientId)
  }

  sendToClient(clientId, data) {
    const client = this.clients.get(clientId)
    if (client && client.ws.readyState === WebSocket.OPEN) {
      try {
        client.ws.send(JSON.stringify(data))
        client.lastSeen = Date.now()
      } catch (error) {
        console.error(`Error sending to client ${clientId}:`, error)
        this.removeClient(clientId)
      }
    }
  }

  broadcastToSubscribers(ticker, data) {
    const subscribers = this.subscriptions.get(ticker)
    if (subscribers) {
      subscribers.forEach(clientId => {
        this.sendToClient(clientId, data)
      })
    }
  }

  sendPriceUpdate(ticker) {
    if (!stockPrices[ticker]) return

    // Simulate price movement (±2% random change)
    const currentPrice = stockPrices[ticker]
    const volatility = 0.02
    const change = (Math.random() - 0.5) * 2 * volatility * currentPrice
    const newPrice = currentPrice + change
    const changePercent = (change / currentPrice) * 100

    // Update stored price
    stockPrices[ticker] = newPrice

    const priceUpdate = {
      type: 'price_update',
      ticker,
      payload: {
        currentPrice: parseFloat(newPrice.toFixed(2)),
        change: parseFloat(change.toFixed(2)),
        changePercent: parseFloat(changePercent.toFixed(2)),
        volume: Math.floor(Math.random() * 10000000 + 1000000),
        lastUpdated: new Date().toISOString()
      }
    }

    this.broadcastToSubscribers(ticker, priceUpdate)
  }

  startPriceSimulation() {
    // Update prices every 1-5 seconds
    this.priceUpdateInterval = setInterval(() => {
      // Only update prices for tickers that have subscribers
      const activeTickers = Array.from(this.subscriptions.keys())
      
      if (activeTickers.length > 0) {
        // Pick a random subscribed ticker to update
        const randomTicker = activeTickers[Math.floor(Math.random() * activeTickers.length)]
        this.sendPriceUpdate(randomTicker)
      }
    }, 2000) // Every 2 seconds

    // Send market summary every 30 seconds
    setInterval(() => {
      this.broadcastMarketSummary()
    }, 30000)
  }

  broadcastMarketSummary() {
    const marketSummary = {
      type: 'market_update',
      payload: {
        indices: {
          SP500: {
            value: 4789.45 + (Math.random() - 0.5) * 20,
            change: (Math.random() - 0.5) * 10,
            changePercent: (Math.random() - 0.5) * 1
          },
          NASDAQ: {
            value: 14956.23 + (Math.random() - 0.5) * 100,
            change: (Math.random() - 0.5) * 50,
            changePercent: (Math.random() - 0.5) * 0.5
          },
          DOW: {
            value: 37845.67 + (Math.random() - 0.5) * 200,
            change: (Math.random() - 0.5) * 100,
            changePercent: (Math.random() - 0.5) * 0.5
          }
        },
        timestamp: new Date().toISOString()
      }
    }

    // Send to all connected clients
    this.clients.forEach((client, clientId) => {
      this.sendToClient(clientId, marketSummary)
    })
  }

  cleanupClients() {
    const now = Date.now()
    const timeout = 5 * 60 * 1000 // 5 minutes

    this.clients.forEach((client, clientId) => {
      if (now - client.lastSeen > timeout) {
        console.log(`Cleaning up inactive client ${clientId}`)
        this.removeClient(clientId)
      }
    })
  }

  stop() {
    if (this.priceUpdateInterval) {
      clearInterval(this.priceUpdateInterval)
    }

    if (this.wss) {
      this.wss.close()
    }

    if (this.server) {
      this.server.close()
    }

    console.log('WebSocket server stopped')
  }
}

// Start the server if this file is run directly
if (require.main === module) {
  const server = new StockWebSocketServer(3004)
  server.start()

  // Graceful shutdown
  process.on('SIGINT', () => {
    console.log('Shutting down WebSocket server...')
    server.stop()
    process.exit(0)
  })
}

module.exports = StockWebSocketServer