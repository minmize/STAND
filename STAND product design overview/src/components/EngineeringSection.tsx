import React from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import {
  CameraPresetId,
  ENGINEERING_PILLARS,
  EngineeringPillar,
} from '../data/componentsData';

interface EngineeringSectionProps {
  onInspectIn3D: (opts: {
    preset: CameraPresetId;
    componentId?: string;
    explode?: number;
    fold?: number;
  }) => void;
}

const PillarDiagram: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'alloy':
      return (
        <svg viewBox="0 0 180 76" className="pillar-svg" aria-hidden="true">
          <rect x="20" y="16" width="140" height="44" rx="2" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          <rect x="30" y="24" width="120" height="28" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" />
          <line x1="30" y1="38" x2="150" y2="38" stroke="rgba(255,255,255,0.45)" strokeDasharray="4 3" />
          <circle cx="48" cy="38" r="5" fill="#ffffff" />
          <circle cx="132" cy="38" r="5" fill="#ffffff" />
        </svg>
      );
    case 'kinematics':
      return (
        <svg viewBox="0 0 180 76" className="pillar-svg" aria-hidden="true">
          <circle cx="90" cy="38" r="24" fill="none" stroke="rgba(255,255,255,0.3)" strokeDasharray="3 3" />
          <path d="M 60 54 A 34 34 0 0 1 120 22" fill="none" stroke="#ffffff" strokeWidth="1.6" />
          <line x1="90" y1="38" x2="122" y2="20" stroke="#ffffff" strokeWidth="1.8" />
          <circle cx="90" cy="38" r="5" fill="#ffffff" />
          <circle cx="122" cy="20" r="3.5" fill="#ffffff" />
        </svg>
      );
    case 'stress-tested':
      return (
        <svg viewBox="0 0 180 76" className="pillar-svg" aria-hidden="true">
          <circle cx="90" cy="38" r="22" fill="none" stroke="#ffffff" strokeWidth="1.4" />
          <circle cx="90" cy="38" r="10" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 90 + Math.cos(rad) * 18;
            const y1 = 38 + Math.sin(rad) * 18;
            const x2 = 90 + Math.cos(rad) * 26;
            const y2 = 38 + Math.sin(rad) * 26;
            return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffffff" strokeWidth="1.5" />;
          })}
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 76" className="pillar-svg" aria-hidden="true">
          <rect x="74" y="12" width="14" height="52" fill="none" stroke="#ffffff" strokeWidth="1.4" />
          <rect x="92" y="18" width="12" height="46" fill="rgba(255,255,255,0.16)" stroke="#ffffff" strokeWidth="1.4" />
          <path d="M 116 20 C 128 20, 128 38, 114 44" fill="none" stroke="rgba(255,255,255,0.6)" strokeDasharray="3 3" />
        </svg>
      );
  }
};

export const EngineeringSection: React.FC<EngineeringSectionProps> = ({ onInspectIn3D }) => {
  const handlePillarClick = (pillar: EngineeringPillar) => {
    if (pillar.targetFold !== undefined) {
      onInspectIn3D({
        preset: pillar.targetPreset,
        fold: pillar.targetFold,
        explode: 0,
      });
      return;
    }
    onInspectIn3D({
      preset: pillar.targetPreset,
      componentId: pillar.targetComponentId,
      explode: pillar.id === 'alloy' ? 0.85 : 0.3,
      fold: 0,
    });
  };

  return (
    <section id="engineering" className="dossier-section">
      <div className="dossier-container">
        <div className="manifesto-banner">
          <div className="manifesto-tag">
            <ShieldCheck size={15} />
            <span>OFFICIAL ENGINEERING DOSSIER</span>
          </div>
          <div className="manifesto-grid">
            <h2 className="manifesto-heading">
              Stop cluttering your home with cheap, single-use gadgets built to fail in a month.
            </h2>
            <p className="manifesto-copy">
              Meet <strong>The STAND</strong>—a multi-purpose, modular personal assistant built for the modern
              world and engineered to be the long-term solution to everyday challenges. Whether you need an
              extra pair of hands to hold an object in an awkward position or a reliable mount on the go,
              The STAND adapts to your changing needs with applications limited only by your creativity.
            </p>
          </div>
        </div>

        <div className="section-header">
          <span className="section-code">SECTION 01 // CORE ARCHITECTURE</span>
          <h2 className="section-title">Engineered for Strength, Flexibility, and Portability</h2>
        </div>

        <div className="pillars-grid">
          {ENGINEERING_PILLARS.map((pillar) => (
            <article key={pillar.id} className="pillar-card">
              <div className="pillar-top">
                <span className="pillar-code">{pillar.code}</span>
                <span className="pillar-metric">{pillar.metricValue}</span>
              </div>

              <PillarDiagram id={pillar.id} />

              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-sub">{pillar.subtitle}</p>
              <p className="pillar-desc">{pillar.description}</p>

              <button
                type="button"
                className="pillar-action"
                onClick={() => handlePillarClick(pillar)}
              >
                <span>{pillar.actionLabel}</span>
                <ArrowUpRight size={14} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
