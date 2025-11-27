import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { Stock, StockPrice, MarketIndex, MarketOverview } from '@/types/stock';

interface MarketStore {
  // State
  watchlist: string[];
  stocks: Record<string, StockPrice>;
  indices: MarketIndex[];
  marketOverview: MarketOverview | null;
  isLoading: boolean;
  error: string | null;
  
  // WebSocket
  wsConnection: WebSocket | null;
  isConnected: boolean;
  
  // Actions
  addToWatchlist: (ticker: string) => void;
  removeFromWatchlist: (ticker: string) => void;
  updateStockPrice: (ticker: string, price: StockPrice) => void;
  updateIndices: (indices: MarketIndex[]) => void;
  setMarketOverview: (overview: MarketOverview) => void;
  connectWebSocket: () => void;
  disconnectWebSocket: () => void;
  subscribeToStock: (ticker: string) => void;
  unsubscribeFromStock: (ticker: string) => void;
  
  // Getters
  getStock: (ticker: string) => StockPrice | undefined;
  getTopGainers: (limit?: number) => StockPrice[];
  getTopLosers: (limit?: number) => StockPrice[];
}

export const useMarketStore = create<MarketStore>()(
  devtools(
    (set, get) => ({
      // Initial state
      watchlist: [],
      stocks: {},
      indices: [],
      marketOverview: null,
      isLoading: false,
      error: null,
      wsConnection: null,
      isConnected: false,
      
      // Add to watchlist
      addToWatchlist: (ticker) => {
        set((state) => ({
          watchlist: [...new Set([...state.watchlist, ticker])]
        }));
      },
      
      // Remove from watchlist
      removeFromWatchlist: (ticker) => {
        set((state) => ({
          watchlist: state.watchlist.filter(t => t !== ticker)
        }));
      },
      
      // Update stock price
      updateStockPrice: (ticker, price) => {
        set((state) => ({
          stocks: {
            ...state.stocks,
            [ticker]: price
          }
        }));
      },
      
      // Update indices
      updateIndices: (indices) => {
        set({ indices });
      },
      
      // Set market overview
      setMarketOverview: (overview) => {
        set({ marketOverview: overview });
      },
      
      // WebSocket connection
      connectWebSocket: () => {
        const ws = new WebSocket(process.env.NEXT_PUBLIC_WS_URL || '');
        
        ws.onopen = () => {
          console.log('WebSocket connected');
          set({ wsConnection: ws, isConnected: true });
          
          // Subscribe to watchlist stocks
          const watchlist = get().watchlist;
          watchlist.forEach(ticker => {
            get().subscribeToStock(ticker);
          });
        };
        
        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            
            if (data.type === 'price_update' && data.ticker) {
              get().updateStockPrice(data.ticker, data);
            } else if (data.type === 'indices_update') {
              get().updateIndices(data.indices);
            }
          } catch (error) {
            console.error('WebSocket message parse error:', error);
          }
        };
        
        ws.onerror = (error) => {
          console.error('WebSocket error:', error);
          set({ error: 'WebSocket connection error' });
        };
        
        ws.onclose = () => {
          console.log('WebSocket disconnected');
          set({ wsConnection: null, isConnected: false });
          
          // Attempt to reconnect after 5 seconds
          setTimeout(() => {
            if (!get().isConnected) {
              get().connectWebSocket();
            }
          }, 5000);
        };
        
        set({ wsConnection: ws });
      },
      
      // Disconnect WebSocket
      disconnectWebSocket: () => {
        const ws = get().wsConnection;
        if (ws) {
          ws.close();
          set({ wsConnection: null, isConnected: false });
        }
      },
      
      // Subscribe to stock
      subscribeToStock: (ticker) => {
        const ws = get().wsConnection;
        if (ws && ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({
            action: 'subscribe',
            ticker
          }));
        }
      },
      
      // Unsubscribe from stock
      unsubscribeFromStock: (ticker) => {
        const ws = get().wsConnection;
        if (ws && ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({
            action: 'unsubscribe',
            ticker
          }));
        }
      },
      
      // Get stock
      getStock: (ticker) => {
        return get().stocks[ticker];
      },
      
      // Get top gainers
      getTopGainers: (limit = 5) => {
        const stocks = Object.values(get().stocks);
        return stocks
          .filter(s => s.changePercent > 0)
          .sort((a, b) => b.changePercent - a.changePercent)
          .slice(0, limit);
      },
      
      // Get top losers
      getTopLosers: (limit = 5) => {
        const stocks = Object.values(get().stocks);
        return stocks
          .filter(s => s.changePercent < 0)
          .sort((a, b) => a.changePercent - b.changePercent)
          .slice(0, limit);
      },
    })
  )
);