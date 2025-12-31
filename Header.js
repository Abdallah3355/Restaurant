import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import CartModal from './CartModal';
import { getTotals } from '../utils/cart';

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [cartOpen, setCartOpen] = useState(false);
  const [totals, setTotals] = useState(() => getTotals());

  useEffect(() => {
    const update = () => setTotals(getTotals());
    const onStorage = (e) => { if (e.key === 'cart') update(); };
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

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container">
          <NavLink className="navbar-brand" to="/">Restaurant</NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <NavLink className={({isActive}) => "nav-link" + (isActive ? " active" : "")} to="/">Home</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={({isActive}) => "nav-link" + (isActive ? " active" : "")} to="/about">About</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={({isActive}) => "nav-link" + (isActive ? " active" : "")} to="/services">Services</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={({isActive}) => "nav-link" + (isActive ? " active" : "")} to="/menu">Menu</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={({isActive}) => "nav-link" + (isActive ? " active" : "")} to="/contact">Contact</NavLink>
              </li>

              {!user ? (
                <>
                  <li className="nav-item">
                    <NavLink className={({isActive}) => "nav-link" + (isActive ? " active" : "")} to="/login">Login</NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className={({isActive}) => "nav-link" + (isActive ? " active" : "")} to="/signup">Sign up</NavLink>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <span className="nav-link" style={{ cursor: 'default' }}>{user.name || user.email}</span>
                  </li>
                  <li className="nav-item">
                    <button className="btn btn-outline-light ms-2" onClick={handleLogout} style={{ borderColor: '#ffbe33', color: '#fff' }}>
                      Logout
                    </button>
                  </li>
                </>
              )}

              {/* Cart button with badge */}
              <li className="nav-item ms-3">
                <button
                  className="btn btn-sm btn-dark position-relative"
                  style={{ background: '#222', borderColor: '#ffbe33', color: '#fff' }}
                  onClick={() => setCartOpen(true)}
                  aria-label="Open cart"
                >
                  <i className="bi bi-cart-fill" style={{ marginRight: 6 }}></i>
                  Cart
                  {totals.totalQuantity > 0 && (
                    <span className="badge bg-danger rounded-pill position-absolute" style={{ top: -6, right: -8 }}>
                      {totals.totalQuantity}
                    </span>
                  )}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <CartModal open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}

export default Header;