import { useState } from 'react';

/**
 * FORMA furniture store — small interactive demo shown on the FORMA UX/UI project page.
 * Pages: home, product configurator (wood + fabric), catalog with filter, cart.
 */

const WOODS = [
    {
      id: 'white-oak',
      name: 'White Oak',
      hex: '#D8C7AE',
      extra: 0,
    },
    {
      id: 'smoked-oak',
      name: 'Smoked Oak',
      hex: '#6E5A47',
      extra: 150,
    },
    {
      id: 'walnut',
      name: 'Walnut',
      hex: '#4A3628',
      extra: 200,
    },
  ],
  FABRICS = [
    {
      id: 'ivory-boucle',
      name: 'Ivory Bouclé',
      hex: '#F2ECE1',
      extra: 0,
    },
    {
      id: 'desert-linen',
      name: 'Desert Linen',
      hex: '#D9CEBE',
      extra: 0,
    },
    {
      id: 'charcoal',
      name: 'Charcoal Wool',
      hex: '#3B3C3E',
      extra: 120,
    },
    {
      id: 'cognac',
      name: 'Cognac Leather',
      hex: '#8F4E2A',
      extra: 400,
    },
  ],
  PRODUCTS = [
    {
      id: 'kinnari',
      name: 'Kinnari Lounge Chair',
      material: 'White Oak & Ivory Bouclé',
      category: 'Lounge Chairs',
      price: 1850,
      badge: 'ICONIC DESIGN',
      bg: '#E8E1D5',
      accent: '#C9B89E',
    },
    {
      id: 'svelvik',
      name: 'Svelvik Modular Sofa',
      material: 'Belgian Sand Linen',
      category: 'Modular Sofas',
      price: 4400,
      badge: 'NEW SEASON',
      bg: '#DFD8CC',
      accent: '#B5A895',
    },
    {
      id: 'moller',
      name: 'Moller Low Daybed',
      material: 'Smoked Oak & Cognac Leather',
      category: 'Daybeds',
      price: 2780,
      badge: 'MADE TO ORDER',
      bg: '#E4DCD1',
      accent: '#8F4E2A',
    },
    {
      id: 'oura',
      name: 'Oura Low Stone Pedestal',
      material: 'Honed Italian Travertine',
      category: 'Tables',
      price: 1150,
      badge: 'IN STOCK',
      bg: '#E6E0D6',
      accent: '#C4B9A6',
    },
  ];
