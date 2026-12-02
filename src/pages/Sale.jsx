import usePageHead from '../lib/usePageHead.js';
import usePageEffects from '../hooks/usePageEffects.js';
import TopBar from '../components/TopBar.jsx';
import Header from '../components/Header.jsx';
import SaleFooter from '../components/SaleFooter.jsx';
import AuthModal from '../components/AuthModal.jsx';
import CatalogCard from '../components/CatalogCard.jsx';
import ProductQuickView from '../components/ProductQuickView.jsx';
import saleCss from '../styles/sale_style.css?url';
import veloraAppCss from '../styles/velora-app.css?url';

// Same Google Fonts request the original sale.html made.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap';

export default function Sale() {
  const ready = usePageHead({
    title: "Exclusive Sales & Offers | Velora Fashion",
    description:
      "Explore Velora's exclusive live sales, seasonal offers, flash deals, and upcoming collection drops for luxury apparel, footwear, and accessories.",
    stylesheets: [FONTS, saleCss, veloraAppCss],
  });
  usePageEffects(ready);

  if (!ready) return null;

  return (
    <>
      {/* Top Announcement Bar */}
      <TopBar />

      {/* Header & Navigation */}
      <Header active="sale" aboutHref="#footer" />

      <section className="sale-hero">
        <div className="container sale-hero-grid">
          <div className="sale-hero-content">
            <span className="sale-tag">✦ Season Clearance Event</span>
            <h1 className="sale-hero-title">
              Timeless Luxury,
              <br />
              <span>Exclusive Price Reductions</span>
            </h1>
            <p className="sale-hero-desc">
              Discover unprecedented discounts of up to 60% across Velora's premier collections: tailored outerwear, Italian footwear, fine jewelry, and handcrafted leather accessories.
            </p>
            {/* Live Countdown Box */}
            <div className="countdown-box">
              <span className="countdown-label">Flash Sale Ends In:</span>
              <div className="countdown-timer">
                <div className="time-unit">
                  <span className="time-val">23</span>
                  <span className="time-sub">Hours</span>
                </div>
                <span className="time-sep">:</span>
                <div className="time-unit">
                  <span className="time-val">48</span>
                  <span className="time-sub">Mins</span>
                </div>
                <span className="time-sep">:</span>
                <div className="time-unit">
                  <span className="time-val">12</span>
                  <span className="time-sub">Secs</span>
                </div>
              </div>
            </div>
            <div className="sale-hero-actions">
              <a href="#live-deals" className="btn-hero-primary">Explore Live Deals</a>
              <a href="#upcoming-deals" className="btn-hero-secondary">Upcoming Offers</a>
            </div>
          </div>
          <div className="sale-hero-media">
            <img
              src={"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80"}
              alt="Velora Grand Luxury Sale Showcase"
            />
          </div>
        </div>
      </section>

      <section className="live-offers-section" id="live-deals">
        <div className="container">
          <div className="section-header">
            <p className="section-subtitle">✦ Active Right Now</p>
            <h2 className="section-title">Live Sales & Limited-Time Deals</h2>
          </div>
          <div className="catalog-toolbar">
            <div className="filter-pills-row">
              <span className="filter-pill active">All Live Deals</span>
              <span className="filter-pill">Women's Sale</span>
              <span className="filter-pill">Men's Sale</span>
              <span className="filter-pill">Footwear Clearance</span>
              <span className="filter-pill">Accessories Deals</span>
            </div>
          </div>
          <div className="product-grid">
            {/* Deal Item 1 */}
            <CatalogCard
              id="sale-velora-italian-leather-stiletto-pumps"
              discountBadge="50% OFF"
              image="https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/2025/NOVEMBER/25/Rz214ZAX_f04f060dd5564e4f996c6be53151cb20.jpg"
              alt="Italian Leather Stiletto Pumps"
              category="Women's Footwear"
              title="Velora Italian Leather Stiletto Pumps"
              stars="★★★★★"
              reviews="(48)"
              price="$160"
              oldPrice="$320"
              savingsLabel="SAVE $160"
              quickView="#quick-view-deal1"
              actionClass="btn-claim-deal"
              actionLabel="Claim Deal"
            />
            {/* Deal Item 2 */}
            <CatalogCard
              id="sale-hand-burnished-italian-leather-oxfords"
              discountBadge="40% OFF"
              image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScO3rHr1kHzpAg22BQ5L3tQN-x-gYAawX2lJFI804yrRl3ItPHwLsDPJsI&s=10"}
              alt="Italian Hand-Burnished Leather Oxfords"
              category="Men's Footwear"
              title="Hand-Burnished Italian Leather Oxfords"
              stars="★★★★★"
              reviews="(54)"
              price="$216"
              oldPrice="$360"
              savingsLabel="SAVE $144"
              quickView="#quick-view-deal2"
              actionClass="btn-claim-deal"
              actionLabel="Claim Deal"
            />
            {/* Deal Item 3 */}
            <CatalogCard
              id="sale-quilted-leather-chain-shoulder-bag"
              discountBadge="55% OFF"
              image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ038ZTL6XfGyyWEFSYgYStB2hf09u4-1MotRUT9qvhfhkkIDLgNOOvxLVm&s=10"}
              alt="Quilted Chain Shoulder Bag"
              category="Accessories"
              title="Quilted Leather Chain Shoulder Bag"
              stars="★★★★★"
              reviews="(92)"
              price="$195"
              oldPrice="$435"
              savingsLabel="SAVE $240"
              quickView="#quick-view-deal3"
              actionClass="btn-claim-deal"
              actionLabel="Claim Deal"
            />
            {/* Deal Item 4 */}
            <CatalogCard
              id="sale-wool-blend-double-breasted-trench-coat"
              discountBadge="45% OFF"
              image={"https://target.scene7.com/is/image/Target/GUEST_90094093-dce1-4930-8a2c-135f08298982?wid=300&hei=300&fmt=pjpeg"}
              alt="Wool Blend Double-Breasted Coat"
              category="Women's Apparel"
              title="Wool Blend Double-Breasted Trench Coat"
              stars="★★★★★"
              reviews="(64)"
              price="$260"
              oldPrice="$475"
              savingsLabel="SAVE $215"
              quickView="#quick-view-deal4"
              actionClass="btn-claim-deal"
              actionLabel="Claim Deal"
            />
            {/* Deal Item 5 */}
            <CatalogCard
              id="sale-18k-gold-plated-layered-pendant-necklace"
              discountBadge="60% OFF"
              image={"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80"}
              alt="18K Gold Layered Pendant Necklace"
              category="Jewelry"
              title="18K Gold Plated Layered Pendant Necklace"
              stars="★★★★★"
              reviews="(118)"
              price="$88"
              oldPrice="$220"
              savingsLabel="SAVE $132"
              quickView="#quick-view-deal5"
              actionClass="btn-claim-deal"
              actionLabel="Claim Deal"
            />
            {/* Deal Item 6 */}
            <CatalogCard
              id="sale-minimalist-nappa-leather-sneakers"
              discountBadge="35% OFF"
              image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWzP21--jtqeuPsHeiaJa2fk4hD9XcN2iaiMSRF1z-vZFFPo7MrQgvgw&s=10"}
              alt="Minimalist Calfskin Leather Sneakers"
              category="Luxury Sneakers"
              title="Minimalist Nappa Leather Sneakers"
              stars="★★★★★"
              reviews="(78)"
              price="$162"
              oldPrice="$250"
              savingsLabel="SAVE $88"
              quickView="#quick-view-deal6"
              actionClass="btn-claim-deal"
              actionLabel="Claim Deal"
            />
            {/* Deal Item 7 */}
            <CatalogCard
              id="sale-tailored-italian-wool-double-breasted-blazer"
              discountBadge="50% OFF"
              image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbSXOmbIzDJrg73bxK79Ggrp3TxK2qcyALjOk8QHjHMcqD1XN6qSgba6_N&s=10"}
              alt="Men's Italian Wool Blazer"
              category="Men's Apparel"
              title="Tailored Italian Wool Double-Breasted Blazer"
              stars="★★★★★"
              reviews="(51)"
              price="$245"
              oldPrice="$490"
              savingsLabel="SAVE $245"
              quickView="#quick-view-deal7"
              actionClass="btn-claim-deal"
              actionLabel="Claim Deal"
            />
            {/* Deal Item 8 */}
            <CatalogCard
              id="sale-gradient-tinted-retro-square-sunglasses"
              discountBadge="40% OFF"
              image={"https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80"}
              alt="Gradient Retro Square Sunglasses"
              category="Sunglasses"
              title="Gradient Tinted Retro Square Sunglasses"
              stars="★★★★★"
              reviews="(46)"
              price="$90"
              oldPrice="$150"
              savingsLabel="SAVE $60"
              quickView="#quick-view-deal8"
              actionClass="btn-claim-deal"
              actionLabel="Claim Deal"
            />
          </div>
        </div>
      </section>

      <section className="upcoming-section" id="upcoming-deals">
        <div className="container">
          <div className="section-header">
            <p className="section-subtitle">✦ SNEAK PEEK & UPCOMING EVENTS</p>
            <h2 className="section-title">Upcoming Sales & Exclusive Drops</h2>
          </div>
          <div className="upcoming-grid">
            {/* Upcoming 1 */}
            <div className="upcoming-card">
              <div className="upcoming-media">
                <img
                  src={"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80"}
                  alt="Black Friday VIP Early Access"
                />
                <span className="upcoming-status-badge">STARTS IN 3 DAYS</span>
              </div>
              <div className="upcoming-content">
                <p className="upcoming-date">LAUNCHES: AUG 25 • 12:00 AM EST</p>
                <h3 className="upcoming-title">Black Friday VIP Early Access</h3>
                <p className="upcoming-desc">
                  Members get 24-hour priority access to claim up to 70% off luxury outerwear, evening gowns, and Italian leather boots before public release.
                </p>
                <a href="#login-modal" className="btn-remind">
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                  </svg>
                  Get Notified & Remind Me
                </a>
              </div>
            </div>
            {/* Upcoming 2 */}
            <div className="upcoming-card">
              <div className="upcoming-media">
                <img
                  src={"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"}
                  alt="Autumn Footwear Flash Drop"
                />
                <span className="upcoming-status-badge">STARTS IN 5 DAYS</span>
              </div>
              <div className="upcoming-content">
                <p className="upcoming-date">LAUNCHES: AUG 27 • 09:00 AM EST</p>
                <h3 className="upcoming-title">Autumn Footwear Flash Drop</h3>
                <p className="upcoming-desc">
                  Exclusive 48-hour flash sale featuring handmade suede Chelsea boots, Italian Oxfords, and women's knee-high riding boots at flat 40% OFF.
                </p>
                <a href="#login-modal" className="btn-remind">
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                  </svg>
                  Get Notified & Remind Me
                </a>
              </div>
            </div>
            {/* Upcoming 3 */}
            <div className="upcoming-card">
              <div className="upcoming-media">
                <img
                  src={"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80"}
                  alt={"Fine Jewelry & Diamond Bundle"}
                />
                <span className="upcoming-status-badge">NEXT WEEK</span>
              </div>
              <div className="upcoming-content">
                <p className="upcoming-date">LAUNCHES: SEP 01 • 12:00 PM EST</p>
                <h3 className="upcoming-title">Fine Jewelry & Diamond Bundle</h3>
                <p className="upcoming-desc">
                  Buy 1 get 1 50% OFF on all 18K solid gold layered chains, diamond tennis bracelets, crystal ring sets, and waist chains.
                </p>
                <a href="#login-modal" className="btn-remind">
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                  </svg>
                  Get Notified & Remind Me
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="promo-coupons-section">
        <div className="container">
          <div className="section-header">
            <p className="section-subtitle">🏷️ EXTRA SAVINGS COUPONS</p>
            <h2 className="section-title">Unlock Exclusive Promo Codes</h2>
          </div>
          <div className="coupons-grid">
            <div className="coupon-card">
              <div>
                <h3 className="coupon-info-title">Extra 25% Off Storewide</h3>
                <p className="coupon-info-desc">Apply code at checkout on orders over $150. Valid on full-priced & sale items.</p>
              </div>
              <div className="coupon-code-box">
                <span className="code-text">VELORA25</span>
                <span className="code-copy-lbl">CLICK TO COPY</span>
              </div>
            </div>
            <div className="coupon-card">
              <div>
                <h3 className="coupon-info-title">Free Worldwide Express</h3>
                <p className="coupon-info-desc">Complimentary 2-day air shipping on all footwear & accessories orders.</p>
              </div>
              <div className="coupon-code-box">
                <span className="code-text">LUXEEXPRESS</span>
                <span className="code-copy-lbl">CLICK TO COPY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <SaleFooter />

      <ProductQuickView
        id="quick-view-deal1"
        productId="sale-velora-italian-leather-stiletto-pumps"
        closeHref="#live-deals"
        image="https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/2025/NOVEMBER/25/Rz214ZAX_f04f060dd5564e4f996c6be53151cb20.jpg"
        alt="Italian Leather Stiletto Pumps Deal"
        category="50% OFF FLASH DEAL"
        title="Velora Italian Leather Stiletto Pumps"
        price="$160"
        strikePrice="$320"
        description="Limited-time flash sale price! Handcrafted in Florence from 100% Italian calfskin leather with a sleek 105mm heel and cushioned leather footbed."
        addLabel="Claim Deal - Add to Cart"
      />

      <ProductQuickView
        id="quick-view-deal2"
        productId="sale-hand-burnished-italian-leather-oxfords"
        closeHref="#live-deals"
        image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScO3rHr1kHzpAg22BQ5L3tQN-x-gYAawX2lJFI804yrRl3ItPHwLsDPJsI&s=10"}
        alt="Italian Hand-Burnished Leather Oxfords Deal"
        category="40% OFF FLASH DEAL"
        title="Hand-Burnished Italian Leather Oxfords"
        price="$216"
        strikePrice="$360"
        description="Limited-time offer on a full-grain leather Oxford with hand-burnished finishing and Goodyear-welted comfort."
        addLabel="Claim Deal - Add to Cart"
      />

      <ProductQuickView
        id="quick-view-deal3"
        productId="sale-quilted-leather-chain-shoulder-bag"
        closeHref="#live-deals"
        image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ038ZTL6XfGyyWEFSYgYStB2hf09u4-1MotRUT9qvhfhkkIDLgNOOvxLVm&s=10"}
        alt="Quilted Chain Shoulder Bag Deal"
        category="55% OFF FLASH DEAL"
        title="Quilted Leather Chain Shoulder Bag"
        price="$195"
        strikePrice="$435"
        description="Structured quilted leather shoulder bag with a chain strap and polished hardware, now at a limited-time clearance price."
        addLabel="Claim Deal - Add to Cart"
      />

      <ProductQuickView
        id="quick-view-deal4"
        productId="sale-wool-blend-double-breasted-trench-coat"
        closeHref="#live-deals"
        image={"https://target.scene7.com/is/image/Target/GUEST_90094093-dce1-4930-8a2c-135f08298982?wid=300&hei=300&fmt=pjpeg"}
        alt="Wool Blend Double-Breasted Coat Deal"
        category="45% OFF FLASH DEAL"
        title="Wool Blend Double-Breasted Trench Coat"
        price="$260"
        strikePrice="$475"
        description="A statement wool-blend trench with tailored structure, oversized lapels, and a polished, season-ready finish."
        addLabel="Claim Deal - Add to Cart"
      />

      <ProductQuickView
        id="quick-view-deal5"
        productId="sale-18k-gold-plated-layered-pendant-necklace"
        closeHref="#live-deals"
        image={"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80"}
        alt="18K Gold Plated Layered Pendant Necklace Deal"
        category="60% OFF FLASH DEAL"
        title="18K Gold Plated Layered Pendant Necklace"
        price="$88"
        strikePrice="$220"
        description="A graceful layered pendant necklace in warm gold finish, designed to elevate both casual and evening styling."
        addLabel="Claim Deal - Add to Cart"
      />

      <ProductQuickView
        id="quick-view-deal6"
        productId="sale-minimalist-nappa-leather-sneakers"
        closeHref="#live-deals"
        image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWzP21--jtqeuPsHeiaJa2fk4hD9XcN2iaiMSRF1z-vZFFPo7MrQgvgw&s=10"}
        alt="Minimalist Calfskin Leather Sneakers Deal"
        category="35% OFF FLASH DEAL"
        title="Minimalist Nappa Leather Sneakers"
        price="$162"
        strikePrice="$250"
        description="A refined leather sneaker with an understated profile, soft footbed, and premium finish for all-day wear."
        addLabel="Claim Deal - Add to Cart"
      />

      <ProductQuickView
        id="quick-view-deal7"
        productId="sale-tailored-italian-wool-double-breasted-blazer"
        closeHref="#live-deals"
        image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbSXOmbIzDJrg73bxK79Ggrp3TxK2qcyALjOk8QHjHMcqD1XN6qSgba6_N&s=10"}
        alt="Tailored Italian Wool Double-Breasted Blazer Deal"
        category="50% OFF FLASH DEAL"
        title="Tailored Italian Wool Double-Breasted Blazer"
        price="$245"
        strikePrice="$490"
        description="Premium Italian wool tailoring with a structured silhouette and sharp lapel line for elevated day-to-evening wear."
        addLabel="Claim Deal - Add to Cart"
      />

      <ProductQuickView
        id="quick-view-deal8"
        productId="sale-gradient-tinted-retro-square-sunglasses"
        closeHref="#live-deals"
        image={"https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80"}
        alt="Gradient Retro Square Sunglasses Deal"
        category="40% OFF FLASH DEAL"
        title="Gradient Tinted Retro Square Sunglasses"
        price="$90"
        strikePrice="$150"
        description="Limited-time savings on a retro acetate frame with gradient lenses and polished detailing for a timeless statement."
        addLabel="Claim Deal - Add to Cart"
      />

      {/* Pure CSS Login & Sign Up Modal */}
      <AuthModal />
    </>
  );
}
