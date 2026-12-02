import usePageHead from '../lib/usePageHead.js';
import usePageEffects from '../hooks/usePageEffects.js';
import TopBar from '../components/TopBar.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import AuthModal from '../components/AuthModal.jsx';
import ProductCard from '../components/ProductCard.jsx';
import menCss from '../styles/men_style.css?url';
import veloraAppCss from '../styles/velora-app.css?url';

// Same Google Fonts request the original men.html made.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap';

export default function Men() {
  const ready = usePageHead({
    title: "Men's Collection | Velora Fashion & Luxury Apparel",
    description:
      "Explore Velora's Men's Collection featuring luxury jackets, shirts, jeans, t-shirts, and suits. Crafted with timeless elegance.",
    stylesheets: [FONTS, menCss, veloraAppCss],
  });
  usePageEffects(ready);

  if (!ready) return null;

  return (
    <>
      {/* Top Announcement Bar */}
      <TopBar />

      {/* Header & Navigation */}
      <Header active="men" aboutHref="#footer" menuButtonFirst />

      <section className="men-hero-section">
        <div className="container hero-wrapper">
          <div className="hero-content">
            <p className="hero-subtitle">The Gentleman's Wardrobe</p>
            <h1 className="hero-title">
              Men's Collection
              <br />
              2026
            </h1>
            <p className="hero-description">
              Discover refined menswear crafted with premium Italian textiles, immaculate tailoring, and modern versatility.
            </p>
            <div className="hero-buttons">
              <a href="#categories" className="btn btn-primary">Explore Categories</a>
              <a href="#men-products" className="btn btn-secondary">View All Styles</a>
            </div>
          </div>
          <div className="hero-image-container">
            <img
              src="https://www.bringitonline.in/uploads/2/2/4/5/22456530/devika-outdoor-image-for-main-website-7_orig.jpg"
              alt="Velora Men's Model"
              className="hero-image"
            />
          </div>
        </div>
      </section>

      <section className="subcategories-filter-section">
        <div className="container">
          <div className="filter-pills-wrapper">
            <a href="#men-products" className="filter-pill active">All Men</a>
            <a href="#jackets" className="filter-pill">Jackets & Coats</a>
            <a href="#shirts" className="filter-pill">Shirts & Polos</a>
            <a href="#jeans" className="filter-pill">Jeans & Denim</a>
            <a href="#tshirts" className="filter-pill">T-Shirts & Tees</a>
            <a href="#hoodies" className="filter-pill">Hoodies and Joggers</a>
            <a href="#suits" className="filter-pill">Suits & Blazers</a>
          </div>
        </div>
      </section>

      <section className="men-categories-section" id="categories">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Shop by Category</h2>
              <span className="section-subtitle">Sleek silhouettes and signature lines</span>
            </div>
          </div>
          <div className="category-grid">
            {/* Category 1: Jackets */}
            <a href="#jackets" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src="https://devotedstore.com/cdn/shop/files/goliathblack_0c1f19b3-7514-48a8-abdf-a24f8f3316ce.png?v=1764016445"
                  alt={"Men's Jackets & Outerwear"}
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Jackets & Coats</h3>
                <span className="category-action">→</span>
              </div>
            </a>
            {/* Category 2: Shirts */}
            <a href="#shirts" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src="https://assets.myntassets.com/w_412,q_50,,dpr_3,fl_progressive,f_webp/assets/images/31472271/2025/2/21/7cbe9410-a9b3-460c-adeb-f17b4546eedc1740148775321-Campus-Sutra-Men-Comfort-Opaque-Checked-Casual-Shirt-8181740-1.jpg"
                  alt={"Men's Shirts & Polos"}
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Shirts & Polos</h3>
                <span className="category-action">→</span>
              </div>
            </a>
            {/* Category 3: Jeans */}
            <a href="#jeans" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src="https://image.hm.com/assets/hm/d6/12/d612602b5b44ec1896813f841e4ab8ea23550ce0.jpg?imwidth=2160"
                  alt={"Men's Jeans & Denim"}
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Jeans & Denim</h3>
                <span className="category-action">→</span>
              </div>
            </a>
            {/* Category 4: T-Shirts */}
            <a href="#tshirts" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src="https://m.media-amazon.com/images/I/81c4gJwJX-L._AC_UY1100_.jpg"
                  alt="Men's T-Shirts"
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">T-Shirts & Tees</h3>
                <span className="category-action">→</span>
              </div>
            </a>
            {/* Category 5: Hoodies & Sweatshirts */}
            <a href="#hoodies" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src="https://cdn.shopify.com/s/files/1/1982/7331/files/Artboard_24_23690488-21df-47c9-9e10-65265587a404.webp?v=1760353176"
                  alt={"Men's Hoodies & Sweatshirts"}
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Hoodies & Sweatshirts</h3>
                <span className="category-action">→</span>
              </div>
            </a>
            {/* Category 6: Suits */}
            <a href="#suits" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src="https://www.williamyoung1876.com/images/mens-tailoring/bespoke-smart-dress-suit-tailor.jpg"
                  alt={"Men's Suits & Tailoring"}
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Suits & Tailoring</h3>
                <span className="category-action">→</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="products-section" id="men-products">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Men's Featured Collection</h2>
              <p className="section-desc">Hand-picked designs across outerwear, tailored shirts, premium denim, and suits</p>
            </div>
            <div className="product-count-tag">8 Items</div>
          </div>
          <div className="product-grid">
            {/* Product 1: Blazer */}
            <ProductCard
              id="men-tailored-beige-blazer"
              anchorId="suits"
              badge="New"
              image="https://i.etsystatic.com/30819167/r/il/511733/4111155381/il_1080xN.4111155381_kgqo.jpg"
              alt="Tailored Beige Blazer"
              category={"Blazers & Suits"}
              name="Tailored Beige Blazer"
              price="$145"
              stars="★★★★★"
              reviews="(64)"
              addLabel="Add to Bag"
            />
            {/* Product 2: Polo */}
            <ProductCard
              id="men-black-cotton-polo-t-shirt"
              anchorId="tshirts"
              badge="Popular"
              image="https://assets.ajio.com/medias/sys_master/root/20241018/Mtzn/6712123b260f9c41e883dd46/-473Wx593H-469705034-black-MODEL.jpg"
              alt="Black Cotton Polo T-Shirt"
              category={"Polos & Tees"}
              name="Black Cotton Polo T-Shirt"
              price="$49"
              stars="★★★★★"
              reviews="(128)"
              addLabel="Add to Bag"
            />
            {/* Product 3: Leather Bomber Jacket */}
            <ProductCard
              id="men-leather-bomber-jacket"
              anchorId="jackets"
              badge="Best Seller"
              image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB7hKk7g-GvOprheTksCZt16o_1Wsc8cbxy2FJ8FgpidzyjWBRYEjT-tvz&s=10"}
              alt="Leather Bomber Jacket"
              category={"Jackets & Coats"}
              name="Leather Bomber Jacket"
              price="$149"
              stars="★★★★★"
              reviews="(156)"
              addLabel="Add to Bag"
            />
            {/* Product 4: Linen Shirt */}
            <ProductCard
              id="men-linen-summer-shirt"
              anchorId="shirts"
              badge="Trending"
              image={"https://cottonfolk.in/cdn/shop/files/Men_s_collarless_summer_shirt_in_aqua.jpg?v=1748415278&width=2048"}
              alt="Linen Summer Shirt"
              category="Shirts"
              name="Linen Summer Shirt"
              price="$75"
              stars="★★★★★"
              reviews="(110)"
              addLabel="Add to Bag"
            />
            {/* Product 5: Blue Denim Jacket */}
            <ProductCard
              id="men-blue-denim-jacket"
              image="https://www.urbanofashion.com/cdn/shop/files/jakt-denimvint-dblue_ea174286-d9fa-4e9f-9835-8f1a49b5ac28.jpg?v=1758282519"
              alt="Blue Denim Jacket"
              category={"Denim & Jackets"}
              name="Blue Denim Jacket"
              price="$110"
              stars="★★★★★"
              reviews="(178)"
              addLabel="Add to Bag"
            />
            {/* Product 6: Jeans */}
            <ProductCard
              id="men-slim-dark-denim-jeans"
              anchorId="jeans"
              badge="Must Have"
              image={"https://www.jackjones.in/cdn/shop/files/139434301_g0.jpg?v=1779079314&width=2048"}
              alt="Slim Dark Denim Jeans"
              category={"Jeans & Denim"}
              name="Slim Dark Denim Jeans"
              price="$89"
              stars="★★★★★"
              reviews="(92)"
              addLabel="Add to Bag"
            />
            {/* Product 7: Heavyweight Oversized Hoodie */}
            <ProductCard
              id="men-heavyweight-oversized-fleece-hoodie"
              anchorId="hoodies"
              badge="New Arrival"
              image={"https://www.dripmylook.in/cdn/shop/files/bg2.jpg?v=1731053355&width=3840"}
              alt="Heavyweight Oversized Fleece Hoodie"
              category={"Hoodies & Sweatshirts"}
              name="Heavyweight Oversized Fleece Hoodie"
              price="$95"
              stars="★★★★★"
              reviews="(98)"
              addLabel="Add to Bag"
            />
            {/* Product 8: Wool Suit Jacket */}
            <ProductCard
              id="men-italian-wool-suit-jacket"
              image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr1My-vXNER1RraoRTzpgLyDL4_pqx66vg7itnbNp8QMsIwK6KL7GTDnNW&s=10"}
              alt="Italian Wool Suit Jacket"
              category={"Suits & Tailoring"}
              name="Italian Wool Suit Jacket"
              price="$210"
              stars="★★★★★"
              reviews="(45)"
              addLabel="Add to Bag"
            />
          </div>
        </div>
      </section>

      <section className="promo-banner" id="promo">
        <div className="container">
          <div className="promo-box">
            <div className="promo-image">
              <img
                src="https://www.bringitonline.in/uploads/2/2/4/5/22456530/devika-outdoor-image-for-main-website-7_orig.jpg"
                alt="Men's Tailoring Offer"
              />
            </div>
            <div className="promo-text">
              <p className="promo-tag">Gentlemen's Edition</p>
              <h2 className="promo-heading">Tailoring & Blazers Offer</h2>
              <p className="promo-discount">
                {'TAKE '}
                <span>20% OFF</span>
                {' SUITS & JACKETS'}
              </p>
              <a href="#suits" className="btn btn-accent">Shop Tailored Suits</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <Footer
        id="footer"
        about="Your destination for modern men's fashion and luxury apparel. Crafted for effortless elegance."
        shopTitle="Shop Men"
        shopLinks={[
          { href: '#jackets', label: 'Jackets & Coats' },
          { href: '#shirts', label: 'Shirts & Oxfords' },
          { href: '#jeans', label: 'Jeans & Denim' },
          { href: '#tshirts', label: 'T-Shirts & Polos' },
          { href: '/accessories', label: "Men's Accessories" },
          { href: '/accessories#footwear', label: 'Footwear & Shoes' },
        ]}
        email="men@velorafashion.com"
      />

      {/* Pure CSS Login & Sign Up Modal */}
      <AuthModal />
    </>
  );
}
