import React, { useEffect, useState } from 'react';
import { getCart, getTotals, removeItem, setQuantity, clearCart } from '../utils/cart';
import { useAuth } from '../auth/AuthProvider';

function formatPrice(v) {
  return `$${(v || 0).toFixed(2)}`;
}

export default function CartModal({ open, onClose }) {
  const { user } = useAuth();
  const [cart, setCart] = useState(getCart());
  const [totals, setTotals] = useState(getTotals());
  const [placing, setPlacing] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const update = () => {
      setCart(getCart());
      setTotals(getTotals());
    };
    // listen to storage updates (other tabs) and custom event (same tab)
    const onStorage = (e) => { if (e.key === null || e.key === 'cart') update(); };
    const onCustom = () => update();

    window.addEventListener('storage', onStorage);
    window.addEventListener('cart_update', onCustom);
    // initial
    update();

    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('cart_update', onCustom);
    };
  }, []);

  if (!open) return null;

  async function placeOrder() {
    if (!cart || !cart.items || cart.items.length === 0) {
      alert('Your cart is empty.');
      return;
    }

    setPlacing(true);
    setMessage(null);

    const payload = {
      items: cart.items.map(it => ({
        id: it.id,
        name: it.name,
        price: it.price,
        quantity: it.quantity,
        img: it.img,
      })),
      totals,
      createdAt: new Date().toISOString(),
      user: user ? { id: user.id || user.uid || null, email: user.email || null, name: user.name || null } : null,
    };

    try {
      // Change this endpoint if your backend expects another path
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(user && user.token ? { Authorization: `Bearer ${user.token}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const txt = await res.text().catch(() => '');
        throw new Error(txt || `Request failed with status ${res.status}`);
      }

      // If we get here, order created successfully.
      // 1) Clear cart (your util)
      try {
        clearCart();
      } catch (e) {
        console.warn('clearCart() failed:', e);
      }

      // 2) Clear storage to "release everything"
      try {
        // WARNING: this clears all localStorage/sessionStorage keys (including auth tokens/settings)
        localStorage.clear();
        sessionStorage.clear();
      } catch (e) {
        console.warn('Failed to clear storage:', e);
      }

      // 3) Notify app and close modal
      try {
        window.dispatchEvent(new Event('cart_update'));
      } catch (e) {
        console.warn('Failed to dispatch cart_update:', e);
      }

      onClose?.();

      // 4) Reload the page to fully reset the app
      window.location.reload();
    } catch (err) {
      console.error('Place order failed:', err);
      setMessage('Failed to place order. Please try again.');
      alert('Failed to place order. See console for details.');
      setPlacing(false);
    }
  }

  return (
    // Simple centered modal (Bootstrap-like)
    <div
      className="modal-backdrop"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.6)',
        zIndex: 1050,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      onClick={onClose}
    >
      <div
        className="card"
        style={{ width: 760, maxWidth: '95%', maxHeight: '85vh', overflow: 'auto', borderRadius: 12 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Your Cart ({totals.totalQuantity})</h5>
          <div>
            <button
              className="btn btn-sm btn-outline-secondary me-2"
              onClick={() => { clearCart(); setCart(getCart()); setTotals(getTotals()); }}
            >
              Clear
            </button>
            <button className="btn btn-sm btn-dark" onClick={onClose}>Close</button>
          </div>
        </div>

        <div className="card-body">
          {cart.items.length === 0 ? (
            <div className="text-center py-5 text-muted">Your cart is empty</div>
          ) : (
            cart.items.map(item => (
              <div key={item.id} className="d-flex align-items-center gap-3 mb-3">
                <img src={item.img} alt={item.name} style={{ width: 90, height: 64, objectFit: 'cover', borderRadius: 8 }} />
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <div className="fw-bold">{item.name}</div>
                      <div className="text-muted" style={{ fontSize: 14 }}>{String(item.price)}</div>
                    </div>
                    <div className="text-end">
                      <div className="fw-bold">{formatPrice((parseFloat(String(item.price).replace(/[^0-9.-]+/g,'')) || 0) * (item.quantity || 0))}</div>
                      <button className="btn btn-link text-danger btn-sm" onClick={() => { removeItem(item.id); setCart(getCart()); setTotals(getTotals()); }}>Remove</button>
                    </div>
                  </div>

                  <div className="d-flex align-items-center mt-2">
                    <div className="input-group input-group-sm" style={{ width: 120 }}>
                      <button className="btn btn-outline-secondary" onClick={() => { setQuantity(item.id, (item.quantity || 1) - 1); setCart(getCart()); setTotals(getTotals()); }}>-</button>
                      <input className="form-control text-center" value={item.quantity || 0} readOnly />
                      <button className="btn btn-outline-secondary" onClick={() => { setQuantity(item.id, (item.quantity || 0) + 1); setCart(getCart()); setTotals(getTotals()); }}>+</button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="card-footer d-flex justify-content-between align-items-center">
          <div>
            <div className="text-muted" style={{ fontSize: 14 }}>Subtotal</div>
            <div className="fw-bold fs-5">{formatPrice(totals.totalPrice)}</div>
          </div>
          <div style={{ minWidth: 320, display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button className="btn btn-outline-secondary" onClick={() => { alert('Implement shipping/payment flow'); }}>Continue Shopping</button>

            {/* Place Order button inside the cart modal */}
            <button
              className="btn btn-success"
              onClick={placeOrder}
              disabled={placing || cart.items.length === 0}
              title={cart.items.length === 0 ? 'Cart is empty' : 'Place order now'}
            >
              {placing ? 'Placing...' : 'Place Order'}
            </button>

            {/* Keep existing Checkout button if you need a different flow */}
            <button className="btn btn-primary" onClick={() => { alert('Proceed to checkout — implement backend/payment'); }}>Checkout</button>
          </div>
        </div>

        {message && (
          <div className="p-3">
            <div className="alert alert-info m-0">{message}</div>
          </div>
        )}
      </div>
    </div>
  );
}