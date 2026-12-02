import usePageHead from '../lib/usePageHead.js';
import usePageEffects from '../hooks/usePageEffects.js';
import TopBar from '../components/TopBar.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import AuthModal from '../components/AuthModal.jsx';
import ProductCard from '../components/ProductCard.jsx';
import womenCss from '../styles/women_style.css?url';
import veloraAppCss from '../styles/velora-app.css?url';

// Same Google Fonts request the original women.html made.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap';

export default function Women() {
  const ready = usePageHead({
    title: "Women's Collection | Velora Fashion & Luxury Apparel",
    description:
      "Explore Velora's Women's Collection featuring luxury dresses, blouses, denim, outerwear, skirts, and designer handbags. Elegant fashion crafted with timeless sophistication.",
    stylesheets: [FONTS, womenCss, veloraAppCss],
  });
  usePageEffects(ready);

  if (!ready) return null;

  return (
    <>
      {/* Top Announcement Bar */}
      <TopBar />

      {/* Header & Navigation */}
      <Header active="women" aboutHref="#footer" />

      <section className="women-hero">
        <div className="container hero-wrapper">
          <div className="hero-content">
            <p className="hero-tag">ELEGANT SILHOUETTES & MODERN CHIC</p>
            <h2 className="hero-title">The Women's Collection</h2>
            <p className="hero-description">
              Discover refined womenswear crafted with fluid silks, tailored coats, feminine cuts, and timeless luxury statement pieces.
            </p>
            <div className="hero-buttons">
              <a href="#categories" className="btn btn-primary">Explore Categories</a>
              <a href="#women-products" className="btn btn-secondary">View All Styles</a>
            </div>
          </div>
          <div className="hero-image-container">
            <img
              src="https://thumbs.dreamstime.com/b/portrait-two-sexy-pretty-beautiful-women-fashion-style-clothes-sisters-long-curly-hair-perfect-make-up-people-lifestyle-113021487.jpg"
              alt="Velora Women's Fashion Model"
              className="hero-image"
            />
          </div>
        </div>
      </section>

      <section className="subcategories-filter-section">
        <div className="container">
          <div className="filter-pills-wrapper">
            <a href="#women-products" className="filter-pill active">All Women</a>
            <a href="#dresses" className="filter-pill">Dresses & Gowns</a>
            <a href="#tops" className="filter-pill">Tops & Blouses</a>
            <a href="#jeans" className="filter-pill">Denim & Jeans</a>
            <a href="#skirts" className="filter-pill">Skirts & Pants</a>
            <a href="#jackets" className="filter-pill">Outerwear & Coats</a>
            <a href="#bags" className="filter-pill">Handbags</a>
          </div>
        </div>
      </section>

      <section className="women-categories-section" id="categories">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Shop by Category</h2>
              <span className="section-subtitle">Feminine grace, timeless tailoring, and effortless elegance</span>
            </div>
          </div>
          <div className="category-grid">
            {/* Category 1: Dresses & Gowns */}
            <a href="#dresses" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src="https://assets.ajio.com/medias/sys_master/root1/20251208/jxKr/6936bd7c720fb821d373b035/-473Wx593H-702594035-blue-MODEL.jpg"
                  alt={"Women's Dresses & Evening Gowns"}
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Dresses & Gowns</h3>
                <span className="category-action">→</span>
              </div>
            </a>
            {/* Category 2: Tops & Blouses */}
            <a href="#tops" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src="https://m.media-amazon.com/images/I/71zUaQ-VUWL._AC_UY1100_.jpg"
                  alt={"Women's Tops & Silk Blouses"}
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Tops & Blouses</h3>
                <span className="category-action">→</span>
              </div>
            </a>
            {/* Category 3: Denim & Jeans */}
            <a href="#jeans" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src="https://m.media-amazon.com/images/I/61cF5XbHFdL._AC_UY1100_.jpg"
                  alt={"Women's Premium Denim & Jeans"}
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Denim & Jeans</h3>
                <span className="category-action">→</span>
              </div>
            </a>
            {/* Category 4: Skirts & Pants */}
            <a href="#skirts" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src="https://m.media-amazon.com/images/I/612eLiGbu1L._AC_UY1100_.jpg"
                  alt={"Women's Skirts & Trousers"}
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Skirts & Pants</h3>
                <span className="category-action">→</span>
              </div>
            </a>
            {/* Category 5: Outerwear & Coats */}
            <a href="#jackets" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe0_MMsBEv3VMngf4w69cBH4cnkl5PqOO_KCLAzIGgBfg3039igGvIVh2c&s=10"}
                  alt={"Women's Outerwear & Trench Coats"}
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Outerwear & Coats</h3>
                <span className="category-action">→</span>
              </div>
            </a>
            {/* Category 6: Handbags & Accessories */}
            <a href="#bags" className="category-card">
              <div className="category-img-wrapper">
                <img
                  src="https://5.imimg.com/data5/ANDROID/Default/2023/5/312045706/UG/GJ/XP/190408770/product-jpeg-500x500.jpg"
                  alt={"Women's Handbags & Accessories"}
                />
              </div>
              <div className="category-info">
                <h3 className="category-title">Handbags</h3>
                <span className="category-action">→</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="products-section" id="women-products">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Women's Featured Collection</h2>
              <p className="section-desc">Hand-picked designs across evening silk dresses, tailored coats, high-rise denim, and designer handbags</p>
            </div>
            <div className="product-count-tag">8 Items</div>
          </div>
          <div className="product-grid">
            {/* Product 1: Silk Dress */}
            <ProductCard
              id="women-silk-satin-evening-dress"
              anchorId="dresses"
              badge="New"
              image={"https://www.forevernew.co.in/cdn/shop/files/30048501_s.jpg?v=1782061191&width=3840"}
              alt="Silk Satin Evening Midi Dress"
              category={"Dresses & Gowns"}
              name="Silk Satin Evening Dress"
              price="$165"
              stars="★★★★★"
              reviews="(142)"
              addLabel="Add to Bag"
            />
            {/* Product 2: Satin Wrap Blouse */}
            <ProductCard
              id="women-ivory-satin-wrap-blouse"
              anchorId="tops"
              badge="Popular"
              image={"https://www.stfrock.com.au/cdn/shop/files/251009_StFrock_Maddie_AM_T1770D-WHT_1033.jpg?v=1764034310&width=700"}
              alt="Ivory Satin Wrap Blouse"
              category={"Tops & Blouses"}
              name="Ivory Satin Wrap Blouse"
              price="$68"
              stars="★★★★★"
              reviews="(115)"
              addLabel="Add to Bag"
            />
            {/* Product 3: Wool Trench Coat */}
            <ProductCard
              id="women-camel-wool-trench-coat"
              anchorId="jackets"
              badge="Best Seller"
              image="https://i.etsystatic.com/62415535/r/il/e1304d/7543635429/il_570xN.7543635429_fq1x.jpg"
              alt="Camel Wool Blend Trench Coat"
              category={"Outerwear & Coats"}
              name="Camel Wool Trench Coat"
              price="$195"
              stars="★★★★★"
              reviews="(188)"
              addLabel="Add to Bag"
            />
            {/* Product 4: High-Waisted Flare Jeans */}
            <ProductCard
              id="women-high-rise-straight-flare-jeans"
              anchorId="jeans"
              badge="Trending"
              image="https://static.cilory.com/866869-large_default/high-waist-flared-denim-jeans.jpg.webp"
              alt="High-Rise Straight Flare Jeans"
              category={"Denim & Jeans"}
              name="High-Rise Straight Flare Jeans"
              price="$92"
              stars="★★★★★"
              reviews="(134)"
              addLabel="Add to Bag"
            />
            {/* Product 5: Pleated Midi Skirt */}
            <ProductCard
              id="women-metallic-pleated-midi-skirt"
              anchorId="skirts"
              image="https://m.media-amazon.com/images/I/71K+wo1Sm7L.jpg"
              alt="Metallic Pleated Midi Skirt"
              category={"Skirts & Pants"}
              name="Metallic Pleated Midi Skirt"
              price="$78"
              stars="★★★★★"
              reviews="(89)"
              addLabel="Add to Bag"
            />
            {/* Product 6: Leather Handbag */}
            <ProductCard
              id="women-designer-leather-crossbody-bag"
              anchorId="bags"
              badge="Must Have"
              image="https://rukmini1.flixcart.com/image/1500/1500/xif0q/sling-bag/o/q/e/women-s-faux-leather-crossbody-sling-bag-flap-style-shoulder-bag-resized-original-imahg84fjnhq7ryq.jpeg?q=70"
              alt="Designer Leather Crossbody Bag"
              category="Handbags"
              name="Designer Leather Crossbody Bag"
              price="$140"
              stars="★★★★★"
              reviews="(210)"
              addLabel="Add to Bag"
            />
            {/* Product 7: Cashmere Knit Sweater */}
            <ProductCard
              id="women-oversized-cashmere-knit-sweater"
              image="https://image.made-in-china.com/202f0j00gpoqTvKnANcR/Wholesale-Manufacturer-Trendy-Design-Turtleneck-Cable-Knit-Oversize-Solid-Color-Cashmere-Women-Sweater-for-Winter.webp"
              alt="Oversized Soft Cashmere Sweater"
              category="Knitwear"
              name="Oversized Cashmere Knit Sweater"
              price="$125"
              stars="★★★★★"
              reviews="(76)"
              addLabel="Add to Bag"
            />
            {/* Product 8: Tailored Blazer */}
            <ProductCard
              id="women-tailored-double-breasted-blazer"
              image={"https://showoffff.in/cdn/shop/files/CHN-GD-004_Teal_2_9a1e23fc-91ff-4b22-9442-e5e0dd660642.jpg?v=1778332456&width=1080"}
              alt="Tailored Double-Breasted Linen Blazer"
              category={"Blazers & Suits"}
              name="Tailored Double-Breasted Blazer"
              price="$155"
              stars="★★★★★"
              reviews="(94)"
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
                src={"https://images.unsplash.com/photo-1617922001439-4a2e6562f328?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdvbWVuJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D"}
                alt="Women's High Fashion Offer"
              />
            </div>
            <div className="promo-text">
              <p className="promo-tag">Womenswear Special</p>
              <h2 className="promo-heading">Dresses & Outerwear Sale</h2>
              <p className="promo-discount">
                {'TAKE '}
                <span>20% OFF</span>
                {' DRESSES & COATS'}
              </p>
              <a href="#dresses" className="btn btn-accent">Shop Evening Dresses</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <Footer
        id="footer"
        about="Your destination for modern women's fashion and luxury apparel. Crafted for effortless elegance and timeless style."
        shopTitle="Shop Women"
        shopLinks={[
          { href: '#dresses', label: 'Dresses & Gowns' },
          { href: '#tops', label: 'Tops & Silk Blouses' },
          { href: '#jeans', label: 'Denim & Jeans' },
          { href: '#jackets', label: 'Outerwear & Coats' },
          { href: '/accessories', label: 'Accessories Collection' },
        ]}
        showYouTube={false}
        blogLabel="Fashion Journal"
        email="women@velorafashion.com"
      />

      {/* Pure CSS Login & Sign Up Modal */}
      <AuthModal />
    </>
  );
}
