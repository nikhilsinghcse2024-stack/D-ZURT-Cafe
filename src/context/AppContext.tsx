import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { menuCategories as defaultMenuCategories, CHEESE_BURST_PRICE } from "../data/menu";
import { offersData as defaultOffersData } from "../data/extraData";
import { getSafeStorage, setSafeStorage } from "../utils/helpers";

export interface MenuVariant {
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  price?: number;
  variants?: MenuVariant[];
  tags: string[];
  featured?: boolean;
  guestFavorite?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  hindiName: string;
  animType: string;
  gifUrl: string;
  image: string;
  hasCheeseBurst?: boolean;
  description: string;
  items: MenuItem[];
}

export interface CartItem {
  key: string;
  itemId: string;
  name: string;
  categoryId: string;
  variantLabel?: string;
  cheeseBurst?: boolean;
  unitPrice: number;
  quantity: number;
  notes?: string;
}

export interface SavedOrder {
  id: string;
  createdAt: string;
  orderType: "takeaway" | "delivery";
  customerName: string;
  phone: string;
  address?: string;
  instructions?: string;
  items: CartItem[];
  total: number;
}

export interface Reservation {
  id: string;
  createdAt: string;
  date: string;
  timeSlot: string;
  guests: number;
  seating: "Indoor" | "Any";
  occasion: string;
  name: string;
  phone: string;
  notes?: string;
}

export interface Enquiry {
  id: string;
  createdAt: string;
  type: "event" | "contact" | "voucher" | "newsletter";
  name: string;
  phone?: string;
  email?: string;
  details: string;
}

export interface ToastMessage {
  id: number;
  text: string;
  type?: "success" | "info" | "error";
}

