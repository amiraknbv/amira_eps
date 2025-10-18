import React from 'react';

const StatusBanner = ({ isGenerating, error }) => (
  <div className="status-banner">
    {isGenerating ? (
      <p>
        <span className="dot-pulse" aria-hidden /> Sending your itinerary to Higgsfield&apos;s Minimax Hailuo
        02…
      </p>
    ) : (
      <p>
        Powered by <strong>Higgsfield</strong> multimodal APIs — poll status anytime from your agency
        dashboard.
      </p>
    )}
    {error && <p className="status-banner__error">{error}</p>}
  </div>
);

export default StatusBanner;
