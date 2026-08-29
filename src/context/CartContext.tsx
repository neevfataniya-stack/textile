import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '../types';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedColor?: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  tax: number;
  shippingCost: number;
  discount: number;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  total: number;
  sellerGroups: {
    supplierId: string;
    supplierName: string;
    supplierCity: string;
    supplierCountry: string;
    items: CartItem[];
    subtotal: number;
  }[];
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('gtm_cart_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discountAmount, setDiscountAmount] = useState<number>(0);

  useEffect(() => {
    try {
      localStorage.setItem('gtm_cart_items', JSON.stringify(items));
    } catch (e) {
      console.error(e);
    }
  }, [items]);

  const calculateUnitPrice = (product: Product, qty: number): number => {
    if (qty >= 5000 && product.bulkPrice) {
      return product.bulkPrice;
    }
    if (qty >= product.moq) {
      return product.wholesalePrice;
    }
    return product.retailPrice;
  };

  const addToCart = (product: Product, quantity = 1, selectedColor?: string) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.productId === product.id && i.selectedColor === selectedColor);
      const newQty = existingIndex >= 0 ? prev[existingIndex].quantity + quantity : (quantity >= product.moq ? quantity : product.moq);
      const unitPrice = calculateUnitPrice(product, newQty);
      const totalPrice = unitPrice * newQty;

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          unitPrice,
          totalPrice,
        };
        return updated;
      }

      return [
        ...prev,
        {
          id: `cart-${Date.now()}-${Math.random()}`,
          productId: product.id,
          product,
          quantity: newQty,
          unitPrice,
          totalPrice,
          selectedColor: selectedColor || (product.color && product.color[0]) || 'Standard',
        },
      ];
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setItems((prev) =>
      prev.map((item) => {
        if (item.productId === productId) {
          const unitPrice = calculateUnitPrice(item.product, quantity);
          return {
            ...item,
            quantity,
            unitPrice,
            totalPrice: unitPrice * quantity,
          };
        }
        return item;
      })
    );
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
    setDiscountAmount(0);
  };

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'TEXTILEGLOBAL10') {
      const disc = Math.min(150, subtotal * 0.1);
      setAppliedCoupon(cleanCode);
      setDiscountAmount(disc);
      return { success: true, message: 'Coupon TEXTILEGLOBAL10 applied: 10% discount!' };
    }
    if (cleanCode === 'BULKEXPORT5') {
      const disc = Math.min(500, subtotal * 0.05);
      setAppliedCoupon(cleanCode);
      setDiscountAmount(disc);
      return { success: true, message: 'Coupon BULKEXPORT5 applied: 5% discount!' };
    }
    return { success: false, message: 'Invalid or expired coupon code.' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setDiscountAmount(0);
  };

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.totalPrice, 0);
  const tax = Number((subtotal * 0.05).toFixed(2));
  const shippingCost = items.length > 0 ? (subtotal > 2000 ? 0 : 45.0) : 0;
  const total = Number(Math.max(0, subtotal + tax + shippingCost - discountAmount).toFixed(2));

  // Multi-seller group partitioning
  const sellerGroups = Object.values(
    items.reduce((acc: Record<string, any>, item) => {
      const sId = item.product.supplierId || 'default-supplier';
      if (!acc[sId]) {
        acc[sId] = {
          supplierId: sId,
          supplierName: item.product.supplierName || 'Verified Mill',
          supplierCity: item.product.supplierCity || 'Surat',
          supplierCountry: item.product.supplierCountry || 'India',
          items: [],
          subtotal: 0,
        };
      }
      acc[sId].items.push(item);
      acc[sId].subtotal += item.totalPrice;
      return acc;
    }, {})
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        itemCount,
        subtotal,
        tax,
        shippingCost,
        discount: discountAmount,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        total,
        sellerGroups,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
