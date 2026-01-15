import React, { createContext, useState, useEffect, useContext } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const localData = localStorage.getItem('rumeliSepeti_cart');
    return localData ? JSON.parse(localData) : [];
  });

  const [orders, setOrders] = useState(() => {
    const localData = localStorage.getItem('rumeliSepeti_orders');
    return localData ? JSON.parse(localData) : [];
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    const localData = localStorage.getItem('rumeliSepeti_coupon');
    return localData ? JSON.parse(localData) : null;
  });

  useEffect(() => {
    localStorage.setItem('rumeliSepeti_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('rumeliSepeti_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem('rumeliSepeti_coupon', JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem('rumeliSepeti_coupon');
    }
  }, [appliedCoupon]);

  const addToCart = (product, quantity = 1, selectedSize = null, selectedExtras = [], note = '') => {
    setCart(prevCart => {
      const cartItem = {
        ...product,
        quantity,
        selectedSize: selectedSize || (product.sizes && product.sizes[0] ? product.sizes[0].name : null),
        selectedExtras: selectedExtras || [],
        note,
        cartItemId: `${product.id}_${selectedSize || 'default'}_${JSON.stringify(selectedExtras)}_${Date.now()}`
      };

      // Aynı ürün, boyut ve ekstralar varsa miktarı artır
      const existingIndex = prevCart.findIndex(item => 
        item.id === product.id && 
        item.selectedSize === cartItem.selectedSize &&
        JSON.stringify(item.selectedExtras.sort()) === JSON.stringify(selectedExtras.sort()) &&
        item.note === note
      );

      if (existingIndex !== -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingIndex].quantity += quantity;
        return updatedCart;
      }

      return [...prevCart, cartItem];
    });
  };

  const removeFromCart = (cartItemId) => {
    setCart(prevCart => prevCart.filter(item => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.cartItemId === cartItemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const calculateItemPrice = (item) => {
    let basePrice = item.price;
    
    // Boyut fiyatını ekle
    if (item.selectedSize && item.sizes) {
      const size = item.sizes.find(s => s.name === item.selectedSize);
      if (size) {
        basePrice += size.price;
      }
    }

    // Ekstra malzeme fiyatlarını ekle
    if (item.selectedExtras && item.selectedExtras.length > 0) {
      const extrasTotal = item.selectedExtras.reduce((sum, extraName) => {
        const extra = item.extras?.find(e => e.name === extraName);
        return sum + (extra ? extra.price : 0);
      }, 0);
      basePrice += extrasTotal;
    }

    return basePrice * item.quantity;
  };

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => total + calculateItemPrice(item), 0);
  };

  const calculateTax = () => {
    const subtotal = calculateSubtotal();
    return subtotal * 0.20; // %20 KDV
  };

  const calculateDiscount = () => {
    if (!appliedCoupon) return 0;
    
    const subtotal = calculateSubtotal();
    if (subtotal < appliedCoupon.minOrderAmount) return 0;

    if (appliedCoupon.discountType === 'percentage') {
      return (subtotal * appliedCoupon.discountValue) / 100;
    } else {
      return appliedCoupon.discountValue;
    }
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const tax = calculateTax();
    const discount = calculateDiscount();
    return subtotal + tax - discount;
  };

  const applyCoupon = (coupon) => {
    setAppliedCoupon(coupon);
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const addOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      id: Date.now(),
      orderNumber: `RS-${Date.now()}`,
      date: new Date().toISOString(),
      status: 'Hazırlanıyor'
    };
    setOrders(prevOrders => [newOrder, ...prevOrders]);
    return newOrder;
  };

  const reorder = (order) => {
    order.items.forEach(item => {
      const product = {
        ...item,
        sizes: item.sizes || [],
        extras: item.extras || []
      };
      addToCart(product, item.quantity, item.size, item.extras || [], item.note || '');
    });
  };

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const values = {
    cart,
    orders,
    appliedCoupon,
    totalItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    calculateItemPrice,
    calculateSubtotal,
    calculateTax,
    calculateDiscount,
    calculateTotal,
    applyCoupon,
    removeCoupon,
    addOrder,
    reorder
  };

  return <CartContext.Provider value={values}>{children}</CartContext.Provider>;
};
