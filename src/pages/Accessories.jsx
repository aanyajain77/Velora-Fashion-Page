import usePageHead from '../lib/usePageHead.js';
import usePageEffects from '../hooks/usePageEffects.js';
import TopBar from '../components/TopBar.jsx';
import Header from '../components/Header.jsx';
import AccessoriesFooter from '../components/AccessoriesFooter.jsx';
import AuthModal from '../components/AuthModal.jsx';
import CatalogCard from '../components/CatalogCard.jsx';
import QuickViewModal from '../components/QuickViewModal.jsx';
import accessoriesCss from '../styles/accessories_style.css?url';
import veloraAppCss from '../styles/velora-app.css?url';
import accessoriesInlineCss from '../styles/accessories-inline.css?url';

// Same Google Fonts request the original accessories.html made.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap';

export default function Accessories() {
  const ready = usePageHead({
    title: "Luxury Accessories Collection | Velora Fashion",
    description:
      "Discover Velora's Luxury Accessories Collection for Women & Men: fine jewelry, waist chains, purses, handbags, hats, sunglasses, shoes, chains, and rings.",
    stylesheets: [FONTS, accessoriesCss, veloraAppCss, accessoriesInlineCss],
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
      <Header active="accessories" aboutHref="#footer" />

      <div className="gender-switcher-wrapper">
        <div className="container gender-switcher-container">
          {/* Gender Tabs using Pure CSS Radio Labels */}
          <div className="gender-tabs">
            <label htmlFor="gender-women" className="gender-tab-label">
              <span>♀ Women's Accessories</span>
            </label>
            <label htmlFor="gender-men" className="gender-tab-label">
              <span>♂ Men's Accessories</span>
            </label>
          </div>
          {/* Quick Filter Pills <div class="filter-pills-scroll"> <a href="#w-jewelry" class="filter-pill active">Fine Jewelry & Waist Chains</a> <a href="#w-bags" class="filter-pill">Purses & Handbags</a> <a href="#w-hats" class="filter-pill">Hats & Headwear</a> <a href="#w-sunglasses" class="filter-pill">Sunglasses</a> </div> */}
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
                Timeless Grace &
                <br />
                Artisanal Polish
              </h1>
              <p className="acc-hero-desc">
                Elevate your outfit with Velora's Women's Accessories. Discover 18K gold layered chains, crystal ring sets, waist chains, artisanal straw sun hats, quilted leather shoulder purses, and retro sunglasses.
              </p>
            </div>
            <div className="acc-hero-media">
              <img
                src={"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80"}
                alt={"Women's Luxury Accessories & Jewelry Showcase"}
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
              <h2 className="section-title">Explore by Style</h2>
            </div>
            <div className="category-highlight-grid">
              {/* Card 1: Fine Jewelry & Waist Chains */}
              <a href="#w-jewelry" className="cat-card">
                <img
                  src="https://karatcart.com/cdn/shop/files/22027533_1_d5c1570e-9515-4e62-8068-d02c78401804.jpg?v=1763112776"
                  alt={"Women's Fine Jewelry & Waist Chains"}
                  className="cat-card-img"
                />
                <div className="cat-card-overlay">
                  <span className="cat-card-tag">18K Gold & Gems</span>
                  <h3 className="cat-card-title">Jewelry & Waist Chains</h3>
                  <span className="cat-card-link">View Collection →</span>
                </div>
              </a>
              {/* Card 2: Purses & Handbags */}
              <a href="#w-bags" className="cat-card">
                <img
                  src="https://coach.scene7.com/is/image/Coach/ccx04_b4mpl_a0"
                  alt={"Women's Designer Purses & Handbags"}
                  className="cat-card-img"
                />
                <div className="cat-card-overlay">
                  <span className="cat-card-tag">Italian Leather</span>
                  <h3 className="cat-card-title">Purses & Handbags</h3>
                  <span className="cat-card-link">View Collection →</span>
                </div>
              </a>
              {/* Card 3: Hats & Headwear */}
              <a href="#w-hats" className="cat-card">
                <img
                  src="https://images-static.nykaa.com/media/catalog/product/f/8/f8ee70dDTONIQ00001633_1.jpg?tr=w-500"
                  alt={"Women's Designer Hats & Berets"}
                  className="cat-card-img"
                />
                <div className="cat-card-overlay">
                  <span className="cat-card-tag">Straw & Felt Hats</span>
                  <h3 className="cat-card-title">Hats & Headwear</h3>
                  <span className="cat-card-link">View Collection →</span>
                </div>
              </a>
              {/* Card 4: Sunglasses */}
              <a href="#w-sunglasses" className="cat-card">
                <img
                  src={"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"}
                  alt="Women's Designer Sunglasses"
                  className="cat-card-img"
                />
                <div className="cat-card-overlay">
                  <span className="cat-card-tag">UV400 Protection</span>
                  <h3 className="cat-card-title">Sunglasses & Eyewear</h3>
                  <span className="cat-card-link">View Collection →</span>
                </div>
              </a>
            </div>
          </div>
        </section>
        {/* Women's Product Catalog Grid Section */}
        <section className="products-section" id="products-women">
          <div className="container">
            <div className="catalog-header-bar">
              <div className="catalog-count">
                {'Showing '}
                <strong>12 Luxury Accessories</strong>
                {' for Women'}
              </div>
              <div className="catalog-sort">
                <label htmlFor="sort-select-w">Sort By:</label>
                <select id="sort-select-w" className="sort-select">
                  <option value="featured">Featured Essentials</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
            <div className="products-grid">
              {/* Women Product 1: 18K Gold Layered Herringbone Chain */}
              <CatalogCard
                id="acc-w-18k-gold-layered-herringbone-chain-necklace"
                anchorId="w-jewelry"
                badges={[{ label: 'Bestseller' }]}
                image="https://cdn.eternz.com/thumbnails/products/2_d81b1b26_thumbnail_1024.jpg"
                alt="18K Gold Layered Herringbone Chain Necklace"
                category={"Jewelry & Chains"}
                title="18K Gold Layered Herringbone Chain Necklace"
                stars="★★★★★"
                reviews="(64 reviews)"
                price="$220"
                swatches={[
                  { color: '#b5a48b', title: '18K Gold Plated' },
                  { color: '#e0e0e0', title: 'Sterling Silver' },
                ]}
                quickView="#quick-view-w1"
              />
              {/* Women Product 2: Italian Leather Quilted Shoulder Purse */}
              <CatalogCard
                id="acc-w-velora-quilted-italian-leather-shoulder-purse"
                anchorId="w-bags"
                badges={[{ label: '-15%', sale: true }]}
                image={"https://www.ispektrum.ca/cdn/shop/files/velora-valente-leather-bag-women-brown-5-680e942d80528.webp?v=1745786240&width=1946"}
                alt="Velora Italian Leather Quilted Shoulder Purse"
                category={"Purses & Handbags"}
                title="Velora Quilted Italian Leather Shoulder Purse"
                stars="★★★★★"
                reviews="(82 reviews)"
                price="$380"
                oldPrice="$450"
                swatches={[
                  { color: '#1a1a1a', title: 'Onyx Black' },
                  { color: '#f2f0eb', title: 'Cream Ivory' },
                  { color: '#a23b2a', title: 'Burgundy Red' },
                ]}
                quickView="#quick-view-w2"
              />
              {/* Women Product 3: 18K Gold Plated Body & Waist Chain */}
              <CatalogCard
                id="acc-w-velora-luxe-18k-gold-plated-delicate-waist-chain"
                badges={[{ label: '-15%', sale: true }, { label: 'Trending' }]}
                image="https://cdn.eternz.com/thumbnails/products/IMG_0726_1f7e0874_thumbnail_1024.jpg"
                alt={"Velora Luxe 18K Gold Plated Body & Waist Chain"}
                category={"Jewelry & Waist Chains"}
                title="Velora Luxe 18K Gold Plated Delicate Waist Chain"
                stars="★★★★★"
                reviews="(51 reviews)"
                price="$165"
                oldPrice="$195"
                swatches={[
                  { color: '#b5a48b', title: '18K Gold' },
                  { color: '#d8d8d8', title: 'Silver Tone' },
                ]}
                quickView="#quick-view-w3"
              />
              {/* Women Product 4: Oversized Retro Cat-Eye Sunglasses */}
              <CatalogCard
                id="acc-w-oversized-retro-cat-eye-sunglasses"
                anchorId="w-sunglasses"
                image={"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"}
                alt="Oversized Retro Cat-Eye Sunglasses"
                category="Sunglasses"
                title="Oversized Retro Cat-Eye Sunglasses"
                stars="★★★★★"
                reviews="(43 reviews)"
                price="$175"
                swatches={[
                  { color: '#1a1a1a', title: 'Gloss Black' },
                  { color: '#4a2e1b', title: 'Tortoise Shell' },
                ]}
                quickView="#quick-view-w4"
              />
              {/* Women Product 5: Wide-Brimmed Artisanal Straw Sun Hat */}
              <CatalogCard
                id="acc-w-wide-brimmed-artisanal-straw-sun-hat"
                anchorId="w-hats"
                badges={[{ label: 'Artisanal' }]}
                image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIiFlgkiDn8TfvklETtu5wEcy_z6zCrlGn5f-yHkymfC8INKBf9N6Z647J&s=10"}
                alt="Wide-Brimmed Artisanal Straw Sun Hat"
                category={"Hats & Headwear"}
                title="Wide-Brimmed Artisanal Straw Sun Hat"
                stars="★★★★★"
                reviews="(37 reviews)"
                price="$135"
                swatches={[
                  { color: '#e6d3a7', title: 'Natural Straw' },
                  { color: '#1a1a1a', title: 'Black Ribbon' },
                ]}
                quickView="#quick-view-w5"
              />
              {/* Women Product 6: Handcrafted Structured Leather Tote Bag */}
              <CatalogCard
                id="acc-w-handcrafted-structured-leather-city-tote-bag"
                image="https://hidesign.com/cdn/shop/files/8903439908782_0_55035ccc-d658-4eb5-a3a6-c2f62085f070_2048x.jpg?v=1784025998"
                alt="Handcrafted Structured Leather Tote Bag"
                category={"Purses & Handbags"}
                title="Handcrafted Structured Leather City Tote Bag"
                stars="★★★★★"
                reviews="(49 reviews)"
                price="$320"
                swatches={[
                  { color: '#8c6239', title: 'Cognac Tan' },
                  { color: '#1a1a1a', title: 'Classic Black' },
                ]}
                quickView="#quick-view-w6"
              />
              {/* Women Product 7: Diamond-Cut Pearl & Gold Charm Bracelet */}
              <CatalogCard
                id="acc-w-freshwater-pearl-and-18k-gold-charm-bracelet"
                image="https://greenwooddesigns.com.au/cdn/shop/files/Gold_bracelet_with_pearl_and_shell_charms.webp?v=1751414045"
                alt={"Diamond-Cut Pearl & Gold Charm Bracelet"}
                category={"Jewelry & Bracelets"}
                title={"Freshwater Pearl & 18K Gold Charm Bracelet"}
                stars="★★★★★"
                reviews="(29 reviews)"
                price="$175"
                swatches={[
                  { color: '#f8f8f8', title: 'Freshwater Pearl' },
                  { color: '#b5a48b', title: '18K Gold Details' },
                ]}
                quickView="#quick-view-w7"
              />
              {/* Women Product 8: Emerald & Solitaire Crystal Ring Set */}
              <CatalogCard
                id="acc-w-emerald-cut-crystal-and-gold-stacking-ring-set"
                image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpsz4WLcYcxHxlOu2BKEAuGmhdc3j6xBNYtAFRtGXxFja8M3-SX0EPVO4&"}
                alt={"Emerald & Solitaire Crystal Ring Set"}
                category={"Jewelry & Rings"}
                title={"Emerald Cut Crystal & Gold Stacking Ring Set"}
                stars="★★★★★"
                reviews="(58 reviews)"
                price="$145"
                swatches={[
                  { color: '#1b4332', title: 'Emerald Green' },
                  { color: '#ffffff', title: 'Clear Solitaire' },
                ]}
                quickView="#quick-view-w8"
              />
              {/* Women Product 9: Gold Chain Evening Envelope Clutch Purse */}
              <CatalogCard
                id="acc-w-gold-chain-satin-evening-envelope-clutch-purse"
                image="https://cdn.shopaccino.com/shubhams/products/46-804859574578307_l.jpg?v=731"
                alt="Gold Chain Evening Envelope Clutch Purse"
                category={"Purses & Handbags"}
                title="Gold Chain Satin Evening Envelope Clutch Purse"
                stars="★★★★★"
                reviews="(34 reviews)"
                price="$240"
                swatches={[
                  { color: '#b5a48b', title: 'Champagne Gold' },
                  { color: '#1a1a1a', title: 'Midnight Black' },
                ]}
                quickView="#quick-view-w9"
              />
              {/* Women Product 10: 100% Wool Felt French Beret */}
              <CatalogCard
                id="acc-w-100-australian-wool-felt-parisian-beret"
                image={"https://www.hatsbythe100.com.au/cdn/shop/products/beret-authentique-24390e-24390e_situ01_web.jpg?v=1689232562&width=1946"}
                alt="100% Wool Felt French Beret with Silk Ribbon"
                category={"Hats & Headwear"}
                title="100% Australian Wool Felt Parisian Beret"
                stars="★★★★★"
                reviews="(22 reviews)"
                price="$110"
                swatches={[
                  { color: '#6a040f', title: 'Deep Red' },
                  { color: '#1a1a1a', title: 'Noir Black' },
                ]}
                quickView="#quick-view-w10"
              />
              {/* Women Product 11: Cubic Zirconia Sparkle Tennis Bracelet */}
              <CatalogCard
                id="acc-w-cubic-zirconia-diamond-tennis-bracelet"
                image="https://rubans.in/cdn/shop/files/rhodium-plated-cubic-zirconia-studded-tennis-bracelet-bracelet-36940868452526.jpg?v=1774854440"
                alt="Cubic Zirconia Sparkle Tennis Bracelet"
                category={"Jewelry & Bracelets"}
                title="Cubic Zirconia Diamond Tennis Bracelet"
                stars="★★★★★"
                reviews="(71 reviews)"
                price="$185"
                swatches={[
                  { color: '#e0e0e0', title: 'White Gold / Diamond' },
                  { color: '#b5a48b', title: 'Rose Gold' },
                ]}
                quickView="#quick-view-w11"
              />
              {/* Women Product 12: Gradient Tinted Retro Square Sunglasses */}
              <CatalogCard
                id="acc-w-gradient-tinted-retro-square-sunglasses"
                image={"https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80"}
                alt="Gradient Tinted Retro Square Sunglasses"
                category="Sunglasses"
                title="Gradient Tinted Retro Square Sunglasses"
                stars="★★★★★"
                reviews="(46 reviews)"
                price="$150"
                swatches={[
                  { color: '#8c6239', title: 'Amber Gradient' },
                  { color: '#1a1a1a', title: 'Smoke Black' },
                ]}
                quickView="#quick-view-w12"
              />
            </div>
          </div>
        </section>
      </div>

      <div className="men-collection-wrapper" id="men">
        {/* Men's Hero Banner */}
        <section className="acc-hero">
          <div className="container acc-hero-grid">
            <div className="acc-hero-content">
              <p className="acc-hero-subtitle">
                <span>✦</span>
                Men's Luxury Collection
              </p>
              <h1 className="acc-hero-title">
                Elevate Every
                <br />
                Gentleman's Detail
              </h1>
              <p className="acc-hero-desc">
                Discover precision-crafted essentials. From Italian leather purses & weekender duffles to Goodyear-welted shoes, sterling silver chains, signet rings, and classic chronograph timepieces.
              </p>
            </div>
            <div className="acc-hero-media">
              <img
                src={"https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=800&q=80"}
                alt="Men's Luxury Accessories Showcase"
                className="acc-hero-banner-img"
              />
            </div>
          </div>
        </section>
        {/* Featured Category Highlights (4 Main Categories for Men) */}
        <section className="category-highlight-section">
          <div className="container">
            <div className="section-header">
              <p className="section-subtitle">Curated Men's Categories</p>
              <h2 className="section-title">Explore by Style</h2>
            </div>
            <div className="category-highlight-grid">
              {/* Card 1: Bags & Purses */}
              <a href="#m-bags" className="cat-card">
                <img
                  src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROvS8VlFWSMOXjlD3N5_loIeEyoqoU9Jlku63IvRgzerG2xqZg52iafyw&s=10"}
                  alt={"Bags & Leather Purses"}
                  className="cat-card-img"
                />
                <div className="cat-card-overlay">
                  <span className="cat-card-tag">Leather Collection</span>
                  <h3 className="cat-card-title">Bags & Purses</h3>
                  <span className="cat-card-link">View Collection →</span>
                </div>
              </a>
              {/* Card 2: Footwear & Shoes */}
              <a href="#m-footwear" className="cat-card">
                <img
                  src="https://assets.ajio.com/medias/sys_master/root1/20260727/v9Je/6a674fd7a0359b385ab03ab2/-473Wx593H-700308372-brown-MODEL.jpg"
                  alt="Men's Luxury Shoes"
                  className="cat-card-img"
                />
                <div className="cat-card-overlay">
                  <span className="cat-card-tag">Handcrafted Footwear</span>
                  <h3 className="cat-card-title">Shoes & Loafers</h3>
                  <span className="cat-card-link">View Collection →</span>
                </div>
              </a>
              {/* Card 3: Chains & Necklaces */}
              <a href="#m-chains" className="cat-card">
                <img
                  src="https://vonejewellery.in/cdn/shop/files/5_2_8e601786-1991-4ce7-ba97-d2a70dea21c0.jpg?v=1742205607"
                  alt="Men's Sterling Silver Chains"
                  className="cat-card-img"
                />
                <div className="cat-card-overlay">
                  <span className="cat-card-tag">925 Silver & Gold</span>
                  <h3 className="cat-card-title">Chains & Necklaces</h3>
                  <span className="cat-card-link">View Collection →</span>
                </div>
              </a>
              {/* Card 4: Rings & Fine Jewelry */}
              <a href="#m-rings" className="cat-card">
                <img
                  src="https://cdn.shopify.com/s/files/1/0909/4476/6277/files/Minimal_Silver_Rings_Stack_for_Men_Clean_Everyday_Jewelry_Aesthetic.jpg?v=1764941688"
                  alt="Men's Signet Rings"
                  className="cat-card-img"
                />
                <div className="cat-card-overlay">
                  <span className="cat-card-tag">Statement Pieces</span>
                  <h3 className="cat-card-title">Rings & Jewelry</h3>
                  <span className="cat-card-link">View Collection →</span>
                </div>
              </a>
            </div>
          </div>
        </section>
        {/* Men's Product Catalog Grid Section */}
        <section className="products-section" id="products-men">
          <div className="container">
            <div className="catalog-header-bar">
              <div className="catalog-count">
                {'Showing '}
                <strong>12 Luxury Accessories</strong>
                {' for Men'}
              </div>
              <div className="catalog-sort">
                <label htmlFor="sort-select-m">Sort By:</label>
                <select id="sort-select-m" className="sort-select">
                  <option value="featured">Featured Essentials</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
            <div className="products-grid">
              {/* Product 1: Weekender Leather Bag / Purse */}
              <CatalogCard
                id="acc-m-velora-heritage-leather-weekender-bag"
                anchorId="m-bags"
                badges={[{ label: '-18%', sale: true }, { label: 'Bestseller' }]}
                image="https://media.assettype.com/esquireindia%2F2026-04-01%2Fxmvnu62m%2F2025_05_23T22_3A00_3A12_044Z_tiggermaron.webp"
                alt="Velora Heritage Leather Weekender Purse Bag"
                category={"Bags & Purses"}
                title="Velora Heritage Leather Weekender Bag"
                stars="★★★★★"
                reviews="(48 reviews)"
                price="$345"
                oldPrice="$420"
                saveBadge="Save $75"
                swatches={[
                  { color: '#4a2e1b', title: 'Chestnut Brown' },
                  { color: '#1a1a1a', title: 'Onyx Black' },
                  { color: '#8c6239', title: 'Cognac Tan' },
                ]}
                quickView="#quick-view-m1"
              />
              {/* Product 2: Italian Suede Loafers / Shoes */}
              <CatalogCard
                id="acc-m-artisanal-italian-suede-penny-loafers"
                anchorId="m-footwear"
                badges={[{ label: 'New' }]}
                image={"https://www.louisstitch.com/cdn/shop/files/LSITSUDGR_2_89dfb129-436f-490a-bb55-9e1857f485ed.jpg?v=1748519105&width=1080"}
                alt="Artisanal Italian Suede Penny Loafers Shoes"
                category={"Footwear & Shoes"}
                title="Artisanal Italian Suede Penny Loafers"
                stars="★★★★★"
                reviews="(32 reviews)"
                price="$280"
                swatches={[
                  { color: '#6b5b45', title: 'Sand Suede' },
                  { color: '#2b303a', title: 'Navy Suede' },
                ]}
                quickView="#quick-view-m2"
              />
              {/* Product 3: 925 Sterling Silver Cuban Link Chain */}
              <CatalogCard
                id="acc-m-925-sterling-silver-heavy-cuban-link-chain"
                anchorId="m-chains"
                badges={[{ label: 'Handmade' }]}
                image={"https://silverwow.net/cdn/shop/files/10mm-miami-cuban-chain-necklace-men-solid-silver-side-view.jpg?v=1764825794&width=1946"}
                alt="925 Sterling Silver Cuban Link Chain"
                category={"Chains & Necklaces"}
                title="925 Sterling Silver Heavy Cuban Link Chain"
                stars="★★★★★"
                reviews="(56 reviews)"
                price="$195"
                swatches={[
                  { color: '#d8d8d8', title: 'Polished Silver' },
                  { color: '#b5a48b', title: '18K Gold Plated' },
                ]}
                quickView="#quick-view-m3"
              />
              {/* Product 4: Black Onyx Gold Signet Ring */}
              <CatalogCard
                id="acc-m-18k-gold-plated-black-onyx-signet-ring"
                anchorId="m-rings"
                badges={[{ label: '-20%', sale: true }]}
                image="https://i.etsystatic.com/27522472/r/il/9dcff5/7821672538/il_fullxfull.7821672538_8b7e.jpg"
                alt="Black Onyx Gold Signet Ring"
                category={"Rings & Jewelry"}
                title="18K Gold Plated Black Onyx Signet Ring"
                stars="★★★★★"
                reviews="(41 reviews)"
                price="$140"
                oldPrice="$175"
                swatches={[
                  { color: '#b5a48b', title: 'Gold / Onyx' },
                  { color: '#c0c0c0', title: 'Silver / Onyx' },
                ]}
                quickView="#quick-view-m4"
              />
              {/* Product 5: City Leather Crossbody Purse Bag */}
              <CatalogCard
                id="acc-m-structured-leather-city-crossbody-purse"
                image="https://i.etsystatic.com/14236499/r/il/027b4d/7214995635/il_fullxfull.7214995635_4j44.jpg"
                alt="Structured Leather City Crossbody Purse Bag"
                category={"Bags & Purses"}
                title="Structured Leather City Crossbody Purse"
                stars="★★★★★"
                reviews="(19 reviews)"
                price="$210"
                swatches={[
                  { color: '#1a1a1a', title: 'Matte Black' },
                  { color: '#3b281c', title: 'Dark Espresso' },
                ]}
                quickView="#quick-view-m5"
              />
              {/* Product 6: Chelsea Leather Boots / Shoes */}
              <CatalogCard
                id="acc-m-goodyear-welted-chelsea-leather-boots"
                badges={[{ label: 'Handcrafted' }]}
                image={"https://craftandglory.in/cdn/shop/files/0000s_0021_DSC06096.ARW.jpg?v=1749555692&width=533"}
                alt="Handcrafted Goodyear Welted Chelsea Boots"
                category={"Footwear & Shoes"}
                title="Goodyear-Welted Chelsea Leather Boots"
                stars="★★★★★"
                reviews="(64 reviews)"
                price="$320"
                swatches={[
                  { color: '#1a1a1a', title: 'Black Leather' },
                  { color: '#5c3a21', title: 'Antique Tan' },
                ]}
                quickView="#quick-view-m6"
              />
              {/* Product 7: 18K Gold Plated Bar Pendant Chain */}
              <CatalogCard
                id="acc-m-18k-gold-plated-minimalist-bar-pendant-chain"
                image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtva1y_-n5j5j8-ozxORzLsSAnOqMZEUNMnbMsAnrFwrTg7-pd1pZZTRlt&s=10"}
                alt="Minimalist Gold Bar Pendant Chain"
                category={"Chains & Necklaces"}
                title="18K Gold Plated Minimalist Bar Pendant Chain"
                stars="★★★★★"
                reviews="(27 reviews)"
                price="$165"
                swatches={[
                  { color: '#b5a48b', title: 'Warm Gold' },
                  { color: '#e0e0e0', title: 'Platinum Silver' },
                ]}
                quickView="#quick-view-m7"
              />
              {/* Product 8: Brushed Titanium & Sapphire Ring */}
              <CatalogCard
                id="acc-m-brushed-titanium-and-sapphire-signet-ring"
                image={"https://pureformeu.com/cdn/shop/files/SapphireRing_TitaniumSteel_4.jpg?v=1782288221&width=3840"}
                alt={"Brushed Titanium & Sapphire Signet Ring"}
                category={"Rings & Jewelry"}
                title={"Brushed Titanium & Sapphire Signet Ring"}
                stars="★★★★★"
                reviews="(15 reviews)"
                price="$125"
                swatches={[
                  { color: '#7f8c8d', title: 'Titanium Gray' },
                  { color: '#2c3e50', title: 'Midnight Blue Sapphire' },
                ]}
                quickView="#quick-view-m8"
              />
              {/* Product 9: Automatic Mechanical Chronograph Watch */}
              <CatalogCard
                id="acc-m-automatic-mechanical-chronograph-watch"
                badges={[{ label: '-13%', sale: true }, { label: 'Luxury' }]}
                image="https://thewatchshop.in/cdn/shop/products/TVS9005D.jpg?v=1686910501"
                alt="Automatic Mechanical Chronograph Watch"
                category={"Watches & Eyewear"}
                title="Automatic Mechanical Chronograph Watch"
                stars="★★★★★"
                reviews="(78 reviews)"
                price="$450"
                oldPrice="$520"
                swatches={[
                  { color: '#1a1a1a', title: 'Black Dial' },
                  { color: '#f2f0eb', title: 'Silver Dial' },
                ]}
                quickView="#quick-view-m9"
              />
              {/* Product 10: Vintage Square Acetate Sunglasses */}
              <CatalogCard
                id="acc-m-vintage-square-acetate-sunglasses"
                image={"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"}
                alt="Vintage Square Acetate Sunglasses"
                category={"Watches & Eyewear"}
                title="Vintage Square Acetate Sunglasses"
                stars="★★★★★"
                reviews="(39 reviews)"
                price="$160"
                swatches={[
                  { color: '#3e2723', title: 'Tortoise Shell' },
                  { color: '#1a1a1a', title: 'Gloss Black' },
                ]}
                quickView="#quick-view-m10"
              />
              {/* Product 11: Full-Grain Italian Leather Dress Belt */}
              <CatalogCard
                id="acc-m-full-grain-italian-leather-reversible-dress-belt"
                image="https://baccabucci.com/cdn/shop/products/MG_8089.jpg?v=1633867526"
                alt="Full-Grain Italian Leather Dress Belt"
                category={"Belts & Goods"}
                title="Full-Grain Italian Leather Reversible Dress Belt"
                stars="★★★★★"
                reviews="(45 reviews)"
                price="$95"
                swatches={[
                  { color: '#1a1a1a', title: 'Black / Tan Reversible' },
                  { color: '#4a2e1b', title: 'Mahogany Brown' },
                ]}
                quickView="#quick-view-m11"
              />
              {/* Product 12: Bifold Leather Cardholder Purse & Wallet */}
              <CatalogCard
                id="acc-m-slim-bifold-leather-cardholder-wallet-purse"
                image={"https://www.thewalletstore.in/cdn/shop/files/WINE_1.jpg?v=1768825155&width=2500"}
                alt="Slim Bifold Leather Cardholder Purse Wallet"
                category={"Bags & Purses"}
                title="Slim Bifold Leather Cardholder Wallet Purse"
                stars="★★★★★"
                reviews="(51 reviews)"
                price="$85"
                swatches={[
                  { color: '#8c6239', title: 'Cognac Leather' },
                  { color: '#1a1a1a', title: 'Onyx Black' },
                ]}
                quickView="#quick-view-m12"
              />
            </div>
          </div>
        </section>
      </div>

      <section className="craftsmanship-section">
        <div className="container">
          <div className="craft-grid">
            <div className="craft-card">
              <div className="craft-icon">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3 className="craft-title">Full-Grain Italian Leather</h3>
              <p className="craft-desc">
                Vegetable-tanned by master artisans in Florence. Our luxury purses, shoulder bags, totes, and weekenders age gracefully with a rich patina over time.
              </p>
            </div>
            <div className="craft-card">
              <div className="craft-icon">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 3l14 9-14 9V3z"></path>
                </svg>
              </div>
              <h3 className="craft-title">Solid 925 Silver & 18K Gold</h3>
              <p className="craft-desc">
                Every chain, waist chain, bracelet, and ring set is cast in solid 925 sterling silver or heavy 18K gold plating, guaranteed skin-safe and tarnish-resistant.
              </p>
            </div>
            <div className="craft-card">
              <div className="craft-icon">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <h3 className="craft-title">2-Year Velora Guarantee</h3>
              <p className="craft-desc">
                We stand behind our quality. Enjoy complimentary worldwide shipping on orders over $99, hassle-free returns, and lifetime care support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <QuickViewModal
        id="quick-view-w1"
        productId="acc-w-18k-gold-layered-herringbone-chain-necklace"
        closeHref="#products-women"
        image="https://cdn.eternz.com/thumbnails/products/2_d81b1b26_thumbnail_1024.jpg"
        alt="18K Gold Layered Herringbone Chain Necklace"
        tag={"Jewelry & Chains"}
        title="18K Gold Layered Herringbone Chain Necklace"
        price="$220"
        stock="✓ In Stock - 18K Gold Plated"
        description="Double-layered liquid herringbone chain necklace crafted with heavy 18K yellow gold electroplating over solid brass. Anti-tarnish finish."
        addLabel="Add to Bag • $220"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-w2"
        productId="acc-w-velora-quilted-italian-leather-shoulder-purse"
        closeHref="#products-women"
        image={"https://www.ispektrum.ca/cdn/shop/files/velora-valente-leather-bag-women-brown-5-680e942d80528.webp?v=1745786240&width=1946"}
        alt="Velora Quilted Italian Leather Shoulder Purse"
        tag={"Purses & Handbags"}
        title="Velora Quilted Italian Leather Shoulder Purse"
        price="$380"
        oldPrice="$450"
        stock="✓ In Stock - Made in Italy"
        description="Soft lambskin quilted shoulder bag with gold-tone sliding chain strap, turn-lock closure, and dual interior compartments."
        addLabel="Add to Bag • $380"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-w3"
        productId="acc-w-velora-luxe-18k-gold-plated-delicate-waist-chain"
        closeHref="#products-women"
        image="https://cdn.eternz.com/thumbnails/products/IMG_0726_1f7e0874_thumbnail_1024.jpg"
        alt={"Velora Luxe 18K Gold Plated Body & Waist Chain"}
        tag={"Jewelry & Waist Chains"}
        title="Velora Luxe 18K Gold Plated Delicate Waist Chain"
        price="$165"
        oldPrice="$195"
        stock="✓ In Stock - Adjustable Length"
        description={"High-fashion body and waist belly chain designed with delicate gold links and an adjustable extension chain. Perfect for dresses & resort wear."}
        addLabel="Add to Bag • $165"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-w4"
        productId="acc-w-oversized-retro-cat-eye-sunglasses"
        closeHref="#products-women"
        image={"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"}
        alt="Oversized Retro Cat-Eye Sunglasses"
        tag="Sunglasses"
        title="Oversized Retro Cat-Eye Sunglasses"
        price="$175"
        stock="✓ In Stock - UV400 Protection"
        description="Chic acetate cat-eye sunglasses with scratch-resistant polarized lenses. Provides full UV400 protection with classic Italian elegance."
        addLabel="Add to Bag • $175"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-w5"
        productId="acc-w-wide-brimmed-artisanal-straw-sun-hat"
        closeHref="#products-women"
        image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIiFlgkiDn8TfvklETtu5wEcy_z6zCrlGn5f-yHkymfC8INKBf9N6Z647J&s=10"}
        alt="Wide-Brimmed Straw Sun Hat"
        tag={"Hats & Headwear"}
        title="Wide-Brimmed Artisanal Straw Sun Hat"
        price="$135"
        stock="✓ In Stock - Handwoven Straw"
        description="Handwoven natural Ecuadorian raffia straw sun hat with an elegant black grossgrain ribbon band. UPF 50+ sun protection."
        addLabel="Add to Bag • $135"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-w6"
        productId="acc-w-handcrafted-structured-leather-city-tote-bag"
        closeHref="#products-women"
        image="https://hidesign.com/cdn/shop/files/8903439908782_0_55035ccc-d658-4eb5-a3a6-c2f62085f070_2048x.jpg?v=1784025998"
        alt="Structured Leather City Tote Bag"
        tag={"Purses & Handbags"}
        title="Handcrafted Structured Leather City Tote Bag"
        price="$320"
        stock="✓ In Stock"
        description="Spacious city tote purse crafted from pebble-grain Italian leather. Includes zippered top closure, key lanyard, and tablet sleeve."
        addLabel="Add to Bag • $320"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-w7"
        productId="acc-w-freshwater-pearl-and-18k-gold-charm-bracelet"
        closeHref="#products-women"
        image="https://greenwooddesigns.com.au/cdn/shop/files/Gold_bracelet_with_pearl_and_shell_charms.webp?v=1751414045"
        alt="Freshwater Pearl Charm Bracelet"
        tag={"Jewelry & Bracelets"}
        title={"Freshwater Pearl & 18K Gold Charm Bracelet"}
        price="$175"
        stock="✓ In Stock"
        description="Lustrous baroque freshwater pearls accented with 18K gold-plated starburst charms and toggle clasp."
        addLabel="Add to Bag • $175"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-w8"
        productId="acc-w-emerald-cut-crystal-and-gold-stacking-ring-set"
        closeHref="#products-women"
        image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpsz4WLcYcxHxlOu2BKEAuGmhdc3j6xBNYtAFRtGXxFja8M3-SX0EPVO4&"}
        alt="Emerald Stacking Ring Set"
        tag={"Jewelry & Rings"}
        title={"Emerald Cut Crystal & Gold Stacking Ring Set"}
        price="$145"
        stock="✓ In Stock"
        description="Set of 3 stackable 18K gold plated bands, featuring an emerald-cut lab gemstone and dual pave cz bands."
        addLabel="Add to Bag • $145"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-w9"
        productId="acc-w-gold-chain-satin-evening-envelope-clutch-purse"
        closeHref="#products-women"
        image="https://cdn.shopaccino.com/shubhams/products/46-804859574578307_l.jpg?v=731"
        alt="Gold Chain Evening Envelope Clutch Purse"
        tag={"Purses & Handbags"}
        title="Gold Chain Satin Evening Envelope Clutch Purse"
        price="$240"
        stock="✓ In Stock"
        description="Sleek satin envelope clutch purse featuring detachable gold crossbody chain strap and magnetic snap closure."
        addLabel="Add to Bag • $240"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-w10"
        productId="acc-w-100-australian-wool-felt-parisian-beret"
        closeHref="#products-women"
        image={"https://www.hatsbythe100.com.au/cdn/shop/products/beret-authentique-24390e-24390e_situ01_web.jpg?v=1689232562&width=1946"}
        alt="Wool Felt French Beret"
        tag={"Hats & Headwear"}
        title="100% Australian Wool Felt Parisian Beret"
        price="$110"
        stock="✓ In Stock"
        description="Classic 100% Australian wool felt French beret with silk satin lining and grosgrain ribbon accent."
        addLabel="Add to Bag • $110"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-w11"
        productId="acc-w-cubic-zirconia-diamond-tennis-bracelet"
        closeHref="#products-women"
        image="https://rubans.in/cdn/shop/files/rhodium-plated-cubic-zirconia-studded-tennis-bracelet-bracelet-36940868452526.jpg?v=1774854440"
        alt="Diamond Tennis Bracelet"
        tag={"Jewelry & Bracelets"}
        title="Cubic Zirconia Diamond Tennis Bracelet"
        price="$185"
        stock="✓ In Stock"
        description="Classic 4mm cubic zirconia stones prong-set in 925 sterling silver with double safety latch box clasp."
        addLabel="Add to Bag • $185"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-w12"
        productId="acc-w-gradient-tinted-retro-square-sunglasses"
        closeHref="#products-women"
        image={"https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80"}
        alt="Gradient Retro Square Sunglasses"
        tag="Sunglasses"
        title="Gradient Tinted Retro Square Sunglasses"
        price="$150"
        stock="✓ In Stock"
        description="Square acetate frame sunglasses with warm amber gradient lenses and 100% UV protection."
        addLabel="Add to Bag • $150"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-m1"
        productId="acc-m-velora-heritage-leather-weekender-bag"
        closeHref="#products-men"
        image="https://media.assettype.com/esquireindia%2F2026-04-01%2Fxmvnu62m%2F2025_05_23T22_3A00_3A12_044Z_tiggermaron.webp"
        alt="Velora Heritage Leather Weekender Purse"
        tag={"Bags & Purses"}
        title="Velora Heritage Leather Weekender Bag"
        price="$345"
        oldPrice="$420"
        stock="✓ In Stock - Ready for Express Shipping"
        description="Handcrafted from vegetable-tanned full-grain Italian leather. Features reinforced brass hardware and cotton canvas shoulder strap."
        addLabel="Add to Bag • $345"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-m2"
        productId="acc-m-artisanal-italian-suede-penny-loafers"
        closeHref="#products-men"
        image={"https://www.louisstitch.com/cdn/shop/files/LSITSUDGR_2_89dfb129-436f-490a-bb55-9e1857f485ed.jpg?v=1748519105&width=1080"}
        alt="Artisanal Italian Suede Penny Loafers"
        tag={"Footwear & Shoes"}
        title="Artisanal Italian Suede Penny Loafers"
        price="$280"
        stock="✓ In Stock - Handcrafted in Italy"
        description="Cut from butter-soft Tuscan calf suede with flexible Blake-stitched leather soles. Ultra-comfortable for smart-casual wear."
        addLabel="Add to Bag • $280"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-m3"
        productId="acc-m-925-sterling-silver-heavy-cuban-link-chain"
        closeHref="#products-men"
        image={"https://silverwow.net/cdn/shop/files/10mm-miami-cuban-chain-necklace-men-solid-silver-side-view.jpg?v=1764825794&width=1946"}
        alt="925 Sterling Silver Cuban Link Chain"
        tag={"Chains & Necklaces"}
        title="925 Sterling Silver Heavy Cuban Link Chain"
        price="$195"
        stock="✓ In Stock - Solid Sterling Silver"
        description="Solid 925 sterling silver chain with diamond-cut bevelled edges for maximum brilliance. Features a secure custom box lock clasp."
        addLabel="Add to Bag • $195"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-m4"
        productId="acc-m-18k-gold-plated-black-onyx-signet-ring"
        closeHref="#products-men"
        image="https://i.etsystatic.com/27522472/r/il/9dcff5/7821672538/il_fullxfull.7821672538_8b7e.jpg"
        alt="Black Onyx Gold Signet Ring"
        tag={"Rings & Jewelry"}
        title="18K Gold Plated Black Onyx Signet Ring"
        price="$140"
        oldPrice="$175"
        stock="✓ In Stock - Hand-Cut Natural Onyx"
        description="Heavyweight signet ring set with a flat-cut natural black onyx gemstone, surrounded by a 18K yellow gold plated frame."
        addLabel="Add to Bag • $140"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-m5"
        productId="acc-m-structured-leather-city-crossbody-purse"
        closeHref="#products-men"
        image="https://i.etsystatic.com/14236499/r/il/027b4d/7214995635/il_fullxfull.7214995635_4j44.jpg"
        alt="Structured Leather City Crossbody Purse"
        tag={"Bags & Purses"}
        title="Structured Leather City Crossbody Purse"
        price="$210"
        stock="✓ In Stock"
        description="Compact urban crossbody bag crafted from pebble-grain leather with magnetic flap closure and inner zippered security pocket."
        addLabel="Add to Bag • $210"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-m6"
        productId="acc-m-goodyear-welted-chelsea-leather-boots"
        closeHref="#products-men"
        image={"https://craftandglory.in/cdn/shop/files/0000s_0021_DSC06096.ARW.jpg?v=1749555692&width=533"}
        alt="Chelsea Leather Boots Shoes"
        tag={"Footwear & Shoes"}
        title="Goodyear-Welted Chelsea Leather Boots"
        price="$320"
        stock="✓ In Stock"
        description="Durable Goodyear welted leather soles, elastic side goring, and calfskin lining for timeless elegance and decades of wear."
        addLabel="Add to Bag • $320"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-m7"
        productId="acc-m-18k-gold-plated-minimalist-bar-pendant-chain"
        closeHref="#products-men"
        image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtva1y_-n5j5j8-ozxORzLsSAnOqMZEUNMnbMsAnrFwrTg7-pd1pZZTRlt&s=10"}
        alt="Gold Bar Pendant Chain"
        tag={"Chains & Necklaces"}
        title="18K Gold Plated Minimalist Bar Pendant Chain"
        price="$165"
        stock="✓ In Stock"
        description="Features a polished geometric bar pendant on a 22-inch micro cable chain, finished with 18K heavy gold plating."
        addLabel="Add to Bag • $165"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-m8"
        productId="acc-m-brushed-titanium-and-sapphire-signet-ring"
        closeHref="#products-men"
        image={"https://pureformeu.com/cdn/shop/files/SapphireRing_TitaniumSteel_4.jpg?v=1782288221&width=3840"}
        alt="Titanium Sapphire Ring"
        tag={"Rings & Jewelry"}
        title={"Brushed Titanium & Sapphire Signet Ring"}
        price="$125"
        stock="✓ In Stock"
        description="Lightweight aerospace-grade titanium band featuring a brushed matte finish and inset lab-grown blue sapphire facet."
        addLabel="Add to Bag • $125"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-m9"
        productId="acc-m-automatic-mechanical-chronograph-watch"
        closeHref="#products-men"
        image="https://thewatchshop.in/cdn/shop/products/TVS9005D.jpg?v=1686910501"
        alt="Chronograph Watch"
        tag={"Watches & Eyewear"}
        title="Automatic Mechanical Chronograph Watch"
        price="$450"
        oldPrice="$520"
        stock="✓ In Stock - Swiss Movement"
        description="Self-winding automatic movement with 42-hour power reserve, sapphire crystal glass, 50m water resistance, and genuine leather strap."
        addLabel="Add to Bag • $450"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-m10"
        productId="acc-m-vintage-square-acetate-sunglasses"
        closeHref="#products-men"
        image={"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"}
        alt="Acetate Sunglasses"
        tag={"Watches & Eyewear"}
        title="Vintage Square Acetate Sunglasses"
        price="$160"
        stock="✓ In Stock - 100% UV Protection"
        description="Hand-polished Mazzucchelli acetate frame with anti-reflective polarized lenses and 7-barrel stainless steel hinges."
        addLabel="Add to Bag • $160"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-m11"
        productId="acc-m-full-grain-italian-leather-reversible-dress-belt"
        closeHref="#products-men"
        image="https://baccabucci.com/cdn/shop/products/MG_8089.jpg?v=1633867526"
        alt="Italian Leather Belt"
        tag={"Belts & Goods"}
        title="Full-Grain Italian Leather Dress Belt"
        price="$95"
        stock="✓ In Stock"
        description={"Versatile 32mm dress belt featuring a brushed silver buckle and twist-reversible black & cognac brown full-grain leather."}
        addLabel="Add to Bag • $95"
        addHref="#login-modal"
      />

      <QuickViewModal
        id="quick-view-m12"
        productId="acc-m-slim-bifold-leather-cardholder-wallet-purse"
        closeHref="#products-men"
        image={"https://www.thewalletstore.in/cdn/shop/files/WINE_1.jpg?v=1768825155&width=2500"}
        alt="Leather Cardholder Wallet Purse"
        tag={"Bags & Purses"}
        title="Slim Bifold Leather Cardholder Wallet Purse"
        price="$85"
        stock="✓ In Stock - RFID Blocking"
        description="Ultra-slim bifold profile with 6 card slots, central cash pocket, and integrated RFID security shielding."
        addLabel="Add to Bag • $85"
        addHref="#login-modal"
      />

      {/* Pure CSS Login & Sign Up Modal */}
      <AuthModal method="post" fieldNames />

      {/* Footer Section */}
      <AccessoriesFooter />
    </>
  );
}
