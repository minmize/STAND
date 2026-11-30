import React, { useState } from 'react';
import { ArrowUpRight, Check, Eye, X } from 'lucide-react';
import { KitSpec, PRODUCT_KITS, StandKitId } from '../data/componentsData';

interface KitsSectionProps {
  activeKit: StandKitId;
  onPreviewKitIn3D: (kit: KitSpec) => void;
}

export const KitsSection: React.FC<KitsSectionProps> = ({
  activeKit,
  onPreviewKitIn3D,
}) => {
  const [selectedModalKit, setSelectedModalKit] = useState<KitSpec | null>(null);
  const [includeCustomSegment, setIncludeCustomSegment] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const openKitModal = (kit: KitSpec) => {
    setSelectedModalKit(kit);
    setConfirmed(false);
  };

  return (
    <section id="kits" className="dossier-section alt-surface">
      <div className="dossier-container">
        <div className="section-header centered">
          <span className="section-code">SECTION 05 // CONFIGURATIONS & PRICING</span>
          <h2 className="section-title">Choose Your Kit</h2>
          <p className="section-lead">
            Start with the essential modular Base Kit, unlock every attachment and vacuum surface with the
            Pro Kit, or step into liquid-solid MPTM adaptability with STAND+.
          </p>
        </div>

        <div className="kits-grid">
          {PRODUCT_KITS.map((kit) => {
            const isPreviewing = activeKit === kit.id;
            const isPro = kit.id === 'pro';
            return (
              <article
                key={kit.id}
                className={`kit-card ${isPro ? 'featured' : ''} ${
                  isPreviewing ? 'previewing' : ''
                }`}
              >
                <div className="kit-card-top">
                  <span className="kit-code">{kit.code}</span>
                  {kit.badge && <span className="kit-badge">{kit.badge}</span>}
                </div>

                <h3 className="kit-name">{kit.name}</h3>
                <div className="kit-price-row">
                  <span className="kit-price">{kit.price}</span>
                  <span className="kit-msrp">{kit.msrpLabel}</span>
                </div>

                <p className="kit-tagline">{kit.tagline}</p>

                <ul className="kit-includes">
                  {kit.includes.map((item) => (
                    <li key={item}>
                      <Check size={14} className="kit-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="kit-surface-note">{kit.surfaceNote}</p>

                <div className="kit-actions">
                  <button
                    type="button"
                    className="btn-secondary-mono"
                    onClick={() => onPreviewKitIn3D(kit)}
                  >
                    <Eye size={14} />
                    <span>Preview in 3D</span>
                  </button>
                  <button
                    type="button"
                    className="btn-primary-mono"
                    onClick={() => openKitModal(kit)}
                  >
                    <span>{kit.ctaLabel}</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Official Kit Specification & Selection Summary Modal */}
      {selectedModalKit && (
        <div
          className="kit-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="kit-modal-title"
          onClick={() => setSelectedModalKit(null)}
        >
          <div className="kit-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kit-modal-header">
              <div>
                <span className="section-code">OFFICIAL CONFIGURATION SUMMARY // {selectedModalKit.code}</span>
                <h3 id="kit-modal-title">
                  {selectedModalKit.name} — {selectedModalKit.price} {selectedModalKit.msrpLabel}
                </h3>
              </div>
              <button
                type="button"
                className="cam-icon-btn"
                onClick={() => setSelectedModalKit(null)}
                aria-label="Close configuration dialog"
              >
                <X size={16} />
              </button>
            </div>

            <p className="kit-modal-desc">{selectedModalKit.tagline}</p>

            <div className="kit-modal-list">
              <span className="callout-block-label">INCLUDED HARDWARE</span>
              <ul>
                {selectedModalKit.includes.map((inc) => (
                  <li key={inc}>
                    <Check size={13} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <label className="custom-addon-toggle">
              <input
                type="checkbox"
                checked={includeCustomSegment}
                onChange={(e) => setIncludeCustomSegment(e.target.checked)}
              />
              <span>Include link to Custom Segment Studio order manifest after confirmation</span>
            </label>

            {confirmed ? (
              <div className="kit-confirmed-box">
                <Check size={16} />
                <div>
                  <strong>Specification Locked: {selectedModalKit.name}</strong>
                  <p>
                    Configuration prepared ({selectedModalKit.price} {selectedModalKit.msrpLabel}).
                    {includeCustomSegment
                      ? ' Custom segment manifest flag attached.'
                      : ' Ready for standard retail fulfillment.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="kit-modal-footer">
                <button
                  type="button"
                  className="btn-secondary-mono"
                  onClick={() => {
                    onPreviewKitIn3D(selectedModalKit);
                    setSelectedModalKit(null);
                  }}
                >
                  Inspect Kit in 3D First
                </button>
                <button
                  type="button"
                  className="btn-primary-mono"
                  onClick={() => setConfirmed(true)}
                >
                  Confirm {selectedModalKit.name} Spec
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