interface AppContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
  lang: "en" | "hi";
  toggleLang: () => void;
  menuCategories: MenuCategory[];
  updateMenuCategories: (cats: MenuCategory[]) => void;
  resetMenuCategories: () => void;
  offers: typeof defaultOffersData;
  updateOffers: (next: typeof defaultOffersData) => void;
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (item: {
    itemId: string;
    name: string;
    categoryId: string;
    variantLabel?: string;
    cheeseBurst?: boolean;
    unitPrice: number;
    quantity?: number;
    notes?: string;
  }) => void;
  updateCartQty: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  reorder: (order: SavedOrder) => void;
  orders: SavedOrder[];
  saveOrder: (order: SavedOrder) => void;
  reservations: Reservation[];
  saveReservation: (res: Reservation) => void;
  enquiries: Enquiry[];
  saveEnquiry: (enq: Enquiry) => void;
  favourites: string[];
  toggleFavourite: (itemId: string, name?: string) => void;
  selectedItemModal: { item: MenuItem; category: MenuCategory } | null;
  openItemModal: (item: MenuItem, category: MenuCategory) => void;
  closeItemModal: () => void;
  menuFilterOverride: { categories?: string[]; query?: string; onlyFavs?: boolean } | null;
  setMenuFilterOverride: (f: { categories?: string[]; query?: string; onlyFavs?: boolean } | null) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  showToast: (text: string, type?: ToastMessage["type"]) => void;
  dismissToast: (id: number) => void;
  cheeseBurstPrice: number;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    getSafeStorage<"light" | "dark">("dzurt_theme", "light")
  );
  const [lang, setLang] = useState<"en" | "hi">(() =>
    getSafeStorage<"en" | "hi">("dzurt_lang", "en")
  );
  const [menuCategories, setMenuCategories] = useState<MenuCategory[]>(() =>
    getSafeStorage<MenuCategory[]>("dzurt_menu_v1", defaultMenuCategories as MenuCategory[])
  );
  const [offers, setOffers] = useState<typeof defaultOffersData>(() =>
    getSafeStorage<typeof defaultOffersData>("dzurt_offers_v1", defaultOffersData)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    getSafeStorage<CartItem[]>("dzurt_cart", [])
  );
  const [orders, setOrders] = useState<SavedOrder[]>(() =>
    getSafeStorage<SavedOrder[]>("dzurt_orders", [])
  );
  const [reservations, setReservations] = useState<Reservation[]>(() =>
    getSafeStorage<Reservation[]>("dzurt_reservations", [])
  );
  const [enquiries, setEnquiries] = useState<Enquiry[]>(() =>
    getSafeStorage<Enquiry[]>("dzurt_enquiries", [])
  );
  const [favourites, setFavourites] = useState<string[]>(() =>
    getSafeStorage<string[]>("dzurt_favourites", [])
  );
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [selectedItemModal, setSelectedItemModal] = useState<{
    item: MenuItem;
    category: MenuCategory;
  } | null>(null);
  const [menuFilterOverride, setMenuFilterOverride] = useState<{
    categories?: string[];
    query?: string;
    onlyFavs?: boolean;
  } | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    setSafeStorage("dzurt_theme", theme);
  }, [theme]);

  useEffect(() => {
    setSafeStorage("dzurt_lang", lang);
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
  }, [lang]);

  useEffect(() => setSafeStorage("dzurt_cart", cart), [cart]);
  useEffect(() => setSafeStorage("dzurt_orders", orders), [orders]);
  useEffect(() => setSafeStorage("dzurt_reservations", reservations), [reservations]);
  useEffect(() => setSafeStorage("dzurt_enquiries", enquiries), [enquiries]);
  useEffect(() => setSafeStorage("dzurt_favourites", favourites), [favourites]);

  const showToast = useCallback((text: string, type: ToastMessage["type"] = "success") => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-3), { id, text, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "en" ? "hi" : "en"));
  }, []);

  const updateMenuCategories = useCallback((cats: MenuCategory[]) => {
    setMenuCategories(cats);
    setSafeStorage("dzurt_menu_v1", cats);
  }, []);

  const resetMenuCategories = useCallback(() => {
    setMenuCategories(defaultMenuCategories as MenuCategory[]);
    setSafeStorage("dzurt_menu_v1", defaultMenuCategories);
    showToast("Menu reset to default", "info");
  }, [showToast]);

  const updateOffers = useCallback((next: typeof defaultOffersData) => {
    setOffers(next);
    setSafeStorage("dzurt_offers_v1", next);
  }, []);

  const addToCart = useCallback(
    (payload: {
      itemId: string;
      name: string;
      categoryId: string;
      variantLabel?: string;
      cheeseBurst?: boolean;
      unitPrice: number;
      quantity?: number;
      notes?: string;
    }) => {
      const qty = payload.quantity ?? 1;
      const key = `${payload.itemId}|${payload.variantLabel || ""}|${
        payload.cheeseBurst ? "cb" : "std"
      }|${(payload.notes || "").trim()}`;
      setCart((prev) => {
        const existing = prev.find((c) => c.key === key);
        if (existing) {
          return prev.map((c) =>
            c.key === key ? { ...c, quantity: c.quantity + qty } : c
          );
        }
        return [
          ...prev,
          {
            key,
            itemId: payload.itemId,
            name: payload.name,
            categoryId: payload.categoryId,
            variantLabel: payload.variantLabel,
            cheeseBurst: payload.cheeseBurst,
            unitPrice: payload.unitPrice,
            quantity: qty,
            notes: payload.notes?.trim() || undefined,
          },
        ];
      });
      const detail = [
        payload.variantLabel,
        payload.cheeseBurst ? "Cheese Burst" : "",
      ]
        .filter(Boolean)
        .join(", ");
      showToast(`Added ${payload.name}${detail ? ` (${detail})` : ""} to order`);
    },
    [showToast]
  );

  const updateCartQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.key === key ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((c) => c.key !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const reorder = useCallback(
    (order: SavedOrder) => {
      setCart(order.items);
      setCartOpen(true);
      showToast("Previous order loaded into cart");
    },
    [showToast]
  );

  const saveOrder = useCallback((order: SavedOrder) => {
    setOrders((prev) => [order, ...prev].slice(0, 50));
  }, []);

  const saveReservation = useCallback((res: Reservation) => {
    setReservations((prev) => [res, ...prev].slice(0, 50));
  }, []);

  const saveEnquiry = useCallback((enq: Enquiry) => {
    setEnquiries((prev) => [enq, ...prev].slice(0, 100));
  }, []);

  const toggleFavourite = useCallback(
    (itemId: string, name?: string) => {
      setFavourites((prev) => {
        const exists = prev.includes(itemId);
        const next = exists ? prev.filter((id) => id !== itemId) : [...prev, itemId];
        showToast(
          exists
            ? `Removed ${name || "item"} from favourites`
            : `Saved ${name || "item"} to favourites`,
          "info"
        );
        return next;
      });
    },
    [showToast]
  );

  const openItemModal = useCallback((item: MenuItem, category: MenuCategory) => {
    setSelectedItemModal({ item, category });
  }, []);

  const closeItemModal = useCallback(() => setSelectedItemModal(null), []);

  const cartCount = cart.reduce((acc, c) => acc + c.quantity, 0);
  const cartTotal = cart.reduce((acc, c) => acc + c.unitPrice * c.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        toggleLang,
        menuCategories,
        updateMenuCategories,
        resetMenuCategories,
        offers,
        updateOffers,
        cart,
        cartCount,
        cartTotal,
        isCartOpen,
        setCartOpen,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        reorder,
        orders,
        saveOrder,
        reservations,
        saveReservation,
        enquiries,
        saveEnquiry,
        favourites,
        toggleFavourite,
        selectedItemModal,
        openItemModal,
        closeItemModal,
        menuFilterOverride,
        setMenuFilterOverride,
        isSearchOpen,
        setSearchOpen,
        toasts,
        showToast,
        dismissToast,
        cheeseBurstPrice: CHEESE_BURST_PRICE,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
