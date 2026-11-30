import React, { useState } from 'react';
import { ArrowUpRight, Compass, Layers, Wrench } from 'lucide-react';
import { CameraPresetId, FOUR_SIDES_SPEC } from '../data/componentsData';

interface ModularitySectionProps {
  onInspectIn3D: (opts: {
    preset: CameraPresetId;
    componentId?: string;
    explode?: number;
    fold?: number;
  }) => void;
}

type SegmentFinish = 'ceramic-white' | 'raw-alloy' | 'matte-obsidian';
type FaceOption = 'Slide-In Rail' | 'Screw Side' | 'Flat Suction' | 'Nail Capture';

export const ModularitySection: React.FC<ModularitySectionProps> = ({ onInspectIn3D }) => {
  const [selectedFaceId, setSelectedFaceId] = useState<string>('slide');

  // Custom segment designer state
  const [segmentLengthMm, setSegmentLengthMm] = useState<number>(250);
  const [segmentFinish, setSegmentFinish] = useState<SegmentFinish>('ceramic-white');
  const [sideAssignments, setSideAssignments] = useState<
    [FaceOption, FaceOption, FaceOption, FaceOption]
  >(['Slide-In Rail', 'Screw Side', 'Flat Suction', 'Nail Capture']);

  const activeSide =
    FOUR_SIDES_SPEC.find((s) => s.id === selectedFaceId) ?? FOUR_SIDES_SPEC[0];

  const finishLabelMap: Record<SegmentFinish, { name: string; code: string; fill: string }> = {
    'ceramic-white': { name: 'Ceramic White Anodized', code: 'CW', fill: '#eef1f6' },
    'raw-alloy': { name: 'Brushed Steel-Aluminum', code: 'AL', fill: '#b8c0cc' },
    'matte-obsidian': { name: 'Matte Obsidian Alloy', code: 'OB', fill: '#222630' },
  };

  const faceOptions: FaceOption[] = [
    'Slide-In Rail',
    'Screw Side',
    'Flat Suction',
    'Nail Capture',
  ];

  const updateSide = (idx: number, nextVal: FaceOption) => {
    setSideAssignments((prev) => {
      const copy: [FaceOption, FaceOption, FaceOption, FaceOption] = [...prev] as [
        FaceOption,
        FaceOption,
        FaceOption,
        FaceOption,
      ];
      copy[idx] = nextVal;
      return copy;
    });
  };

  const customSku = `STND-${segmentLengthMm}-${finishLabelMap[segmentFinish].code}-${sideAssignments
    .map((s) => s[0])
    .join('')}`;

  return (
    <section id="modularity" className="dossier-section alt-surface">
      <div className="dossier-container">
        <div className="section-header">
          <span className="section-code">SECTION 02 // INFINITE MODULARITY</span>
          <h2 className="section-title">
            Four-Sided Attachment Utility & Multi-Surface Architecture
          </h2>
          <p className="section-lead">
            Unlike rigid products that become obsolete the moment your needs change, The STAND is fully
            modular—add or remove sections, swap 3-pronged hubs, and configure all four faces of every bar.
          </p>
        </div>

        {/* Interactive 4-Sided Cross Section Inspector */}
        <div className="four-sides-panel">
          <div className="cross-section-box">
            <div className="panel-micro-header">
              <span>BAR CROSS-SECTION // SELECT A WALL</span>
              <span className="micro-dim">48 × 48 mm</span>
            </div>

            <svg
              viewBox="0 0 360 360"
              className="cross-section-svg"
              role="img"
              aria-label="Interactive four-sided bar cross section"
            >
              {/* Subtle reference axes */}
              <line x1="180" y1="20" x2="180" y2="340" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
              <line x1="20" y1="180" x2="340" y2="180" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />

              {/* Center Alloy Core */}
              <polygon
                points="154,132 206,132 228,154 228,206 206,228 154,228 132,206 132,154"
                fill="rgba(255,255,255,0.06)"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1.2"
              />
              <circle cx="180" cy="180" r="24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
              <text x="180" y="177" textAnchor="middle" fill="#9ea3ae" fontSize="9" fontFamily="JetBrains Mono">
                ALLOY
              </text>
              <text x="180" y="190" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="JetBrains Mono">
                SPINE
              </text>

              {/* SIDE C (TOP / REAR -Z): Flat Suction Side */}
              <g
                className={`svg-face-group ${selectedFaceId === 'flat' ? 'active' : ''}`}
                onClick={() => setSelectedFaceId('flat')}
              >
                <rect x="92" y="68" width="176" height="32" rx="2" />
                <text x="180" y="54" textAnchor="middle" className="svg-face-label">
                  SIDE C · FLAT SUCTION
                </text>
              </g>

              {/* SIDE A (BOTTOM / FRONT +Z): Slide-In Rail */}
              <g
                className={`svg-face-group ${selectedFaceId === 'slide' ? 'active' : ''}`}
                onClick={() => setSelectedFaceId('slide')}
              >
                <path d="M 92 260 L 142 260 L 142 276 L 154 276 L 154 260 L 206 260 L 206 276 L 218 276 L 218 260 L 268 260 L 268 292 L 92 292 Z" />
                <text x="180" y="316" textAnchor="middle" className="svg-face-label">
                  SIDE A · SLIDE-IN RAIL
                </text>
              </g>

              {/* SIDE D (LEFT -X): Nail-Bending Side */}
              <g
                className={`svg-face-group ${selectedFaceId === 'nail' ? 'active' : ''}`}
                onClick={() => setSelectedFaceId('nail')}
              >
                <path d="M 68 92 L 100 92 L 100 268 L 68 268 L 68 205 L 82 190 L 68 170 Z" />
                <text
                  x="44"
                  y="180"
                  textAnchor="middle"
                  transform="rotate(-90 44 180)"
                  className="svg-face-label"
                >
                  SIDE D · NAIL BEND
                </text>
              </g>

              {/* SIDE B (RIGHT +X): Screw Side */}
              <g
                className={`svg-face-group ${selectedFaceId === 'screw' ? 'active' : ''}`}
                onClick={() => setSelectedFaceId('screw')}
              >
                <rect x="260" y="92" width="32" height="176" rx="2" />
                <circle cx="276" cy="180" r="8" fill="#050507" stroke="currentColor" strokeWidth="1.4" />
                <text
                  x="316"
                  y="180"
                  textAnchor="middle"
                  transform="rotate(90 316 180)"
                  className="svg-face-label"
                >
                  SIDE B · SCREW BOSS
                </text>
              </g>
            </svg>
          </div>

          <div className="face-detail-box">
            <div className="face-tabs" role="tablist" aria-label="Bar sides">
              {FOUR_SIDES_SPEC.map((face) => (
                <button
                  key={face.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedFaceId === face.id}
                  className={`face-tab ${selectedFaceId === face.id ? 'active' : ''}`}
                  onClick={() => setSelectedFaceId(face.id)}
                >
                  <span className="face-tab-code">{face.sideLabel}</span>
                  <span>{face.title.replace(' Side', '')}</span>
                </button>
              ))}
            </div>

            <div className="face-detail-body">
              <div className="face-detail-meta">
                <span>{activeSide.sideLabel}</span>
                <span>{activeSide.orientation}</span>
              </div>
              <h3 className="face-detail-title">{activeSide.title}</h3>
              <p className="face-detail-summary">{activeSide.summary}</p>
              <p className="face-detail-rationale">{activeSide.rationale}</p>

              <div className="face-examples">
                {activeSide.examples.map((ex) => (
                  <span key={ex} className="face-example-pill">
                    {ex}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="btn-primary-mono"
                onClick={() =>
                  onInspectIn3D({
                    preset: 'four-sides',
                    componentId: activeSide.componentId,
                    explode: 0.72,
                    fold: 0,
                  })
                }
              >
                <span>Inspect {activeSide.sideLabel} in 3D</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Dual 3-Pronged & Multi-Surface Mounting Cards */}
        <div className="sub-feature-grid">
          <div className="sub-feature-card">
            <div className="sub-feature-icon">
              <Layers size={18} />
            </div>
            <h3>Dual 3-Pronged Attachment System</h3>
            <p>
              Both ends feature a symmetrical 3-pronged attachment interface engineered to lock both
              screwable and slide-able modular accessories. Swap phone clamps, lights, or coat hooks at
              either terminal without tools.
            </p>
            <button
              type="button"
              className="text-action-btn"
              onClick={() =>
                onInspectIn3D({
                  preset: 'iso',
                  componentId: 'upper-3prong',
                  explode: 0.6,
                })
              }
            >
              Inspect 3-Prong Hubs in 3D <ArrowUpRight size={13} />
            </button>
          </div>

          <div className="sub-feature-card">
            <div className="sub-feature-icon">
              <Compass size={18} />
            </div>
            <h3>Multi-Surface Mounting Anywhere</h3>
            <p>
              Operates on a folding tripod attachment system with vacuum suction cups ideal for metallic
              surfaces, laminated materials, and lacquered wood. For painted or rougher surfaces, every kit
              includes double-sided mounting tape and reusable putty so you are never stuck.
            </p>
            <button
              type="button"
              className="text-action-btn"
              onClick={() =>
                onInspectIn3D({
                  preset: 'tripod',
                  componentId: 'tripod-mounts',
                  explode: 0.78,
                })
              }
            >
              Inspect Suction & Rough-Surface Kit <ArrowUpRight size={13} />
            </button>
          </div>
        </div>

        {/* Custom Segment Designer Preview */}
        <div className="custom-designer-card">
          <div className="designer-left">
            <div className="designer-eyebrow">
              <Wrench size={14} />
              <span>BESPOKE HARDWARE // CUSTOM SEGMENT STUDIO</span>
            </div>
            <h3>Design Your Own Custom Segments</h3>
            <p className="designer-desc">
              Configure custom bar lengths, per-wall attachment utilities, and anodized color styling via
              our dedicated custom segment configurator—ensuring your STAND evolves alongside every new
              project.
            </p>

            <div className="designer-controls">
              <div className="designer-field">
                <div className="designer-field-head">
                  <label htmlFor="custom-length">Segment Length</label>
                  <span className="mono-val">{segmentLengthMm} mm</span>
                </div>
                <input
                  id="custom-length"
                  type="range"
                  min={150}
                  max={400}
                  step={50}
                  value={segmentLengthMm}
                  onChange={(e) => setSegmentLengthMm(Number(e.target.value))}
                  className="explode-range full"
                />
              </div>

              <div className="designer-field">
                <span className="designer-label">Finish Styling</span>
                <div className="finish-pills">
                  {(Object.keys(finishLabelMap) as SegmentFinish[]).map((fk) => (
                    <button
                      key={fk}
                      type="button"
                      className={`finish-pill ${segmentFinish === fk ? 'active' : ''}`}
                      onClick={() => setSegmentFinish(fk)}
                    >
                      <span
                        className="finish-swatch"
                        style={{ backgroundColor: finishLabelMap[fk].fill }}
                      />
                      <span>{finishLabelMap[fk].name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="designer-sides-grid">
                {[0, 1, 2, 3].map((idx) => (
                  <label key={idx} className="designer-select-wrap">
                    <span>WALL {idx + 1}</span>
                    <select
                      value={sideAssignments[idx]}
                      onChange={(e) => updateSide(idx, e.target.value as FaceOption)}
                    >
                      {faceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="designer-preview">
            <div className="panel-micro-header">
              <span>LIVE SEGMENT BLUEPRINT</span>
              <span>{customSku}</span>
            </div>

            <svg viewBox="0 0 300 220" className="designer-svg" aria-hidden="true">
              {/* Isometric custom segment preview */}
              <rect
                x={150 - (segmentLengthMm / 400) * 95}
                y="72"
                width={(segmentLengthMm / 400) * 190}
                height="58"
                rx="3"
                fill={finishLabelMap[segmentFinish].fill}
                fillOpacity={segmentFinish === 'matte-obsidian' ? 0.9 : 0.16}
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              {/* End 3-prong collar markers */}
              <rect
                x={150 - (segmentLengthMm / 400) * 95 - 10}
                y="78"
                width="10"
                height="46"
                fill="none"
                stroke="rgba(255,255,255,0.65)"
              />
              <rect
                x={150 + (segmentLengthMm / 400) * 95}
                y="78"
                width="10"
                height="46"
                fill="none"
                stroke="rgba(255,255,255,0.65)"
              />
              {/* Dimension line */}
              <line
                x1={150 - (segmentLengthMm / 400) * 95}
                y1="152"
                x2={150 + (segmentLengthMm / 400) * 95}
                y2="152"
                stroke="rgba(255,255,255,0.45)"
              />
              <text
                x="150"
                y="170"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="11"
                fontFamily="JetBrains Mono"
              >
                LENGTH: {segmentLengthMm} mm · 48×48 mm
              </text>
              <text
                x="150"
                y="196"
                textAnchor="middle"
                fill="#9ea3ae"
                fontSize="9"
                fontFamily="JetBrains Mono"
              >
                {sideAssignments.join(' / ')}
              </text>
            </svg>

            <div className="designer-summary-footer">
              <span>SPEC ID: {customSku}</span>
              <span>3-PRONG INTERLOCK READY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
