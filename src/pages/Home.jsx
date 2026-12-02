import usePageHead from '../lib/usePageHead.js';
import usePageEffects from '../hooks/usePageEffects.js';
import TopBar from '../components/TopBar.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import AuthModal from '../components/AuthModal.jsx';
import PageLink from '../components/PageLink.jsx';
import ProductCard from '../components/ProductCard.jsx';
import styleCss from '../styles/style.css?url';
import veloraAppCss from '../styles/velora-app.css?url';

// Same Google Fonts request the original home.html made.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap';

export default function Home() {
  const ready = usePageHead({
    title: 'Velora | Modern Fashion & Luxury Apparel',
    stylesheets: [FONTS, styleCss, veloraAppCss],
  });
  usePageEffects(ready);

  if (!ready) return null;

  return (
    <>
      {/* Top Announcement Bar */}
      <TopBar />

      {/* Header & Navigation */}
      <Header active="home" aboutHref="#testimonials" />

      {/* Hero Banner Section */}
      <section className="hero-section">
        <div className="container hero-wrapper">
          <div className="hero-content">
            <p className="hero-subtitle">New Season, New You</p>
            <h1 className="hero-title">
              Redefine
              <br />
              Your Style
            </h1>
            <p className="hero-description">Discover the latest trends curated just for you with timeless elegance and modern craftsmanship.</p>
            <div className="hero-buttons">
              <PageLink href="/men" className="btn btn-primary">Shop Men</PageLink>
              <PageLink href="/women" className="btn btn-secondary">Shop Women</PageLink>
            </div>
          </div>
          <div className="hero-image-container">
            <img
              src={"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80"}
              alt="Velora Fashion Model"
              className="hero-image"
            />
          </div>
        </div>
      </section>

      {/* Category Grid Section */}
      <section className="categories-section" id="categories">
        <div className="container">
          <div className="category-grid">
            <PageLink href="/men" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src="https://www.bringitonline.in/uploads/2/2/4/5/22456530/devika-outdoor-image-for-main-website-7_orig.jpg"
                  alt="Men's Fashion"
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Men</h3>
                <span className="category-action">Explore Now →</span>
              </div>
            </PageLink>
            <PageLink href="/women" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src="https://studio1emporio.com/wp-content/uploads/2022/10/female-models-for-ecommerce-shoot-in-new-delhi.webp"
                  alt="Women's Fashion"
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Women</h3>
                <span className="category-action">Explore Now →</span>
              </div>
            </PageLink>
            <PageLink href="/accessories#footwear" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src={"https://images.unsplash.com/photo-1676379827610-c380c52db0c6?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
                  alt="Footwear"
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Footwear</h3>
                <span className="category-action">Explore Now →</span>
              </div>
            </PageLink>
            <PageLink href="/accessories" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src={"https://images.pexels.com/photos/22432991/pexels-photo-22432991/free-photo-of-bags-on-white-background.jpeg?cs=tinysrgb&dpr=1&w=500"}
                  alt="Accessories"
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Accessories</h3>
                <span className="category-action">Explore Now →</span>
              </div>
            </PageLink>
          </div>
        </div>
      </section>

      {/* New Arrivals Grid */}
      <section className="products-section" id="new-arrivals">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">New Arrivals</h2>
            <a href="#" className="view-all-link">View All →</a>
          </div>
          <div className="product-grid">
            {/* Product 1 */}
            <ProductCard
              id="men-black-cotton-polo-t-shirt"
              badge="New"
              image="https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/16761982/2023/7/11/ca0e5ab2-b940-4c2a-8f12-d760c297cf1f1689057607794-max-Men-Black-Polo-Collar-T-shirt-1621689057607472-1.jpg"
              alt="Black Polo T-Shirt"
              name="Black Polo T-Shirt"
              price="$49"
              stars="★★★★★"
              reviews="(128)"
              addLabel="Add to Bag"
            />
            {/* Product 2 */}
            <ProductCard
              id="women-ruched-front-top"
              image="https://dynamic.zacdn.com/a46wQNfirWe3LBLu7hcMuBgC_t8=/filters:quality(70):format(webp)/https://static-ph.zacdn.com/p/asos-design-2604-5191143-1.jpg"
              alt="Ruched Front Top"
              name="Ruched Front Top"
              price="$65"
              stars="★★★★★"
              reviews="(96)"
              addLabel="Add to Bag"
            />
            {/* Product 3 */}
            <ProductCard
              id="men-linen-summer-shirt"
              image="https://d1pdzcnm6xgxlz.cloudfront.net/tops/8905875146254-9.jpg"
              alt="Linen Shirt"
              name="Linen Summer Shirt"
              price="$75"
              stars="★★★★★"
              reviews="(110)"
              addLabel="Add to Bag"
            />
            {/* Product 4 */}
            <ProductCard
              id="women-floral-midi-dress"
              image={"https://www.only.in/cdn/shop/files/901450401_g0.jpg?v=1745914513&width=2048"}
              alt="Floral Midi Dress"
              name="Floral Midi Dress"
              price="$89"
              stars="★★★★★"
              reviews="(85)"
              addLabel="Add to Bag"
            />
          </div>
        </div>
      </section>

      {/* Limited Time Promotional Banner */}
      <section className="promo-banner" id="promo">
        <div className="container">
          <div className="promo-box">
            <div className="promo-image">
              <img
                src={"https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=80"}
                alt="Summer Collection Promo"
              />
            </div>
            <div className="promo-text">
              <p className="promo-tag">Limited Time Offer</p>
              <h2 className="promo-heading">Summer Collection 2026</h2>
              <p className="promo-discount">
                {'UP TO '}
                <span>50% OFF</span>
              </p>
              <a href="#" className="btn btn-accent">Explore Collection</a>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Grid */}
      <section className="products-section" id="best-sellers">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Best Sellers</h2>
            <a href="#" className="view-all-link">View All →</a>
          </div>
          <div className="product-grid">
            {/* Best Seller 1 */}
            <ProductCard
              id="men-leather-bomber-jacket"
              image="https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/F16801s.jpg?im=Resize,width=750"
              alt="Bomber Jacket"
              name="Leather Bomber Jacket"
              price="$149"
              stars="★★★★★"
              reviews="(156)"
              addLabel="Add to Bag"
            />
            {/* Best Seller 2 */}
            <ProductCard
              id="fw-u-classic-white-sneakers"
              image="https://m.media-amazon.com/images/I/61q1X-zRMsL._AC_UY1000_.jpg"
              alt="White Sneakers"
              name="Classic White Sneakers"
              price="$95"
              stars="★★★★★"
              reviews="(203)"
              addLabel="Add to Bag"
            />
            {/* Best Seller 3 */}
            <ProductCard
              id="men-blue-denim-jacket"
              image="https://www.permanentstyle.com/wp-content/uploads/2025/04/denim-jacket-style-500x688.jpg"
              alt="Blue Denim Jacket"
              name="Blue Denim Jacket"
              price="$110"
              stars="★★★★★"
              reviews="(178)"
              addLabel="Add to Bag"
            />
            {/* Best Seller 4 */}
            <ProductCard
              id="acc-w-leather-handbag"
              image="https://img.tatacliq.com/images/i21//437Wx649H/MP000000024809708_437Wx649H_202412241818121.jpeg"
              alt="Black Handbag"
              name="Leather Handbag"
              price="$135"
              stars="★★★★★"
              reviews="(95)"
              addLabel="Add to Bag"
            />
          </div>
        </div>
      </section>

      {/* Feature Perks Section */}
      <section className="perks-section">
        <div className="container">
          <div className="perks-grid">
            <div className="perk-item">
              <div className="perk-icon">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <rect x="1" y="3" width="15" height="13"></rect>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                  <circle cx="5.5" cy="18.5" r="2.5"></circle>
                  <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
              </div>
              <div>
                <h4 className="perk-title">Free Shipping</h4>
                <p className="perk-desc">On all orders above $99</p>
              </div>
            </div>
            <div className="perk-item">
              <div className="perk-icon">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <div>
                <h4 className="perk-title">Secure Payments</h4>
                <p className="perk-desc">100% encrypted checkout</p>
              </div>
            </div>
            <div className="perk-item">
              <div className="perk-icon">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <polyline points="23 4 23 10 17 10"></polyline>
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
                </svg>
              </div>
              <div>
                <h4 className="perk-title">Easy Returns</h4>
                <p className="perk-desc">30 days return policy</p>
              </div>
            </div>
            <div className="perk-item">
              <div className="perk-icon">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div>
                <h4 className="perk-title">24x7 Support</h4>
                <p className="perk-desc">We're here to help you</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section" id="testimonials">
        <div className="container">
          <div
            className="section-header"
            style={{ justifyContent: 'center', textAlign: 'center', marginBottom: '3rem' }}
          >
            <h2 className="section-title">What Our Customers Say</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-quote">
                "The quality of the linen shirt and blazer is amazing. The fit is just perfect and arrived in 2 days. Highly recommended!"
              </p>
              <div className="testimonial-user">
                <img
                  src={"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"}
                  alt="Sophia Sharma"
                  className="user-avatar"
                />
                <div>
                  <div className="user-name">Sophia Sharma</div>
                  <div className="user-location">New York</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-quote">
                "Fast delivery and great customer service. Velora has become my go-to online store for modern street fashion."
              </p>
              <div className="testimonial-user">
                <img
                  src={"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"}
                  alt="Arjun Mehta"
                  className="user-avatar"
                />
                <div>
                  <div className="user-name">Arjun Mehta</div>
                  <div className="user-location">London</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-quote">
                "Trendy collection and affordable prices. Loved the new arrivals! The leather handbag is so durable and elegant."
              </p>
              <div className="testimonial-user">
                <img
                  src={"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80"}
                  alt="Elena Rostova"
                  className="user-avatar"
                />
                <div>
                  <div className="user-name">Elena Rostova</div>
                  <div className="user-location">Milan</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup Bar */}
      <section className="newsletter-section">
        <div className="container newsletter-box">
          <div className="newsletter-info">
            <svg
              className="newsletter-icon-large"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            <div>
              <h3 className="newsletter-title">Stay Updated with Fashion Trends</h3>
              <p className="newsletter-sub">Join our newsletter and get 10% off on your first order.</p>
            </div>
          </div>
          <div className="newsletter-form">
            <input type="email" className="newsletter-input" placeholder="Enter your email address" />
            <button type="button" className="btn btn-accent">Subscribe</button>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <Footer />

      {/* Pure CSS Login & Sign Up Modal */}
      <AuthModal />
    </>
  );
}
