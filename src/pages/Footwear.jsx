import usePageHead from '../lib/usePageHead.js';
import usePageEffects from '../hooks/usePageEffects.js';
import TopBar from '../components/TopBar.jsx';
import Header from '../components/Header.jsx';
import FootwearFooter from '../components/FootwearFooter.jsx';
import AuthModal from '../components/AuthModal.jsx';
import CatalogCard from '../components/CatalogCard.jsx';
import ProductQuickView from '../components/ProductQuickView.jsx';
import footwearCss from '../styles/footwear_style.css?url';
import veloraAppCss from '../styles/velora-app.css?url';

// Same Google Fonts request the original footwear.html made.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap';

export default function Footwear() {
  const ready = usePageHead({
    title: "Luxury Footwear Collection | Velora Fashion",
    description:
      "Discover Velora's Luxury Footwear Collection for Women & Men: handcrafted Italian heels, leather pumps, dress oxfords, suede loafers, chelsea boots, and minimalist sneakers.",
    stylesheets: [FONTS, footwearCss, veloraAppCss],
  });
  usePageEffects(ready);

  if (!ready) return null;

  return (
    <>
      <input type="radio" id="gender-women" name="gender-toggle" className="gender-radio" defaultChecked />

      <input type="radio" id="gender-men" name="gender-toggle" className="gender-radio" />

      {/* Top Announcement Bar */}
      <TopBar />

      {/* Header & Navigation */}
      <Header active="footwear" aboutHref="#footer" searchLabel="Search Catalog" />

      <div className="gender-switcher-wrapper">
        <div className="container gender-switcher-container">
          {/* Gender Tabs using Pure CSS Radio Labels */}
          <div className="gender-tabs">
            <label htmlFor="gender-women" className="gender-tab-label">
              <span>♀ Women's Footwear</span>
            </label>
            <label htmlFor="gender-men" className="gender-tab-label">
              <span>♂ Men's Footwear</span>
            </label>
          </div>
        </div>
      </div>

      <div className="women-collection-wrapper" id="women">
        {/* Women's Hero Banner */}
        <section className="acc-hero women-hero">
          <div className="container acc-hero-grid">
            <div className="acc-hero-content">
              <p className="acc-hero-subtitle">
                <span>✦</span>
                Women's Luxury Collection
              </p>
              <h1 className="acc-hero-title">
                Stature, Elegance &
                <br />
                Unmatched Polish
              </h1>
              <p className="acc-hero-desc">
                Step into unparalleled sophistication with Velora's Women's Footwear collection. Explore 100% Italian calfskin heels, crystal evening pumps, minimalist luxury sneakers, hand-stitched suede boots, and artisanal summer slides.
              </p>
            </div>
            <div className="acc-hero-media">
              <img
                src={"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80"}
                alt="Women's Luxury Footwear Showcase"
                className="acc-hero-banner-img"
              />
            </div>
          </div>
        </section>
        {/* Featured Visual Category Cards for Women */}
        <section className="category-highlight-section">
          <div className="container">
            <div className="section-header">
              <p className="section-subtitle">Curated Women's Categories</p>
              <h2 className="section-title">Explore Footwear Styles</h2>
            </div>
            <div className="category-highlight-grid">
              <a href="#w-heels" className="cat-card">
                <img
                  src={"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80"}
                  alt={"High Heels & Pumps"}
                  className="cat-card-img"
                />
                <div className="cat-card-overlay"></div>
                <div className="cat-card-content">
                  <h3 className="cat-card-title">Heels & Stilettos</h3>
                  <span className="cat-card-count">24 Designs</span>
                </div>
              </a>
              <a href="#w-sneakers" className="cat-card">
                <img
                  src="https://www.refinery29.com/images/11898711.jpg"
                  alt="Minimalist Sneakers"
                  className="cat-card-img"
                />
                <div className="cat-card-overlay"></div>
                <div className="cat-card-content">
                  <h3 className="cat-card-title">Luxury Sneakers</h3>
                  <span className="cat-card-count">18 Designs</span>
                </div>
              </a>
              <a href="#w-boots" className="cat-card">
                <img
                  src="https://assets.myntassets.com/w_200,q_50,,dpr_3,fl_progressive,f_webp/assets/images/2025/APRIL/7/GZFHMsNp_68d43638f5234003aff86a25ac43acb2.jpg"
                  alt={"Boots & Ankle Booties"}
                  className="cat-card-img"
                />
                <div className="cat-card-overlay"></div>
                <div className="cat-card-content">
                  <h3 className="cat-card-title">Boots & Ankle Booties</h3>
                  <span className="cat-card-count">16 Designs</span>
                </div>
              </a>
              <a href="#w-sandals" className="cat-card">
                <img
                  src="https://image.mochishoes.com/product/41-273/660/41-273LA15.jpg"
                  alt={"Sandals & Mules"}
                  className="cat-card-img"
                />
                <div className="cat-card-overlay"></div>
                <div className="cat-card-content">
                  <h3 className="cat-card-title">Sandals & Mules</h3>
                  <span className="cat-card-count">20 Designs</span>
                </div>
              </a>
            </div>
          </div>
        </section>
        {/* Product Catalog Section for Women */}
        <section className="product-catalog-section" id="products-women">
          <div className="container">
            <div className="catalog-toolbar">
              <div className="catalog-title-group">
                <h2 className="catalog-title">Women's Footwear Catalog</h2>
                <span className="catalog-item-count">(12 Featured Products)</span>
              </div>
              <div className="filter-pills-row">
                <span className="filter-pill active">All Styles</span>
                <span className="filter-pill">Stilettos & Heels</span>
                <span className="filter-pill">Sneakers</span>
                <span className="filter-pill">Boots</span>
                <span className="filter-pill">Loafers & Flats</span>
              </div>
            </div>
            <div className="product-grid">
              {/* Product 1 */}
              <CatalogCard
                id="fw-w-velora-105mm-italian-leather-stiletto-pumps"
                anchorId="w-heels"
                flatBadge={{ label: 'ITALIAN LEATHER', accent: true }}
                image="https://assets.myntassets.com/assets/images/2025/NOVEMBER/25/Rz214ZAX_f04f060dd5564e4f996c6be53151cb20.jpg"
                alt="Velora 105mm Italian Leather Stiletto Pumps"
                category={"Heels & Stilettos"}
                title="Velora 105mm Italian Leather Stiletto Pumps"
                stars="★★★★★"
                reviews="(48 reviews)"
                price="$320"
                swatches={[
                  { color: '#d1b89d', title: 'Nude Leather', active: true },
                  { color: '#1a1a1a', title: 'Onyx Black' },
                  { color: '#800020', title: 'Burgundy' },
                ]}
                quickView="#quick-view-w1"
              />
              {/* Product 2 */}
              <CatalogCard
                id="fw-w-crystal-embellished-evening-strappy-heels"
                flatBadge={{ label: 'BESTSELLER' }}
                image="https://mediahub.warehousefashion.com/m5059283341534_black_xl.jpeg"
                alt="Crystal Embellished Evening Strappy Heels"
                category="Evening Footwear"
                title="Crystal Embellished Evening Strappy Heels"
                stars="★★★★★"
                reviews="(62 reviews)"
                price="$380"
                swatches={[
                  { color: '#e0e0e0', title: 'Silver Crystal', active: true },
                  { color: '#b5a48b', title: 'Champagne Gold' },
                ]}
                quickView="#quick-view-w2"
              />
              {/* Product 3 */}
              <CatalogCard
                id="fw-w-minimalist-calfskin-leather-white-sneakers"
                anchorId="w-sneakers"
                flatBadge={{ label: 'NEW', accent: true }}
                image="https://img.kwcdn.com/product/fancy/8f94efbd-d590-43f0-aac5-836e965ea703.jpg?imageView2/2/w/500/q/60/format/webp"
                alt="Minimalist Calfskin Leather White Sneakers"
                category="Luxury Sneakers"
                title="Minimalist Calfskin Leather White Sneakers"
                stars="★★★★★"
                reviews="(35 reviews)"
                price="$240"
                swatches={[
                  { color: '#ffffff', title: 'Pure White', active: true },
                  { color: '#f4e1d2', title: 'Rose Nude' },
                ]}
                quickView="#quick-view-w3"
              />
              {/* Product 4 */}
              <CatalogCard
                id="fw-w-pointed-toe-patent-leather-mules"
                anchorId="w-sandals"
                flatBadge={{ label: 'HANDCRAFTED' }}
                image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAKwlOkXEIHHSnjvyiddlfHzmTadj84XzTCqdcOCjgloTf-LStUlIaLGw&s=10"}
                alt="Pointed-Toe Patent Leather Mules"
                category={"Sandals & Mules"}
                title="Pointed-Toe Patent Leather Mules"
                stars="★★★★★"
                reviews="(29 reviews)"
                price="$260"
                swatches={[
                  { color: '#1a1a1a', title: 'Glossy Black', active: true },
                  { color: '#f7f0e6', title: 'Cream Ivory' },
                ]}
                quickView="#quick-view-w4"
              />
              {/* Product 5 */}
              <CatalogCard
                id="fw-w-suede-ankle-boots-with-sculpted-heel"
                anchorId="w-boots"
                image={"https://www.thealternate.in/cdn/shop/files/alternate-1_4.jpg?v=1768912359&width=1920"}
                alt="Suede Ankle Boots with Sculpted Heel"
                category={"Boots & Booties"}
                title="Suede Ankle Boots with Sculpted Heel"
                stars="★★★★★"
                reviews="(51 reviews)"
                price="$340"
                swatches={[
                  { color: '#a8947d', title: 'Taupe Suede', active: true },
                  { color: '#1a1a1a', title: 'Black Suede' },
                ]}
                quickView="#quick-view-w5"
              />
              {/* Product 6 */}
              <CatalogCard
                id="fw-w-chunky-platform-lug-sole-loafers"
                flatBadge={{ label: 'TRENDING', accent: true }}
                image="https://m.media-amazon.com/images/I/71ETviRzEAL._SL1500_.jpg"
                alt="Chunky Platform Lug-Sole Loafers"
                category={"Loafers & Flats"}
                title="Chunky Platform Lug-Sole Loafers"
                stars="★★★★★"
                reviews="(43 reviews)"
                price="$290"
                swatches={[
                  { color: '#1a1a1a', title: 'Jet Black', active: true },
                  { color: '#4a2c2a', title: 'Deep Oxblood' },
                ]}
                quickView="#quick-view-w6"
              />
              {/* Product 7 */}
              <CatalogCard
                id="fw-w-velvet-ankle-strap-block-heels"
                image="https://images-static.nykaa.com/media/catalog/product/5/0/50564c4ICNNIWn74Black_4.jpg?tr=w-500"
                alt="Velvet Ankle-Strap Block Heels"
                category={"Heels & Stilettos"}
                title="Velvet Ankle-Strap Block Heels"
                stars="★★★★★"
                reviews="(39 reviews)"
                price="$310"
                swatches={[
                  { color: '#004938', title: 'Emerald Velvet', active: true },
                  { color: '#0b1f3a', title: 'Midnight Navy' },
                ]}
                quickView="#quick-view-w7"
              />
              {/* Product 8 */}
              <CatalogCard
                id="fw-w-metallic-strappy-gladiator-sandals"
                flatBadge={{ label: 'SUMMER LUXE', accent: true }}
                image="https://assets.ajio.com/medias/sys_master/root/20250618/heVq/6852edfc7a6cd4182fbe4cd9/-1117Wx1400H-701669629-gold-MODEL.jpg"
                alt="Metallic Strappy Gladiator Sandals"
                category={"Sandals & Mules"}
                title="Metallic Strappy Gladiator Sandals"
                stars="★★★★★"
                reviews="(27 reviews)"
                price="$210"
                swatches={[
                  { color: '#b5a48b', title: 'Warm Gold', active: true },
                  { color: '#8c6239', title: 'Antique Bronze' },
                ]}
                quickView="#quick-view-w8"
              />
              {/* Product 9 */}
              <CatalogCard
                id="fw-w-italian-leather-knee-high-riding-boots"
                flatBadge={{ label: 'ITALIAN LEATHER', accent: true }}
                image={"https://heelsindia.com/cdn/shop/files/IMG-8428.png?v=1768970953&width=300"}
                alt="Italian Leather Knee-High Riding Boots"
                category={"Boots & Booties"}
                title="Italian Leather Knee-High Riding Boots"
                stars="★★★★★"
                reviews="(56 reviews)"
                price="$450"
                swatches={[
                  { color: '#633618', title: 'Cognac Brown', active: true },
                  { color: '#1a1a1a', title: 'Onyx Black' },
                ]}
                quickView="#quick-view-w9"
              />
              {/* Product 10 */}
              <CatalogCard
                id="fw-w-woven-leather-summer-flat-slides"
                image="https://i.pinimg.com/736x/b9/f6/79/b9f6793b0f41d0cee02f48398c2d1864.jpg"
                alt="Woven Leather Summer Flat Slides"
                category={"Sandals & Mules"}
                title="Woven Leather Summer Flat Slides"
                stars="★★★★★"
                reviews="(31 reviews)"
                price="$180"
                swatches={[
                  { color: '#8c6239', title: 'Warm Tan', active: true },
                  { color: '#f7f6f2', title: 'Off White' },
                ]}
                quickView="#quick-view-w10"
              />
              {/* Product 11 */}
              <CatalogCard
                id="fw-w-pointed-ballerina-flats-with-bow-detail"
                image="https://assets.sheinindia.in/medias/shein_sys_master/root1/20260507/KIfo/69fc1732fcb5bb61d2a907c8/-473Wx593H-443341071-black-MODEL.jpg"
                alt="Pointed Ballerina Flats with Bow Detail"
                category={"Loafers & Flats"}
                title="Pointed Ballerina Flats with Bow Detail"
                stars="★★★★★"
                reviews="(44 reviews)"
                price="$195"
                swatches={[
                  { color: '#e8c5c8', title: 'Blush Pink', active: true },
                  { color: '#1a1a1a', title: 'Black Leather' },
                ]}
                quickView="#quick-view-w11"
              />
              {/* Product 12 */}
              <CatalogCard
                id="fw-w-retro-platform-heeled-sandals"
                image="https://assets.ajio.com/medias/sys_master/root/20241021/cwJW/6715ac0a260f9c41e88b55ce/-1117Wx1400H-700610512-peach-MODEL2.jpg"
                alt="Retro Platform Heeled Sandals"
                category={"Heels & Stilettos"}
                title="Retro Platform Heeled Sandals"
                stars="★★★★★"
                reviews="(33 reviews)"
                price="$275"
                swatches={[
                  { color: '#c49a6c', title: 'Camel Leather', active: true },
                  { color: '#ffffff', title: 'Pure Ivory' },
                ]}
                quickView="#quick-view-w12"
              />
            </div>
          </div>
        </section>
      </div>

      <div className="men-collection-wrapper" id="men">
        {/* Men's Hero Banner */}
        <section className="acc-hero men-hero">
          <div className="container acc-hero-grid">
            <div className="acc-hero-content">
              <p className="acc-hero-subtitle">
                <span>✦</span>
                Men's Luxury Footwear
              </p>
              <h1 className="acc-hero-title">
                Crafted Precision &
                <br />
                Refined Stride
              </h1>
              <p className="acc-hero-desc">
                Elevate your footwear wardrobe with Velora's Men's Footwear collection. Discover hand-burnished Italian Oxfords, cap-toe double monk straps, supple suede loafers, calfskin Chelsea boots, and clean minimalist luxury sneakers.
              </p>
            </div>
            <div className="acc-hero-media">
              <img
                src={"https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80"}
                alt="Men's Luxury Footwear Showcase"
                className="acc-hero-banner-img"
              />
            </div>
          </div>
        </section>
        {/* Featured Visual Category Cards for Men */}
        <section className="category-highlight-section">
          <div className="container">
            <div className="section-header">
              <p className="section-subtitle">Curated Men's Categories</p>
              <h2 className="section-title">Explore Men's Styles</h2>
            </div>
            <div className="category-highlight-grid">
              <a href="#m-oxfords" className="cat-card">
                <img
                  src="https://sparrods.com/cdn/shop/collections/Men_s_oxford_wholecut_shoes_in_black_with_dress_trouser.jpg?v=1732360717"
                  alt={"Oxfords & Formal Shoes"}
                  className="cat-card-img"
                />
                <div className="cat-card-overlay"></div>
                <div className="cat-card-content">
                  <h3 className="cat-card-title">Oxfords & Dress Shoes</h3>
                  <span className="cat-card-count">22 Designs</span>
                </div>
              </a>
              <a href="#m-sneakers" className="cat-card">
                <img
                  src="https://m.media-amazon.com/images/I/61wGUfftdAL._AC_UY1000_.jpg"
                  alt="Premium Sneakers"
                  className="cat-card-img"
                />
                <div className="cat-card-overlay"></div>
                <div className="cat-card-content">
                  <h3 className="cat-card-title">Premium Sneakers</h3>
                  <span className="cat-card-count">20 Designs</span>
                </div>
              </a>
              <a href="#m-loafers" className="cat-card">
                <img
                  src="https://www.shoetree.io/cdn/shop/files/2124-4_BROWN_1_32685395-6cd2-48f5-8be2-1da8a7bda79b.jpg?v=1736431812"
                  alt={"Italian Loafers & Drivers"}
                  className="cat-card-img"
                />
                <div className="cat-card-overlay"></div>
                <div className="cat-card-content">
                  <h3 className="cat-card-title">Loafers & Drivers</h3>
                  <span className="cat-card-count">19 Designs</span>
                </div>
              </a>
              <a href="#m-boots" className="cat-card">
                <img
                  src="https://5.imimg.com/data5/SELLER/Default/2026/3/590630870/UJ/AJ/FJ/191798954/modern-croc-pattern-chelsea-boots-premium-mens-footwear.jpg"
                  alt={"Chelsea & Combat Boots"}
                  className="cat-card-img"
                />
                <div className="cat-card-overlay"></div>
                <div className="cat-card-content">
                  <h3 className="cat-card-title">Chelsea & Combat Boots</h3>
                  <span className="cat-card-count">15 Designs</span>
                </div>
              </a>
            </div>
          </div>
        </section>
        {/* Product Catalog Section for Men */}
        <section className="product-catalog-section" id="products-men">
          <div className="container">
            <div className="catalog-toolbar">
              <div className="catalog-title-group">
                <h2 className="catalog-title">Men's Footwear Catalog</h2>
                <span className="catalog-item-count">(12 Featured Products)</span>
              </div>
              <div className="filter-pills-row">
                <span className="filter-pill active">All Styles</span>
                <span className="filter-pill">Formal & Oxfords</span>
                <span className="filter-pill">Sneakers</span>
                <span className="filter-pill">Loafers</span>
                <span className="filter-pill">Boots</span>
              </div>
            </div>
            <div className="product-grid">
              {/* Men Product 1 */}
              <CatalogCard
                id="fw-m-hand-burnished-italian-leather-oxfords"
                anchorId="m-oxfords"
                flatBadge={{ label: 'ITALIAN LEATHER', accent: true }}
                image={"https://carrucci.com/cdn/shop/files/Hand-Burnished-Wholecut-Calf-Oxford-Carrucci-100085823.jpg?v=1759533252&width=1333"}
                alt="Hand-Burnished Italian Leather Oxfords"
                category={"Oxfords & Dress Shoes"}
                title="Hand-Burnished Italian Leather Oxfords"
                stars="★★★★★"
                reviews="(54 reviews)"
                price="$360"
                swatches={[
                  { color: '#3b2314', title: 'Espresso Brown', active: true },
                  { color: '#1a1a1a', title: 'Onyx Black' },
                ]}
                quickView="#quick-view-m1"
              />
              {/* Men Product 2 */}
              <CatalogCard
                id="fw-m-cap-toe-double-monk-strap-dress-shoes"
                flatBadge={{ label: 'HANDCRAFTED' }}
                image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_1peRZy5v9GK5bZa1LR3WmZxDTTsI8Bm0NLz_aNTihoIa9eASm0JGIi42&s=10"}
                alt="Cap-Toe Double Monk Strap Dress Shoes"
                category={"Oxfords & Dress Shoes"}
                title="Cap-Toe Double Monk Strap Dress Shoes"
                stars="★★★★★"
                reviews="(41 reviews)"
                price="$340"
                swatches={[
                  { color: '#633618', title: 'Walnut Tan', active: true },
                  { color: '#1a1a1a', title: 'Black Leather' },
                ]}
                quickView="#quick-view-m2"
              />
              {/* Men Product 3 */}
              <CatalogCard
                id="fw-m-minimalist-nappa-leather-low-top-sneakers"
                anchorId="m-sneakers"
                flatBadge={{ label: 'BESTSELLER' }}
                image="https://craftandglory.in/cdn/shop/files/0000s_0011_DSC06084.ARW_360x.jpg?v=1749542378"
                alt="Minimalist Nappa Leather Low-Top Sneakers"
                category="Premium Sneakers"
                title="Minimalist Nappa Leather Low-Top Sneakers"
                stars="★★★★★"
                reviews="(78 reviews)"
                price="$250"
                swatches={[
                  { color: '#ffffff', title: 'Pure White', active: true },
                  { color: '#e5e0d8', title: 'Off-White' },
                  { color: '#1a1a1a', title: 'Matte Black' },
                ]}
                quickView="#quick-view-m3"
              />
              {/* Men Product 4 */}
              <CatalogCard
                id="fw-m-classic-suede-penny-loafers"
                anchorId="m-loafers"
                flatBadge={{ label: 'NEW', accent: true }}
                image="https://cdn.shopify.com/s/files/1/1065/4584/files/worn_55701032-bcab-4f05-80c6-49da283f3508.jpg?v=1727425916"
                alt="Classic Suede Penny Loafers"
                category={"Loafers & Drivers"}
                title="Classic Suede Penny Loafers"
                stars="★★★★★"
                reviews="(32 reviews)"
                price="$280"
                swatches={[
                  { color: '#8c5737', title: 'Chestnut Suede', active: true },
                  { color: '#162438', title: 'Navy Suede' },
                ]}
                quickView="#quick-view-m4"
              />
              {/* Men Product 5 */}
              <CatalogCard
                id="fw-m-handcrafted-calfskin-chelsea-boots"
                anchorId="m-boots"
                flatBadge={{ label: 'ITALIAN LEATHER', accent: true }}
                image={"https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=600&q=80"}
                alt="Handcrafted Calfskin Chelsea Boots"
                category={"Chelsea & Combat Boots"}
                title="Handcrafted Calfskin Chelsea Boots"
                stars="★★★★★"
                reviews="(65 reviews)"
                price="$390"
                swatches={[
                  { color: '#2b2b2b', title: 'Charcoal Black', active: true },
                  { color: '#6d4c3d', title: 'Tan Calfskin' },
                ]}
                quickView="#quick-view-m5"
              />
              {/* Men Product 6 */}
              <CatalogCard
                id="fw-m-bit-driver-loafers-with-gold-hardware"
                image="https://inc5shop.com/cdn/shop/files/KENNETH_TRIM_BROWN_1_fb3b180c-7998-4f16-904e-f0b1353f2d8e.jpg?v=1757654573"
                alt="Bit Driver Loafers with Gold Hardware"
                category={"Loafers & Drivers"}
                title="Bit Driver Loafers with Gold Hardware"
                stars="★★★★★"
                reviews="(37 reviews)"
                price="$295"
                swatches={[
                  { color: '#3b2314', title: 'Dark Espresso', active: true },
                  { color: '#1a1a1a', title: 'Onyx Black' },
                ]}
                quickView="#quick-view-m6"
              />
              {/* Men Product 7 */}
              <CatalogCard
                id="fw-m-rugged-leather-lace-up-combat-boots"
                image={"https://lederwarren.com/cdn/shop/files/MensBoot_1_081fce0b-ebb1-4afe-9417-a90146108118.jpg?v=1751612878&width=1946"}
                alt="Rugged Leather Lace-Up Combat Boots"
                category={"Chelsea & Combat Boots"}
                title="Rugged Leather Lace-Up Combat Boots"
                stars="★★★★★"
                reviews="(49 reviews)"
                price="$350"
                swatches={[
                  { color: '#1a1a1a', title: 'Matte Black', active: true },
                  { color: '#7a5033', title: 'Vintage Tan' },
                ]}
                quickView="#quick-view-m7"
              />
              {/* Men Product 8 */}
              <CatalogCard
                id="fw-m-suede-venetian-slip-on-loafers"
                image="https://www.bigboonstore.com/cdn/shop/files/bigboonstore-moccasin-shoes-big-boon-men-s-venetian-slip-on-loafer-shoes-1218708825_1024x1024.jpg?v=1773735124"
                alt="Suede Venetian Slip-On Loafers"
                category={"Loafers & Drivers"}
                title="Suede Venetian Slip-On Loafers"
                stars="★★★★★"
                reviews="(28 reviews)"
                price="$260"
                swatches={[
                  { color: '#c9b097', title: 'Sand Suede', active: true },
                  { color: '#4a5568', title: 'Slate Blue' },
                ]}
                quickView="#quick-view-m8"
              />
              {/* Men Product 9 */}
              <CatalogCard
                id="fw-m-retro-high-top-italian-leather-sneakers"
                flatBadge={{ label: 'TRENDING', accent: true }}
                image={"https://eegoitaly.in/cdn/shop/files/NR-7-GREY_1.jpg?v=1753435117&width=533"}
                alt="Retro High-Top Italian Leather Sneakers"
                category="Premium Sneakers"
                title="Retro High-Top Italian Leather Sneakers"
                stars="★★★★★"
                reviews="(42 reviews)"
                price="$270"
                swatches={[
                  { color: '#1a2a3a', title: 'Navy/White', active: true },
                  { color: '#1a1a1a', title: 'All Black' },
                ]}
                quickView="#quick-view-m9"
              />
              {/* Men Product 10 */}
              <CatalogCard
                id="fw-m-woven-calfskin-summer-slides"
                image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI7qAocBtNwYuIhRCLevVkQtlwAemeQ6RNW42bcGivndrhjNDEXzRitHE&s=10"}
                alt="Woven Calfskin Summer Slides"
                category={"Casual & Slides"}
                title="Woven Calfskin Summer Slides"
                stars="★★★★★"
                reviews="(25 reviews)"
                price="$190"
                swatches={[
                  { color: '#3b2314', title: 'Dark Espresso', active: true },
                  { color: '#8c5737', title: 'Tan Leather' },
                ]}
                quickView="#quick-view-m10"
              />
              {/* Men Product 11 */}
              <CatalogCard
                id="fw-m-cap-toe-brogue-leather-shoes"
                image={"https://costosoitaliano.com/cdn/shop/files/generation-ce610a0c-fcd1-42e2-a6a2-d1f1fb0e7b8a.png?v=1752318688&width=1946"}
                alt="Cap-Toe Brogue Leather Shoes"
                category={"Oxfords & Dress Shoes"}
                title="Cap-Toe Brogue Leather Shoes"
                stars="★★★★★"
                reviews="(50 reviews)"
                price="$330"
                swatches={[
                  { color: '#4a1525', title: 'Deep Oxblood', active: true },
                  { color: '#1a1a1a', title: 'Onyx Black' },
                ]}
                quickView="#quick-view-m11"
              />
              {/* Men Product 12 */}
              <CatalogCard
                id="fw-m-casual-canvas-and-suede-espadrilles"
                image="https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/24749618/2023/11/20/e3e169e1-3da7-452f-877a-6e028e56db2a1700464542753-Styli-Men-Textured-Canvas-Comfort-Insole-Basics-Espadrilles--7.jpg"
                alt={"Casual Canvas & Suede Espadrilles"}
                category={"Casual & Slides"}
                title={"Casual Canvas & Suede Espadrilles"}
                stars="★★★★★"
                reviews="(36 reviews)"
                price="$175"
                swatches={[
                  { color: '#d1b89d', title: 'Natural Linen', active: true },
                  { color: '#1a2a3a', title: 'Navy Suede' },
                ]}
                quickView="#quick-view-m12"
              />
            </div>
          </div>
        </section>
      </div>

      <section className="craftsmanship-section">
        <div className="container">
          <div className="craftsmanship-grid">
            <div className="craft-item">
              <div className="craft-item-icon">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3 className="craft-item-title">Italian Artisanship</h3>
              <p className="craft-item-desc">Hand-crafted by master cobblers in Florence using 100% full-grain calfskin.</p>
            </div>
            <div className="craft-item">
              <div className="craft-item-icon">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
                </svg>
              </div>
              <h3 className="craft-item-title">Ergonomic Cushioning</h3>
              <p className="craft-item-desc">Dual-density memory foam footbeds for effortless all-day stride comfort.</p>
            </div>
            <div className="craft-item">
              <div className="craft-item-icon">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="1" y="3" width="15" height="13"></rect>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                  <circle cx="5.5" cy="18.5" r="2.5"></circle>
                  <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
              </div>
              <h3 className="craft-item-title">Free Express Shipping</h3>
              <p className="craft-item-desc">Complimentary global express delivery on all footwear orders over $99.</p>
            </div>
            <div className="craft-item">
              <div className="craft-item-icon">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <polyline points="23 4 23 10 17 10"></polyline>
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
                </svg>
              </div>
              <h3 className="craft-item-title">30-Day Risk-Free Returns</h3>
              <p className="craft-item-desc">Hassle-free exchanges and complete refunds within 30 days of delivery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <FootwearFooter />

      <ProductQuickView
        id="quick-view-w1"
        productId="fw-w-velora-105mm-italian-leather-stiletto-pumps"
        closeHref="#products-women"
        image="https://assets.myntassets.com/assets/images/2025/NOVEMBER/25/Rz214ZAX_f04f060dd5564e4f996c6be53151cb20.jpg"
        alt="Velora 105mm Italian Leather Stiletto Pumps"
        category={"Heels & Stilettos"}
        title="Velora 105mm Italian Leather Stiletto Pumps"
        price="$320"
        description="Italian calfskin pumps with a sculpted 105mm heel, polished pointed toe, and soft padded footbed for evening elegance."
        sizeLabel="Select EU Size:"
        sizes={['36', '37', '38', '39', '40']}
        defaultSize="37"
        addLabel="Add to Cart - $320"
      />

      <ProductQuickView
        id="quick-view-w2"
        productId="fw-w-crystal-embellished-evening-strappy-heels"
        closeHref="#products-women"
        image="https://mediahub.warehousefashion.com/m5059283341534_black_xl.jpeg"
        alt="Crystal Embellished Evening Strappy Heels"
        category="Evening Footwear"
        title="Crystal Embellished Evening Strappy Heels"
        price="$380"
        description="Minimalist heeled sandals embellished with crystal detailing and a secure ankle strap for polished evening impact."
        sizeLabel="Select EU Size:"
        sizes={['36', '37', '38', '39', '40']}
        defaultSize="38"
        addLabel="Add to Cart - $380"
      />

      <ProductQuickView
        id="quick-view-w3"
        productId="fw-w-minimalist-calfskin-leather-white-sneakers"
        closeHref="#products-women"
        image="https://img.kwcdn.com/product/fancy/8f94efbd-d590-43f0-aac5-836e965ea703.jpg?imageView2/2/w/500/q/60/format/webp"
        alt="Minimalist Calfskin Leather White Sneakers"
        category="Luxury Sneakers"
        title="Minimalist Calfskin Leather White Sneakers"
        price="$240"
        description="A sleek everyday sneaker in buttery calfskin with contrast stitching and a refined, zero-noise sole."
        sizeLabel="Select EU Size:"
        sizes={['35', '36', '37', '38', '39']}
        defaultSize="37"
        addLabel="Add to Cart - $240"
      />

      <ProductQuickView
        id="quick-view-w4"
        productId="fw-w-pointed-toe-patent-leather-mules"
        closeHref="#products-women"
        image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAKwlOkXEIHHSnjvyiddlfHzmTadj84XzTCqdcOCjgloTf-LStUlIaLGw&s=10"}
        alt="Pointed-Toe Patent Leather Mules"
        category={"Sandals & Mules"}
        title="Pointed-Toe Patent Leather Mules"
        price="$260"
        description="Glossy patent leather mules with a pointed silhouette and sculpted sole designed for a sharp city finish."
        sizeLabel="Select EU Size:"
        sizes={['36', '37', '38', '39', '40']}
        defaultSize="38"
        addLabel="Add to Cart - $260"
      />

      <ProductQuickView
        id="quick-view-w5"
        productId="fw-w-suede-ankle-boots-with-sculpted-heel"
        closeHref="#products-women"
        image={"https://www.thealternate.in/cdn/shop/files/alternate-1_4.jpg?v=1768912359&width=1920"}
        alt="Suede Ankle Boots with Sculpted Heel"
        category={"Boots & Booties"}
        title="Suede Ankle Boots with Sculpted Heel"
        price="$340"
        description="Soft textured suede ankle boots with a sculpted block heel and cushioned insole for relaxed sophistication."
        sizeLabel="Select EU Size:"
        sizes={['35', '36', '37', '38', '39']}
        defaultSize="37"
        addLabel="Add to Cart - $340"
      />

      <ProductQuickView
        id="quick-view-w6"
        productId="fw-w-chunky-platform-lug-sole-loafers"
        closeHref="#products-women"
        image="https://m.media-amazon.com/images/I/71ETviRzEAL._SL1500_.jpg"
        alt="Chunky Platform Lug-Sole Loafers"
        category={"Loafers & Flats"}
        title="Chunky Platform Lug-Sole Loafers"
        price="$290"
        description="Chunky loafers with a statement platform and textured sole, balancing comfort, attitude, and versatile styling."
        sizeLabel="Select EU Size:"
        sizes={['35', '36', '37', '38', '39']}
        defaultSize="37"
        addLabel="Add to Cart - $290"
      />

      <ProductQuickView
        id="quick-view-w7"
        productId="fw-w-velvet-ankle-strap-block-heels"
        closeHref="#products-women"
        image="https://images-static.nykaa.com/media/catalog/product/5/0/50564c4ICNNIWn74Black_4.jpg?tr=w-500"
        alt="Velvet Ankle-Strap Block Heels"
        category={"Heels & Stilettos"}
        title="Velvet Ankle-Strap Block Heels"
        price="$310"
        description="Velvet block heels with a graceful ankle strap and a stable base that brings luxury and comfort together."
        sizeLabel="Select EU Size:"
        sizes={['36', '37', '38', '39', '40']}
        defaultSize="38"
        addLabel="Add to Cart - $310"
      />

      <ProductQuickView
        id="quick-view-w8"
        productId="fw-w-metallic-strappy-gladiator-sandals"
        closeHref="#products-women"
        image="https://assets.ajio.com/medias/sys_master/root/20250618/heVq/6852edfc7a6cd4182fbe4cd9/-1117Wx1400H-701669629-gold-MODEL.jpg"
        alt="Metallic Strappy Gladiator Sandals"
        category={"Sandals & Mules"}
        title="Metallic Strappy Gladiator Sandals"
        price="$210"
        description="Architectural metallic straps create a striking gladiator silhouette with an elevated yet wearable fit."
        sizeLabel="Select EU Size:"
        sizes={['35', '36', '37', '38', '39']}
        defaultSize="37"
        addLabel="Add to Cart - $210"
      />

      <ProductQuickView
        id="quick-view-w9"
        productId="fw-w-italian-leather-knee-high-riding-boots"
        closeHref="#products-women"
        image={"https://heelsindia.com/cdn/shop/files/IMG-8428.png?v=1768970953&width=300"}
        alt="Italian Leather Knee-High Riding Boots"
        category={"Boots & Booties"}
        title="Italian Leather Knee-High Riding Boots"
        price="$450"
        description="A sleek riding boot silhouette with buttery leather, knee-length coverage, and polished finishes for day-to-night ease."
        sizeLabel="Select EU Size:"
        sizes={['35', '36', '37', '38', '39']}
        defaultSize="37"
        addLabel="Add to Cart - $450"
      />

      <ProductQuickView
        id="quick-view-w10"
        productId="fw-w-woven-leather-summer-flat-slides"
        closeHref="#products-women"
        image="https://i.pinimg.com/736x/b9/f6/79/b9f6793b0f41d0cee02f48398c2d1864.jpg"
        alt="Woven Leather Summer Flat Slides"
        category={"Sandals & Mules"}
        title="Woven Leather Summer Flat Slides"
        price="$180"
        description="Handwoven leather flat slides with a breathable finish and polished silhouette for effortless warm-weather styling."
        sizeLabel="Select EU Size:"
        sizes={['35', '36', '37', '38', '39']}
        defaultSize="37"
        addLabel="Add to Cart - $180"
      />

      <ProductQuickView
        id="quick-view-w11"
        productId="fw-w-pointed-ballerina-flats-with-bow-detail"
        closeHref="#products-women"
        image="https://assets.sheinindia.in/medias/shein_sys_master/root1/20260507/KIfo/69fc1732fcb5bb61d2a907c8/-473Wx593H-443341071-black-MODEL.jpg"
        alt="Pointed Ballerina Flats with Bow Detail"
        category={"Loafers & Flats"}
        title="Pointed Ballerina Flats with Bow Detail"
        price="$195"
        description="Pointed ballet flats featuring a feminine bow accent, soft leather lining, and a structured everyday shape."
        sizeLabel="Select EU Size:"
        sizes={['35', '36', '37', '38', '39']}
        defaultSize="37"
        addLabel="Add to Cart - $195"
      />

      <ProductQuickView
        id="quick-view-w12"
        productId="fw-w-retro-platform-heeled-sandals"
        closeHref="#products-women"
        image="https://assets.ajio.com/medias/sys_master/root/20241021/cwJW/6715ac0a260f9c41e88b55ce/-1117Wx1400H-700610512-peach-MODEL2.jpg"
        alt="Retro Platform Heeled Sandals"
        category={"Heels & Stilettos"}
        title="Retro Platform Heeled Sandals"
        price="$275"
        description="A throwback platform sandal with a soft leather finish and sculptural heel designed for statement dressing."
        sizeLabel="Select EU Size:"
        sizes={['35', '36', '37', '38', '39']}
        defaultSize="37"
        addLabel="Add to Cart - $275"
      />

      <ProductQuickView
        id="quick-view-m1"
        productId="fw-m-hand-burnished-italian-leather-oxfords"
        closeHref="#products-men"
        image={"https://carrucci.com/cdn/shop/files/Hand-Burnished-Wholecut-Calf-Oxford-Carrucci-100085823.jpg?v=1759533252&width=1333"}
        alt="Hand-Burnished Italian Leather Oxfords"
        category={"Oxfords & Dress Shoes"}
        title="Hand-Burnished Italian Leather Oxfords"
        price="$360"
        description="Precision-crafted wholecut oxfords finished with a rich hand-burnished patina and cushioned leather lining."
        sizeLabel="Select EU Size:"
        sizes={['41', '42', '43', '44', '45']}
        defaultSize="42"
        addLabel="Add to Cart - $360"
      />

      <ProductQuickView
        id="quick-view-m2"
        productId="fw-m-cap-toe-double-monk-strap-dress-shoes"
        closeHref="#products-men"
        image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_1peRZy5v9GK5bZa1LR3WmZxDTTsI8Bm0NLz_aNTihoIa9eASm0JGIi42&s=10"}
        alt="Cap-Toe Double Monk Strap Dress Shoes"
        category={"Oxfords & Dress Shoes"}
        title="Cap-Toe Double Monk Strap Dress Shoes"
        price="$340"
        description="Double monk-strap elegance in premium leather, featuring a structured cap toe and polished detailing."
        sizeLabel="Select EU Size:"
        sizes={['41', '42', '43', '44', '45']}
        defaultSize="43"
        addLabel="Add to Cart - $340"
      />

      <ProductQuickView
        id="quick-view-m3"
        productId="fw-m-minimalist-nappa-leather-low-top-sneakers"
        closeHref="#products-men"
        image="https://craftandglory.in/cdn/shop/files/0000s_0011_DSC06084.ARW_360x.jpg?v=1749542378"
        alt="Minimalist Nappa Leather Low-Top Sneakers"
        category="Premium Sneakers"
        title="Minimalist Nappa Leather Low-Top Sneakers"
        price="$250"
        description="Minimal nappa leather sneakers with a padded footbed and sleek modern sole for daily refinement."
        sizeLabel="Select EU Size:"
        sizes={['41', '42', '43', '44', '45']}
        defaultSize="42"
        addLabel="Add to Cart - $250"
      />

      <ProductQuickView
        id="quick-view-m4"
        productId="fw-m-classic-suede-penny-loafers"
        closeHref="#products-men"
        image="https://cdn.shopify.com/s/files/1/1065/4584/files/worn_55701032-bcab-4f05-80c6-49da283f3508.jpg?v=1727425916"
        alt="Classic Suede Penny Loafers"
        category={"Loafers & Drivers"}
        title="Classic Suede Penny Loafers"
        price="$280"
        description="Soft suede loafers with a classic penny silhouette and elegant shape for effortless dressy casual looks."
        sizeLabel="Select EU Size:"
        sizes={['41', '42', '43', '44', '45']}
        defaultSize="43"
        addLabel="Add to Cart - $280"
      />

      <ProductQuickView
        id="quick-view-m5"
        productId="fw-m-handcrafted-calfskin-chelsea-boots"
        closeHref="#products-men"
        image={"https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=600&q=80"}
        alt="Handcrafted Calfskin Chelsea Boots"
        category={"Chelsea & Combat Boots"}
        title="Handcrafted Calfskin Chelsea Boots"
        price="$390"
        description="Refined calfskin Chelsea boots with sleek lines, elastic side panels, and polished leather detailing."
        sizeLabel="Select EU Size:"
        sizes={['41', '42', '43', '44', '45']}
        defaultSize="42"
        addLabel="Add to Cart - $390"
      />

      <ProductQuickView
        id="quick-view-m6"
        productId="fw-m-bit-driver-loafers-with-gold-hardware"
        closeHref="#products-men"
        image="https://inc5shop.com/cdn/shop/files/KENNETH_TRIM_BROWN_1_fb3b180c-7998-4f16-904e-f0b1353f2d8e.jpg?v=1757654573"
        alt="Bit Driver Loafers with Gold Hardware"
        category={"Loafers & Drivers"}
        title="Bit Driver Loafers with Gold Hardware"
        price="$295"
        description="A classic bit loafer with gleaming gold hardware, soft leather upper, and a refined, modern proportion."
        sizeLabel="Select EU Size:"
        sizes={['41', '42', '43', '44', '45']}
        defaultSize="42"
        addLabel="Add to Cart - $295"
      />

      <ProductQuickView
        id="quick-view-m7"
        productId="fw-m-rugged-leather-lace-up-combat-boots"
        closeHref="#products-men"
        image={"https://lederwarren.com/cdn/shop/files/MensBoot_1_081fce0b-ebb1-4afe-9417-a90146108118.jpg?v=1751612878&width=1946"}
        alt="Rugged Leather Lace-Up Combat Boots"
        category={"Chelsea & Combat Boots"}
        title="Rugged Leather Lace-Up Combat Boots"
        price="$350"
        description="Tough, polished combat boots built with rugged leather and a supportive structure for everyday wear."
        sizeLabel="Select EU Size:"
        sizes={['41', '42', '43', '44', '45']}
        defaultSize="42"
        addLabel="Add to Cart - $350"
      />

      <ProductQuickView
        id="quick-view-m8"
        productId="fw-m-suede-venetian-slip-on-loafers"
        closeHref="#products-men"
        image="https://www.bigboonstore.com/cdn/shop/files/bigboonstore-moccasin-shoes-big-boon-men-s-venetian-slip-on-loafer-shoes-1218708825_1024x1024.jpg?v=1773735124"
        alt="Suede Venetian Slip-On Loafers"
        category={"Loafers & Drivers"}
        title="Suede Venetian Slip-On Loafers"
        price="$260"
        description="Slip-on suede loafers with a refined, hand-stitched finish and elegant taper for reliable smart-casual wear."
        sizeLabel="Select EU Size:"
        sizes={['41', '42', '43', '44', '45']}
        defaultSize="43"
        addLabel="Add to Cart - $260"
      />

      <ProductQuickView
        id="quick-view-m9"
        productId="fw-m-retro-high-top-italian-leather-sneakers"
        closeHref="#products-men"
        image={"https://eegoitaly.in/cdn/shop/files/NR-7-GREY_1.jpg?v=1753435117&width=533"}
        alt="Retro High-Top Italian Leather Sneakers"
        category="Premium Sneakers"
        title="Retro High-Top Italian Leather Sneakers"
        price="$270"
        description="High-top leather sneakers with a retro profile, supple Italian leather, and everyday comfort cushioning."
        sizeLabel="Select EU Size:"
        sizes={['41', '42', '43', '44', '45']}
        defaultSize="42"
        addLabel="Add to Cart - $270"
      />

      <ProductQuickView
        id="quick-view-m10"
        productId="fw-m-woven-calfskin-summer-slides"
        closeHref="#products-men"
        image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI7qAocBtNwYuIhRCLevVkQtlwAemeQ6RNW42bcGivndrhjNDEXzRitHE&s=10"}
        alt="Woven Calfskin Summer Slides"
        category={"Casual & Slides"}
        title="Woven Calfskin Summer Slides"
        price="$190"
        description="Relaxed woven slides in soft calfskin with a supportive footbed and easy summer movement."
        sizeLabel="Select EU Size:"
        sizes={['41', '42', '43', '44', '45']}
        defaultSize="42"
        addLabel="Add to Cart - $190"
      />

      <ProductQuickView
        id="quick-view-m11"
        productId="fw-m-cap-toe-brogue-leather-shoes"
        closeHref="#products-men"
        image={"https://costosoitaliano.com/cdn/shop/files/generation-ce610a0c-fcd1-42e2-a6a2-d1f1fb0e7b8a.png?v=1752318688&width=1946"}
        alt="Cap-Toe Brogue Leather Shoes"
        category={"Oxfords & Dress Shoes"}
        title="Cap-Toe Brogue Leather Shoes"
        price="$330"
        description="Decorative brogue detailing and rich leather construction bring elevated character to a modern dress shoe."
        sizeLabel="Select EU Size:"
        sizes={['41', '42', '43', '44', '45']}
        defaultSize="42"
        addLabel="Add to Cart - $330"
      />

      <ProductQuickView
        id="quick-view-m12"
        productId="fw-m-casual-canvas-and-suede-espadrilles"
        closeHref="#products-men"
        image="https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/24749618/2023/11/20/e3e169e1-3da7-452f-877a-6e028e56db2a1700464542753-Styli-Men-Textured-Canvas-Comfort-Insole-Basics-Espadrilles--7.jpg"
        alt={"Casual Canvas & Suede Espadrilles"}
        category={"Casual & Slides"}
        title={"Casual Canvas & Suede Espadrilles"}
        price="$175"
        description="Easygoing espadrilles with textured canvas and suede accents, designed for a clean summer-ready silhouette."
        sizeLabel="Select EU Size:"
        sizes={['41', '42', '43', '44', '45']}
        defaultSize="42"
        addLabel="Add to Cart - $175"
      />

      {/* Pure CSS Login & Sign Up Modal */}
      <AuthModal boxClassName="modal-box auth-modal-box" />
    </>
  );
}
