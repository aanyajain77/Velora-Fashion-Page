/* Top announcement bar shown above the header (a few pages have their own wording). */
export default function TopBar({ text = 'Free Shipping on all orders above $99' }) {
  return (
    <div className="top-bar">
      {`${text} `}
      <span className="star-icon">✦</span>
    </div>
  );
}
