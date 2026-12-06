"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { PRODUCTS } from "@/data/products";
import { CartItem, CustomerUser, Order, Product, ProductVariant } from "@/types/store";

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  user: CustomerUser | null;
  orders: Order[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  toastMessage: string | null;
  promoCode: string;
  cartCount: number;
  subtotalNpr: number;
  discountNpr: number;
  deliveryFeeNpr: number;
  totalNpr: number;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  addToCart: (product: Product, variant?: ProductVariant, quantity?: number) => void;
  updateCartQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  loginUser: (email: string, password: string) => { ok: boolean; message: string };
  registerUser: (input: {
    fullName: string;
    email: string;
    phone: string;
    city: string;
    address: string;
    password: string;
  }) => { ok: boolean; message: string };
  logoutUser: () => void;
  placeOrder: (input: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    city: string;
    address: string;
    paymentMethod: Order["paymentMethod"];
  }) => Order;
  getOrderById: (id: string) => Order | undefined;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  cart: "ktm_cosmetics_cart_v1",
  wishlist: "ktm_cosmetics_wishlist_v1",
  user: "ktm_cosmetics_user_v1",
  accounts: "ktm_cosmetics_accounts_v1",
  orders: "ktm_cosmetics_orders_v1",
  promo: "ktm_cosmetics_promo_v1",
};

interface StoredAccount extends CustomerUser {
  password: string;
}