export default function FormaDemo() {
  const [page, setPage] = useState('home'),
    [wood, setWood] = useState(WOODS[0]),
    [fabric, setFabric] = useState(FABRICS[0]),
    [filter, setFilter] = useState('All'),
    [toast, setToast] = useState(null),
    [cart, setCart] = useState([
      {
        id: 'kinnari-default',
        name: 'Kinnari Lounge Chair',
        spec: 'White Oak, Ivory Bouclé',
        price: 1850,
        qty: 1,
        swatch: '#F2ECE1',
      },
      {
        id: 'oura-default',
        name: 'Oura Low Stone Pedestal',
        spec: 'Honed Italian Travertine',
        price: 1150,
        qty: 1,
        swatch: '#D8CFC0',
      },
    ]),
    chairPrice = 1850 + wood.extra + fabric.extra,
    cartCount = cart.reduce((s, t) => s + t.qty, 0),
    cartTotal = cart.reduce((s, t) => s + t.price * t.qty, 0),
    freeDelivery = cartTotal >= 2500,
    showToast = (s) => {
      (setToast(s), window.setTimeout(() => setToast(null), 2200));
    },
    addChair = () => {
      const s = `${wood.name}, ${fabric.name}`,
        t = `kinnari-${wood.id}-${fabric.id}`;
      (setCart((b) =>
        b.find((v) => v.id === t)
          ? b.map((v) =>
              v.id === t
                ? {
                    ...v,
                    qty: v.qty + 1,
                  }
                : v,
            )
          : [
              ...b,
              {
                id: t,
                name: 'Kinnari Lounge Chair',
                spec: s,
                price: chairPrice,
                qty: 1,
                swatch: fabric.hex,
              },
            ],
      ),
        showToast(`Added Kinnari Lounge Chair (${s}) to cart`));
    },
    changeQty = (s, t) => {
      setCart((b) =>
        b
          .map((j) =>
            j.id === s
              ? {
                  ...j,
                  qty: j.qty + t,
                }
              : j,
          )
          .filter((j) => j.qty > 0),
      );
    },
    visibleProducts = filter === 'All' ? PRODUCTS : PRODUCTS.filter((s) => s.category === filter);
  return (
    <div className="fm-shell">
      <div className="fm-chrome">
        <span className="fm-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="fm-url">
          {'forma.design / '}
          {page}
        </span>
        <span className="fm-live">● Retina Vector Interactive Demo</span>
      </div>
      <div className="fm-announce">
        COMPLIMENTARY WHITE-GLOVE DELIVERY ON ORDERS OVER $2,500 — AUTUMN SANCTUARY COLLECTION
      </div>
      <header className="fm-header">
        <button type="button" className="fm-logo" onClick={() => setPage('home')}>
          FORMA
        </button>
        <nav className="fm-nav" aria-label="FORMA demo navigation">
          <button type="button" className={page === 'home' ? 'is-on' : ''} onClick={() => setPage('home')}>
            Home
          </button>
          <button type="button" className={page === 'product' ? 'is-on' : ''} onClick={() => setPage('product')}>
            Kinnari Chair
          </button>
          <button type="button" className={page === 'catalog' ? 'is-on' : ''} onClick={() => setPage('catalog')}>
            Catalog
          </button>
          <button type="button" className={page === 'cart' ? 'is-on' : ''} onClick={() => setPage('cart')}>
            Cart ({cartCount})
          </button>
        </nav>
      </header>
      {toast && <div className="fm-toast">{toast}</div>}
      <div className="fm-viewport" data-lenis-prevent="">
        {page === 'home' && (
          <div className="fm-home">
            <section className="fm-hero-banner">
              <div className="fm-hero-overlay">
                <span className="fm-hero-kicker">AUTUMN SANCTUARY COLLECTION, 2026</span>
                <h2>Make Space for Better Living.</h2>
                <p>
                  Sculptural furniture crafted from FSC-certified Nordic oak, honed Italian travertine, and tactile
                  bouclé — built for quiet architectural spaces.
                </p>
                <div className="fm-hero-actions">
                  <button type="button" className="fm-cta-light" onClick={() => setPage('catalog')}>
                    EXPLORE COLLECTION →
                  </button>
                  <button type="button" className="fm-cta-ghost" onClick={() => setPage('product')}>
                    CONFIGURE KINNARI CHAIR
                  </button>
                </div>
              </div>
            </section>
            <section className="fm-home-sec">
              <div className="fm-sec-head">
                <div>
                  <span className="fm-kicker">CURATED CATEGORIES</span>
                  <h3 className="fm-serif-title">Form Shaped by Purpose</h3>
                </div>
                <button type="button" className="fm-link-btn" onClick={() => setPage('catalog')}>
                  View all categories →
                </button>
              </div>
              <div className="fm-cat-grid">
                {[
                  {
                    title: 'Seating & Lounging',
                    count: '24 pieces',
                    bg: '#E3DACD',
                  },
                  {
                    title: 'Dining & Tables',
                    count: '16 pieces',
                    bg: '#D8CEBF',
                  },
                  {
                    title: 'Bedroom Sanctuary',
                    count: '12 pieces',
                    bg: '#E7E0D6',
                  },
                  {
                    title: 'Lighting & Objects',
                    count: '19 pieces',
                    bg: '#CFC5B5',
                  },
                ].map((s) => (
                  <button
                    key={s.title}
                    type="button"
                    className="fm-cat-card"
                    style={{
                      backgroundColor: s.bg,
                    }}
                    onClick={() => setPage('catalog')}
                  >
                    <span>{s.count}</span>
                    <strong>{s.title}</strong>
                  </button>
                ))}
              </div>
            </section>
            <section className="fm-home-sec">
              <div className="fm-sec-head">
                <div>
                  <span className="fm-kicker">SELECTED WORKS</span>
                  <h3 className="fm-serif-title">Best-Selling Pieces</h3>
                </div>
              </div>
              <div className="fm-catalog-grid">
                {PRODUCTS.map((s) => (
                  <div key={s.id} className="fm-card">
                    <div
                      className="fm-card-art"
                      style={{
                        backgroundColor: s.bg,
                      }}
                    >
                      <span className="fm-card-badge">{s.badge}</span>
                      <div
                        className="fm-card-monolith"
                        style={{
                          backgroundColor: s.accent,
                        }}
                      />
                    </div>
                    <div className="fm-card-body">
                      <h4>{s.name}</h4>
                      <p>{s.material}</p>
                      <div className="fm-card-foot">
                        <strong>${s.price.toLocaleString()}</strong>
                        <button
                          type="button"
                          onClick={() => {
                            s.id === 'kinnari'
                              ? setPage('product')
                              : (setCart((t) => [
                                  ...t,
                                  {
                                    id: `${s.id}-${Date.now()}`,
                                    name: s.name,
                                    spec: s.material,
                                    price: s.price,
                                    qty: 1,
                                    swatch: s.accent,
                                  },
                                ]),
                                showToast(`Added ${s.name} to cart`));
                          }}
                        >
                          {s.id === 'kinnari' ? 'Configure →' : '+ Add'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            <section className="fm-home-sec fm-philosophy">
              <span className="fm-kicker">OUR ETHOS</span>
              <h3 className="fm-serif-title">The Philosophy of Permanence</h3>
              <div className="fm-ethos-grid">
                <div>
                  <span>01</span>
                  <strong>Honest Materials</strong>
                  <p>100% FSC-certified European timber treated solely with organic plant oils.</p>
                </div>
                <div>
                  <span>02</span>
                  <strong>Master Craftsmanship</strong>
                  <p>Mortise-and-tenon joinery engineered to endure generations of daily living.</p>
                </div>
                <div>
                  <span>03</span>
                  <strong>White-Glove Placement</strong>
                  <p>Complimentary in-room assembly and packaging removal on orders over $2,500.</p>
                </div>
              </div>
            </section>
            <footer className="fm-demo-footer">
              <strong>FORMA</strong>
              <span>Thoughtfully Designed Living, Stockholm, Copenhagen, New York</span>
            </footer>
          </div>
        )}
        {page === 'product' && (
          <div className="fm-pdp">
            <div
              className="fm-pdp-visual"
              style={{
                background: 'linear-gradient(155deg, #F4EFE6 0%, #E6DDD0 100%)',
              }}
            >
              <span className="fm-edition">EDITION 2026, FSC TIMBER</span>
              <svg viewBox="0 0 360 320" className="fm-chair-svg" aria-label="Kinnari Lounge Chair preview">
                <ellipse cx="180" cy="286" rx="108" ry="14" fill="#1E1B18" opacity="0.1" />
                <rect
                  x="104"
                  y="68"
                  width="152"
                  height="106"
                  rx="22"
                  fill={fabric.hex}
                  stroke="#1E1B18"
                  strokeOpacity="0.14"
                  strokeWidth="2"
                />
                <rect
                  x="92"
                  y="162"
                  width="176"
                  height="44"
                  rx="14"
                  fill={fabric.hex}
                  stroke="#1E1B18"
                  strokeOpacity="0.14"
                  strokeWidth="2"
                />
                <path
                  d="M84 138 C84 128, 96 126, 118 126 L124 126 M276 138 C276 128, 264 126, 242 126 L236 126"
                  fill="none"
                  stroke={wood.hex}
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M90 138 L98 272 M270 138 L262 272 M116 206 L108 268 M244 206 L252 268 M96 206 L264 206"
                  fill="none"
                  stroke={wood.hex}
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="fm-pdp-caption">
                <span>{wood.name}</span>
                <i>/</i>
                <span>{fabric.name}</span>
              </div>
            </div>
            <div className="fm-pdp-info">
              <span className="fm-kicker">THE STUDIO COLLECTION, ★ 4.9 (118 REVIEWS)</span>
              <h3 className="fm-serif-title">Kinnari Lounge Chair</h3>
              <p className="fm-sub">Designed by Henrik Lund for FORMA — Copenhagen</p>
              <div className="fm-price-row">
                <strong>${chairPrice.toLocaleString()}</strong>
                <span>USD, Complimentary White-Glove Delivery</span>
              </div>
              <div className="fm-opt-group">
                <div className="fm-opt-label">
                  <span>FRAME TIMBER:</span> <b>{wood.name}</b>
                </div>
                <div className="fm-swatch-row">
                  {WOODS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`fm-swatch-btn ${wood.id === s.id ? 'is-active' : ''}`}
                      onClick={() => setWood(s)}
                    >
                      <i
                        style={{
                          backgroundColor: s.hex,
                        }}
                      />
                      <span>{s.name}</span>
                      {s.extra > 0 && <small>+${s.extra}</small>}
                    </button>
                  ))}
                </div>
              </div>
              <div className="fm-opt-group">
                <div className="fm-opt-label">
                  <span>UPHOLSTERY:</span> <b>{fabric.name}</b>
                </div>
                <div className="fm-swatch-row">
                  {FABRICS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`fm-swatch-btn ${fabric.id === s.id ? 'is-active' : ''}`}
                      onClick={() => setFabric(s)}
                    >
                      <i
                        style={{
                          backgroundColor: s.hex,
                        }}
                      />
                      <span>{s.name}</span>
                      {s.extra > 0 && <small>+${s.extra}</small>}
                    </button>
                  ))}
                </div>
              </div>
              <button type="button" className="fm-cta-dark" onClick={addChair}>
                ADD TO CART — ${chairPrice.toLocaleString()}
              </button>
              <div className="fm-trust-row">
                <span>100% FSC Timber</span>
                <span>30-Day Home Trial</span>
                <span>10-Yr Warranty</span>
              </div>
            </div>
          </div>
        )}
        {page === 'catalog' && (
          <div className="fm-catalog">
            <div className="fm-catalog-head">
              <div>
                <span className="fm-kicker">SERIES NO. 04 — LIVING ARCHETYPES</span>
                <h3 className="fm-serif-title">Seating & Lounging</h3>
              </div>
              <div className="fm-filter-pills">
                {['All', 'Lounge Chairs', 'Modular Sofas', 'Daybeds', 'Tables'].map((s) => (
                  <button key={s} type="button" className={filter === s ? 'is-on' : ''} onClick={() => setFilter(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="fm-catalog-grid">
              {visibleProducts.map((s) => (
                <div key={s.id} className="fm-card">
                  <div
                    className="fm-card-art"
                    style={{
                      backgroundColor: s.bg,
                    }}
                  >
                    <span className="fm-card-badge">{s.badge}</span>
                    <div
                      className="fm-card-monolith"
                      style={{
                        backgroundColor: s.accent,
                      }}
                    />
                  </div>
                  <div className="fm-card-body">
                    <h4>{s.name}</h4>
                    <p>{s.material}</p>
                    <div className="fm-card-foot">
                      <strong>${s.price.toLocaleString()}</strong>
                      <button
                        type="button"
                        onClick={() => {
                          s.id === 'kinnari'
                            ? setPage('product')
                            : (setCart((t) => [
                                ...t,
                                {
                                  id: `${s.id}-${Date.now()}`,
                                  name: s.name,
                                  spec: s.material,
                                  price: s.price,
                                  qty: 1,
                                  swatch: s.accent,
                                },
                              ]),
                              showToast(`Added ${s.name} to cart`));
                        }}
                      >
                        {s.id === 'kinnari' ? 'Configure →' : '+ Add'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {page === 'cart' && (
          <div className="fm-cart">
            <div className="fm-delivery-bar">
              <span>
                {freeDelivery
                  ? '✓ Unlocked Complimentary White-Glove Delivery & In-Room Placement ($350 value)'
                  : `Add $${(2500 - cartTotal).toLocaleString()} more to unlock Complimentary White-Glove Delivery`}
              </span>
              <div className="fm-delivery-track">
                <span
                  style={{
                    width: `${Math.min(100, (cartTotal / 2500) * 100)}%`,
                  }}
                />
              </div>
            </div>
            <div className="fm-cart-grid">
              <div className="fm-cart-list">
                {cart.length === 0 ? (
                  <div className="fm-empty">Your sanctuary cart is empty.</div>
                ) : (
                  cart.map((s) => (
                    <div key={s.id} className="fm-cart-item">
                      <span
                        className="fm-cart-thumb"
                        style={{
                          backgroundColor: s.swatch,
                        }}
                      />
                      <div>
                        <strong>{s.name}</strong>
                        <p>{s.spec}</p>
                      </div>
                      <div className="fm-qty">
                        <button type="button" onClick={() => changeQty(s.id, -1)}>
                          −
                        </button>
                        <span>{s.qty}</span>
                        <button type="button" onClick={() => changeQty(s.id, 1)}>
                          +
                        </button>
                      </div>
                      <strong className="fm-cart-price">${(s.price * s.qty).toLocaleString()}</strong>
                    </div>
                  ))
                )}
              </div>
              <div className="fm-summary">
                <h4>Order Summary</h4>
                <div className="fm-sum-row">
                  <span>Subtotal</span>
                  <b>${cartTotal.toLocaleString()}</b>
                </div>
                <div className="fm-sum-row">
                  <span>White-Glove Placement</span>
                  <b>{freeDelivery ? 'FREE' : '$350'}</b>
                </div>
                <div className="fm-sum-total">
                  <span>Total</span>
                  <strong>
                    ${(cartTotal + (freeDelivery ? 0 : 350)).toLocaleString()}
                    {' USD'}
                  </strong>
                </div>
                <button
                  type="button"
                  className="fm-cta-dark"
                  onClick={() => showToast('Demo checkout ready — thank you for exploring FORMA!')}
                >
                  PROCEED TO CHECKOUT →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
