import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, Zap } from 'lucide-react';

interface StandPlusSectionProps {
  onLaunchStandPlusIn3D: (solidified: boolean) => void;
}

export const StandPlusSection: React.FC<StandPlusSectionProps> = ({
  onLaunchStandPlusIn3D,
}) => {
  const [previewSolid, setPreviewSolid] = useState(false);

  return (
    <section id="stand-plus" className="dossier-section stand-plus-band">
      <div className="dossier-container">
        <div className="stand-plus-grid">
          <div className="stand-plus-copy">
            <div className="plus-eyebrow">
              <Sparkles size={14} />
              <span>NEXT-GENERATION MPTM EDITION // $149.99 MSRP</span>
            </div>
            <h2 className="plus-title">Experience the Pinnacle of Adaptability: STAND+</h2>
            <p className="plus-lead">
              Engineered for innovators and early adopters looking for cutting-edge hardware. Crafted from{' '}
              <strong>liquid-solid state transitional MPTM metals</strong>, the STAND+ can be sculpted into
              any imaginable form while in its liquid state and solidified rigid at the touch of a button.
            </p>

            <div className="plus-power-notice">
              <Zap size={16} />
              <div>
                <strong>Electrical Power Requirement</strong>
                <p>
                  While STAND+ requires access to electricity via its magnetic induction power base to
                  drive liquid-solid phase transitions, it delivers unprecedented on-demand shape molding
                  tailored to your exact desires.
                </p>
              </div>
            </div>

            <div className="plus-actions">
              <button
                type="button"
                className="btn-primary-mono"
                onClick={() => onLaunchStandPlusIn3D(previewSolid)}
              >
                <span>Experience STAND+ in 3D Lab</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>

          <div className="plus-state-comparator">
            <div className="panel-micro-header">
              <span>MPTM PHASE-STATE SIMULATOR</span>
              <span>{previewSolid ? 'SOLIDIFIED LOCK' : 'LIQUID SCULPTING'}</span>
            </div>

            <div className="plus-state-buttons">
              <button
                type="button"
                className={`plus-state-btn ${!previewSolid ? 'active' : ''}`}
                onClick={() => setPreviewSolid(false)}
              >
                <Sparkles size={14} />
                <span>Liquid Forming State</span>
              </button>
              <button
                type="button"
                className={`plus-state-btn ${previewSolid ? 'active' : ''}`}
                onClick={() => setPreviewSolid(true)}
              >
                <Zap size={14} />
                <span>Solidified Button Lock</span>
              </button>
            </div>

            <div className="plus-visual-frame">
              <svg viewBox="0 0 320 200" className="plus-svg" aria-hidden="true">
                {/* Electric Base */}
                <rect
                  x="100"
                  y="164"
                  width="120"
                  height="16"
                  rx="4"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <line x1="120" y1="164" x2="200" y2="164" stroke="#ffffff" strokeWidth={previewSolid ? 2.5 : 1.4} strokeOpacity={previewSolid ? 1 : 0.45} />

                {/* Morphing Spine Path */}
                <path
                  d={
                    previewSolid
                      ? 'M 160 164 L 160 118 L 122 82 L 178 44 L 160 24'
                      : 'M 160 164 C 160 120, 108 110, 126 74 C 142 42, 198 56, 174 24'
                  }
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {!previewSolid && (
                  <path
                    d="M 160 164 C 160 120, 108 110, 126 74 C 142 42, 198 56, 174 24"
                    fill="none"
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="18"
                    strokeLinecap="round"
                  />
                )}
              </svg>

              <div className="plus-state-caption">
                {previewSolid ? (
                  <p>
                    <strong>SOLID STATE ACTIVE:</strong> Molecular MPTM matrix locks instantaneously into a
                    high-rigidity load-bearing support frame.
                  </p>
                ) : (
                  <p>
                    <strong>LIQUID STATE ACTIVE:</strong> Pliable MPTM alloy flows seamlessly to wrap custom
                    mounts, irregular tools, or awkward angles before locking.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