const SEED_ORDERS: Order[] = [
  {
    id: "ord-demo-1001",
    orderNumber: "KTM-2026-1084",
    createdAt: "2026-11-24T14:20:00+05:45",
    status: "Delivered",
    customerName: "Ananya Shrestha",
    customerEmail: "ananya@ktmbeauty.np",
    customerPhone: "+977 9841000192",
    city: "Kathmandu",
    address: "Lazimpat Ward 2, Kathmandu",
    paymentMethod: "eSewa",
    promoCode: "GLOW10",
    subtotalNpr: 5600,
    discountNpr: 560,
    deliveryFeeNpr: 0,
    totalNpr: 5040,
    items: [
      {
        productId: "prod-1",
        name: "MAC Matte Lipstick",
        brandName: "MAC Cosmetics",
        variantLabel: "Velvet Teddy (Rose Nude)",
        priceNpr: 3450,
        quantity: 1,
        image: "/images/cat-lip-makeup.jpg",
      },
      {
        productId: "prod-6",
        name: "COSRX Snail Mucin Essence",
        brandName: "COSRX",
        variantLabel: "100 ml Pump Bottle",
        priceNpr: 2150,
        quantity: 1,
        image: "/images/prod-serum-single.jpg",
      },
    ],
  },
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(["prod-1", "prod-4", "prod-7"]);
  const [user, setUser] = useState<CustomerUser | null>(null);
  const [orders, setOrders] = useState<Order[]>(SEED_ORDERS);
  const [promoCode, setPromoCode] = useState<string>("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEYS.cart);
      const savedWishlist = localStorage.getItem(STORAGE_KEYS.wishlist);
      const savedUser = localStorage.getItem(STORAGE_KEYS.user);
      const savedOrders = localStorage.getItem(STORAGE_KEYS.orders);
      const savedPromo = localStorage.getItem(STORAGE_KEYS.promo);

      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      if (savedUser) setUser(JSON.parse(savedUser));
      if (savedOrders) setOrders(JSON.parse(savedOrders));
      if (savedPromo) setPromoCode(savedPromo);
    } catch {
      // Ignore corrupt storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (user) localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEYS.user);
  }, [user, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.promo, promoCode);
  }, [promoCode, hydrated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const addToCart = (product: Product, variant?: ProductVariant, quantity = 1) => {
    const chosen = variant ?? product.variants[0];
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === product.id && item.variantId === chosen.id
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id && item.variantId === chosen.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: chosen.id,
          variantLabel: chosen.label,
          name: product.name,
          brandName: product.brandName,
          priceNpr: chosen.priceNpr,
          originalPriceNpr: chosen.originalPriceNpr,
          image: product.image,
          slug: product.slug,
          quantity,
        },
      ];
    });
    showToast(`Added ${product.name} to your beauty bag`);
  };

  const updateCartQuantity = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode("");
  };

  const applyPromoCode = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (!clean) {
      setPromoCode("");
      return { ok: true, message: "Promo code cleared." };
    }
    if (clean === "GLOW10" || clean === "KTMBEAUTY") {
      setPromoCode(clean);
      showToast(`Promo ${clean} applied!`);
      return {
        ok: true,
        message: clean === "GLOW10" ? "10% GLOW10 discount applied!" : "15% KTMBEAUTY VIP discount applied!",
      };
    }
    return { ok: false, message: "Invalid code. Try GLOW10 or KTMBEAUTY." };
  };

  const toggleWishlist = (productId: string) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      if (prod) {
        showToast(
          exists
            ? `Removed ${prod.name} from wishlist`
            : `Saved ${prod.name} to your wishlist`
        );
      }
      return next;
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const loginUser = (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail === "ananya@ktmbeauty.np" && password === "beauty123") {
      const demo: CustomerUser = {
        id: "user-demo",
        fullName: "Ananya Shrestha",
        email: "ananya@ktmbeauty.np",
        phone: "+977 9841000192",
        city: "Kathmandu",
        address: "Lazimpat Ward 2, Kathmandu",
        joinedAt: "2026-06-12",
      };
      setUser(demo);
      showToast("Welcome back, Ananya!");
      return { ok: true, message: "Signed in successfully." };
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.accounts);
      const accounts: StoredAccount[] = raw ? JSON.parse(raw) : [];
      const match = accounts.find(
        (a) => a.email.toLowerCase() === cleanEmail && a.password === password
      );
      if (!match) {
        return { ok: false, message: "Invalid email or password." };
      }
      const { password: _p, ...safeUser } = match;
      void _p;
      setUser(safeUser);
      showToast(`Welcome back, ${safeUser.fullName}!`);
      return { ok: true, message: "Signed in successfully." };
    } catch {
      return { ok: false, message: "Could not sign in right now." };
    }
  };

  const registerUser = (input: {
    fullName: string;
    email: string;
    phone: string;
    city: string;
    address: string;
    password: string;
  }) => {
    const cleanEmail = input.email.trim().toLowerCase();
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.accounts);
      const accounts: StoredAccount[] = raw ? JSON.parse(raw) : [];
      if (accounts.some((a) => a.email.toLowerCase() === cleanEmail)) {
        return { ok: false, message: "An account with this email already exists." };
      }
      const newAcc: StoredAccount = {
        id: `user-${Date.now()}`,
        fullName: input.fullName.trim(),
        email: cleanEmail,
        phone: input.phone.trim(),
        city: input.city.trim(),
        address: input.address.trim(),
        joinedAt: new Date().toISOString().slice(0, 10),
        password: input.password,
      };
      localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify([...accounts, newAcc]));
      const { password: _p, ...safeUser } = newAcc;
      void _p;
      setUser(safeUser);
      showToast(`Welcome to KTM Cosmetics Hub, ${safeUser.fullName}!`);
      return { ok: true, message: "Account created!" };
    } catch {
      return { ok: false, message: "Unable to create account." };
    }
  };

  const logoutUser = () => {
    setUser(null);
    showToast("Signed out of your beauty account.");
  };

  const subtotalNpr = useMemo(
    () => cart.reduce((sum, item) => sum + item.priceNpr * item.quantity, 0),
    [cart]
  );

  const discountNpr = useMemo(() => {
    if (!subtotalNpr) return 0;
    if (promoCode === "GLOW10") return Math.round(subtotalNpr * 0.1);
    if (promoCode === "KTMBEAUTY") return Math.round(subtotalNpr * 0.15);
    return 0;
  }, [subtotalNpr, promoCode]);

  const deliveryFeeNpr = useMemo(() => {
    if (subtotalNpr === 0) return 0;
    return subtotalNpr - discountNpr >= 5000 ? 0 : 150;
  }, [subtotalNpr, discountNpr]);

  const totalNpr = useMemo(
    () => Math.max(0, subtotalNpr - discountNpr + deliveryFeeNpr),
    [subtotalNpr, discountNpr, deliveryFeeNpr]
  );

  const placeOrder = (input: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    city: string;
    address: string;
    paymentMethod: Order["paymentMethod"];
  }): Order => {
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: `KTM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: "Confirmed",
      customerName: input.customerName,
      customerEmail: input.customerEmail,
      customerPhone: input.customerPhone,
      city: input.city,
      address: input.address,
      paymentMethod: input.paymentMethod,
      promoCode: promoCode || undefined,
      subtotalNpr,
      discountNpr,
      deliveryFeeNpr,
      totalNpr,
      items: cart.map((item) => ({
        productId: item.productId,
        name: item.name,
        brandName: item.brandName,
        variantLabel: item.variantLabel,
        priceNpr: item.priceNpr,
        quantity: item.quantity,
        image: item.image,
      })),
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const getOrderById = (id: string) => orders.find((o) => o.id === id);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        user,
        orders,
        isCartOpen,
        isSearchOpen,
        quickViewProduct,
        toastMessage,
        promoCode,
        cartCount,
        subtotalNpr,
        discountNpr,
        deliveryFeeNpr,
        totalNpr,
        setIsCartOpen,
        setIsSearchOpen,
        setQuickViewProduct,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        applyPromoCode,
        toggleWishlist,
        isWishlisted,
        loginUser,
        registerUser,
        logoutUser,
        placeOrder,
        getOrderById,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
