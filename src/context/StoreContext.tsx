import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';

export type CartItem = {
  pluginId: string;
  name: string;
  price: number;
};

export type Purchase = {
  pluginId: string;
  purchasedAt: string;
  pricePaid: number;
  email: string;
};

export type Notification = {
  id: string;
  type: 'purchase' | 'announcement';
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
};

type StoreState = {
  cart: CartItem[];
  purchases: Purchase[];
  notifications: Notification[];
  addToCart: (pluginId: string, name: string, price: number) => void;
  removeFromCart: (pluginId: string) => void;
  clearCart: () => void;
  completeCheckout: (items: CartItem[], email: string) => void;
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  unreadCount: number;
};

const StoreContext = createContext<StoreState | null>(null);

const STORAGE_KEY = 'naveen-store-v1';

type Persisted = {
  cart: CartItem[];
  purchases: Purchase[];
  notifications: Notification[];
};

function makeLicenseKey(): string {
  const seg = () => Math.random().toString(36).slice(2, 6).toUpperCase();
  return `NP-${seg()}-${seg()}-${seg()}`;
}

const load = (): Persisted => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { cart: [], purchases: [], notifications: [] };
};

const save = (data: Persisted) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const d = load();
    setCart(d.cart);
    setPurchases(d.purchases);
    if (d.notifications.length > 0) setNotifications(d.notifications);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) save({ cart, purchases, notifications });
  }, [cart, purchases, notifications, hydrated]);

  const addToCart = useCallback((pluginId: string, name: string, price: number) => {
    setCart((c) => (c.find((i) => i.pluginId === pluginId) ? c : [...c, { pluginId, name, price }]));
  }, []);

  const removeFromCart = useCallback((pluginId: string) => {
    setCart((c) => c.filter((i) => i.pluginId !== pluginId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const completeCheckout = useCallback((items: CartItem[], email: string) => {
    const now = new Date().toISOString();
    const newPurchases: Purchase[] = items.map((i) => ({
      pluginId: i.pluginId,
      purchasedAt: now,
      pricePaid: i.price,
      email,
    }));
    setPurchases((p) => [...newPurchases, ...p]);
    setCart([]);

    const itemsList = items.map(i => `• ${i.name} ($${i.price}) — License: ${makeLicenseKey()}`).join('\n');

    const purchaseNotifs: Notification[] = [
      {
        id: `n-purchase-${Date.now()}`,
        type: 'purchase',
        title: `✓ Purchase confirmed — ${items.length} item(s)`,
        message: `License keys sent to ${email}. Download links below.\n\n${itemsList}`,
        createdAt: now,
        read: false,
      },
    ];
    setNotifications((n) => [...purchaseNotifs, ...n]);
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((n) => n.map((x) => (x.id === id ? { ...x, read: true } : x)));
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((n) => n.map((x) => ({ ...x, read: true })));
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  if (!hydrated) return null;

  return (
    <StoreContext.Provider
      value={{ cart, purchases, notifications, addToCart, removeFromCart, clearCart, completeCheckout, markNotificationRead, markAllRead, unreadCount }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
