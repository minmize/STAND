import React from 'react';

interface FooterProps {
  onNavigateSection: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection }) => {
  return (
    <footer className="site-footer">
      <div className="dossier-container footer-inner">
        <div className="footer-brand">
          <div className="brand-name">THE STAND</div>
          <p className="footer-tagline">
            Always There to Support You When You Need It Most. Multi-purpose modular hardware built to
            replace disposable convenience gadgets.
          </p>
        </div>

        <div className="footer-links">
          <button type="button" onClick={() => onNavigateSection('viewport-3d')}>
            3D CAD Inspector
          </button>
          <button type="button" onClick={() => onNavigateSection('engineering')}>
            Engineering Specs
          </button>
          <button type="button" onClick={() => onNavigateSection('modularity')}>
            4-Sided Bar & Custom Segments
          </button>
          <button type="button" onClick={() => onNavigateSection('stand-plus')}>
            STAND+ MPTM Edition
          </button>
          <button type="button" onClick={() => onNavigateSection('kits')}>
            Kits & Pricing
          </button>
        </div>

        <div className="footer-meta">
          <span>DOC // STAND-SPEC-REV4.0</span>
          <span>ALLOY 6061-T6 + MPTM SERIES</span>
        </div>
      </div>
    </footer>
  );
};
