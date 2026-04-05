import './OrderButton.css';

export default function OrderButton({ large = false }) {
  return (
    <button className={`order-button ${large ? 'order-button--large' : ''}`}>
      <span className="order-button__text">Order Now</span>
      <span className="order-button__icon">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </span>
      <span className="order-button__shine" />
    </button>
  );
}
