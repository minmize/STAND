import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Expand,
  FolderClosed,
  Layers,
  ListTree,
  Minimize2,
  MousePointerClick,
  RotateCcw,
  RotateCw,
  SlidersHorizontal,
  Sparkles,
  X,
  Zap,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  CameraPresetId,
  ComponentDefinition,
  EditionMode,
  STAND_COMPONENTS,
  STAND_PLUS_COMPONENTS,
  StandAccessoryType,
  StandKitId,
} from '../data/componentsData';
import { AnchorProjection, StandSceneController } from '../three/StandSceneController';

export interface Viewport3DProps {
  edition: EditionMode;
  onEditionChange: (edition: EditionMode) => void;
  explode: number;
  onExplodeChange: (value: number) => void;
  fold: number;
  onFoldChange: (value: number) => void;
  sections: 3 | 4;
  onSectionsChange: (sections: 3 | 4) => void;
  accessory: StandAccessoryType;
  onAccessoryChange: (acc: StandAccessoryType) => void;
  kit: StandKitId;
  onKitChange: (kit: StandKitId) => void;
  solidified: boolean;
  onSolidifiedChange: (solid: boolean) => void;
  isolatedId: string | null;
  onIsolatedIdChange: (id: string | null) => void;
  presetRequest: { preset: CameraPresetId; focusComponentId?: string; nonce: number } | null;
}

export const Viewport3D: React.FC<Viewport3DProps> = ({
  edition,
  onEditionChange,
  explode,
  onExplodeChange,
  fold,
  onFoldChange,
  sections,
  onSectionsChange,
  accessory,
  onAccessoryChange,
  kit,
  onKitChange,
  solidified,
  onSolidifiedChange,
  isolatedId,
  onIsolatedIdChange,
  presetRequest,
}) => {
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<StandSceneController | null>(null);

  // Direct DOM refs for 60fps floating callout positioning & SVG leader lines
  const svgLineRef = useRef<SVGPolylineElement | null>(null);
  const anchorDotRef = useRef<SVGCircleElement | null>(null);
  const anchorPulseRef = useRef<SVGCircleElement | null>(null);
  const tooltipCardRef = useRef<HTMLDivElement | null>(null);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [manifestHoveredId, setManifestHoveredId] = useState<string | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [manifestOpen, setManifestOpen] = useState(true);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [anchorVisible, setAnchorVisible] = useState(false);

  const componentList: ComponentDefinition[] = useMemo(
    () => (edition === 'stand-plus' ? STAND_PLUS_COMPONENTS : STAND_COMPONENTS),
    [edition]
  );

  // Determine active component (3D hover OR manifest hover OR pinned/isolated selection)
  const activeComponentId = hoveredId ?? manifestHoveredId ?? isolatedId;

  const activeComponent = useMemo(() => {
    const found = componentList.find((c) => c.id === activeComponentId) ?? null;
    if (!found || found.id !== 'tripod-mounts' || kit !== 'base') {
      return found;
    }
    // Tailor COMP-12 callout accurately when Base Kit is previewed
    return {
      ...found,
      name: 'Tripod Legs, Mounting Tape & Reusable Putty',
      whatItIs:
        'Three folding alloy tripod legs paired with Base Kit double-sided mounting tape pads and reusable mounting putty for painted, textured, or rougher walls (Pro Kit adds 3x vacuum suction cups).',
      specs: [
        { label: 'INCLUDED MOUNTS', value: 'Tape + Reusable Putty' },
        { label: 'PRO UPGRADE', value: 'Adds 3x Suction Cups' },
        { label: 'STOWAGE', value: 'Folds Upward Along Spine' },
      ],
    };
  }, [componentList, activeComponentId, kit]);

  const isPinned = Boolean(isolatedId && activeComponentId === isolatedId && !hoveredId && !manifestHoveredId);

  // Latest callbacks ref so WebGL controller never goes stale
  const isolatedRef = useRef(isolatedId);
  isolatedRef.current = isolatedId;
  const manifestOpenRef = useRef(manifestOpen);
  manifestOpenRef.current = manifestOpen;
  const lockedSideRef = useRef<{ componentId: string | null; placeOnLeft: boolean }>({
    componentId: null,
    placeOnLeft: true,
  });
  const lastAnchorRef = useRef<{ componentId: string | null; x: number; y: number }>({
    componentId: null,
    x: -999,
    y: -999,
  });

  const updateTooltipPosition = (proj: AnchorProjection) => {
    const card = tooltipCardRef.current;
    const poly = svgLineRef.current;
    const dot = anchorDotRef.current;
    const pulse = anchorPulseRef.current;

    if (!proj.visible || !proj.componentId) {
      lockedSideRef.current.componentId = null;
      lastAnchorRef.current.componentId = null;
      setAnchorVisible((prev) => (prev ? false : prev));
      return;
    }

    setAnchorVisible((prev) => (prev ? prev : true));

    if (!card || !poly || !dot || !pulse) return;

    const w = proj.width;
    const h = proj.height;
    const ax = Math.max(24, Math.min(w - 24, proj.x));
    const ay = Math.max(84, Math.min(h - 90, proj.y));

    const last = lastAnchorRef.current;
    if (
      last.componentId === proj.componentId &&
      Math.hypot(ax - last.x, ay - last.y) < 0.75
    ) {
      return;
    }
    lastAnchorRef.current = { componentId: proj.componentId, x: ax, y: ay };

    const cardWidth = Math.min(340, Math.max(260, w * 0.28));
    const cardHeight = card.offsetHeight || 220;
    const minLeft = 24;
    const maxRightEdge = manifestOpenRef.current && w > 1080 ? w - 310 : w - 24;
    const maxRight = maxRightEdge - cardWidth;

    // Lock tooltip side per component so centered parts never oscillate left/right
    if (lockedSideRef.current.componentId !== proj.componentId) {
      const leftSpace = ax - minLeft;
      const rightSpace = maxRightEdge - ax;
      lockedSideRef.current = {
        componentId: proj.componentId,
        placeOnLeft: leftSpace >= rightSpace,
      };
    } else if (ax < w * 0.3) {
      lockedSideRef.current.placeOnLeft = false;
    } else if (ax > w * 0.7) {
      lockedSideRef.current.placeOnLeft = true;
    }

    const placeOnLeft = lockedSideRef.current.placeOnLeft;
    const rawCardX = placeOnLeft ? ax - cardWidth - 58 : ax + 58;
    const clampedX = Math.max(minLeft, Math.min(Math.max(minLeft, maxRight), rawCardX));

    const minTop = 92;
    const maxTop = Math.max(minTop, h - cardHeight - 96);
    const clampedY = Math.max(minTop, Math.min(maxTop, ay - cardHeight * 0.44));

    card.style.transform = `translate3d(${Math.round(clampedX)}px, ${Math.round(clampedY)}px, 0)`;

    const connectX = placeOnLeft ? clampedX + cardWidth : clampedX;
    const connectY = clampedY + 34;
    const elbowX = placeOnLeft ? Math.max(connectX + 18, ax - 24) : Math.min(connectX - 18, ax + 24);

    poly.setAttribute('points', `${ax},${ay} ${elbowX},${connectY} ${connectX},${connectY}`);
    dot.setAttribute('cx', String(ax));
    dot.setAttribute('cy', String(ay));
    pulse.setAttribute('cx', String(ax));
    pulse.setAttribute('cy', String(ay));
  };

  // Mount WebGL controller once
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const controller = new StandSceneController(
      host,
      {
        edition,
        explode,
        fold,
        sections,
        accessory,
        kit,
        solidified,
        autoRotate,
        hoveredId: null,
        isolatedId,
      },
      {
        onHoverChange: (id) => {
          setHoveredId(id);
        },
        onSelectComponent: (id) => {
          if (!id) {
            onIsolatedIdChange(null);
            return;
          }
          const next = isolatedRef.current === id ? null : id;
          onIsolatedIdChange(next);
          if (next) {
            controller.focusComponent(next);
          }
        },
        onAnchorFrame: (proj) => {
          updateTooltipPosition(proj);
        },
        onWebGLError: (msg) => setWebglError(msg),
      }
    );

    controllerRef.current = controller;

    return () => {
      controller.dispose();
      controllerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Push reactive state into Three.js controller
  useEffect(() => {
    controllerRef.current?.updateState({
      edition,
      explode,
      fold,
      sections,
      accessory,
      kit,
      solidified,
      autoRotate,
      hoveredId: hoveredId ?? manifestHoveredId,
      isolatedId,
    });
  }, [
    edition,
    explode,
    fold,
    sections,
    accessory,
    kit,
    solidified,
    autoRotate,
    hoveredId,
    manifestHoveredId,
    isolatedId,
  ]);

  // Handle external camera preset / deep-link focus triggers
  useEffect(() => {
    if (!presetRequest || !controllerRef.current) return;
    if (presetRequest.focusComponentId) {
      controllerRef.current.focusComponent(presetRequest.focusComponentId);
    } else {
      controllerRef.current.setCameraPreset(presetRequest.preset);
    }
  }, [presetRequest]);

  // ESC exits isolation cleanly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isolatedId) {
        onIsolatedIdChange(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isolatedId, onIsolatedIdChange]);

  const handleSelectManifestItem = (compId: string) => {
    if (isolatedId === compId) {
      onIsolatedIdChange(null);
      return;
    }
    onIsolatedIdChange(compId);
    controllerRef.current?.focusComponent(compId);
  };

  const handleStepComponent = (dir: -1 | 1) => {
    const currentIdx = componentList.findIndex((c) => c.id === isolatedId);
    const nextIdx =
      currentIdx === -1
        ? 0
        : (currentIdx + dir + componentList.length) % componentList.length;
    const nextComp = componentList[nextIdx];
    if (nextComp) {
      onIsolatedIdChange(nextComp.id);
      controllerRef.current?.focusComponent(nextComp.id);
    }
  };

  const setAssembledMode = () => {
    onExplodeChange(0);
    onFoldChange(0);
    onIsolatedIdChange(null);
    controllerRef.current?.setCameraPreset('iso', 0);
  };

  const setSplitApartMode = () => {
    onFoldChange(0);
    onExplodeChange(1);
    controllerRef.current?.setCameraPreset('iso', 1);
  };

  const setFoldedMode = () => {
    onExplodeChange(0);
    onFoldChange(1);
    onIsolatedIdChange(null);
    controllerRef.current?.setCameraPreset('folded', 0);
  };

  const isSplitMode = explode > 0.5;
  const isFoldMode = fold > 0.5;

  return (
    <section id="viewport-3d" className="viewport-section" aria-label="Interactive 3D Product Lab">
      <div className="viewport-stage">
        {/* Three.js Canvas Mount */}
        <div ref={canvasHostRef} className="webgl-canvas-host" />

        {/* Subtle Architectural Grid Corner Brackets */}
        <div className="hud-corner hud-corner-tl" aria-hidden="true" />
        <div className="hud-corner hud-corner-tr" aria-hidden="true" />
        <div className="hud-corner hud-corner-bl" aria-hidden="true" />
        <div className="hud-corner hud-corner-br" aria-hidden="true" />

        {webglError && (
          <div className="webgl-fallback">
            <h3>Interactive 3D Viewport Unavailable</h3>
            <p>{webglError}</p>
          </div>
        )}

        {/* TOP-LEFT DOSSIER TITLE */}
        <div className="hud-top-left">
          <div className="hud-eyebrow">
            <span className="status-dot" />
            <span>
              {edition === 'stand-plus'
                ? 'STAND+ // MPTM LIQUID-SOLID EDITION'
                : 'THE STAND // MODULAR PERSONAL ASSISTANT'}
            </span>
          </div>
          <h1 className="hud-title">
            {edition === 'stand-plus'
              ? 'Pinnacle Phase-Transition Adaptability.'
              : 'Always There to Support You When You Need It Most.'}
          </h1>
          <p className="hud-subtitle">
            {edition === 'stand-plus'
              ? 'Crafted from liquid-solid transitional MPTM metal—shape freely, solidify at a touch. Requires access to electricity.'
              : 'Engineered from lightweight aluminum & steel alloy to replace disposable single-use gadgets for life.'}
          </p>
          <div className="hud-cues">
            <span>
              <RotateCw size={12} /> Drag to Rotate 360°
            </span>
            <span>
              <ZoomIn size={12} /> Scroll to Zoom
            </span>
            <span>
              <MousePointerClick size={12} /> Hover Parts for Specs · Click to Isolate
            </span>
          </div>
        </div>

        {/* TOP-RIGHT MODE & KINEMATIC CONTROLS */}
        <div className="hud-top-right">
          <div className="hud-control-row">
            <button
              type="button"
              className={`hud-btn ${edition === 'stand' ? 'active' : ''}`}
              onClick={() => onEditionChange('stand')}
            >
              <Layers size={13} />
              <span>THE STAND</span>
            </button>
            <button
              type="button"
              className={`hud-btn ${edition === 'stand-plus' ? 'active' : ''}`}
              onClick={() => onEditionChange('stand-plus')}
            >
              <Sparkles size={13} />
              <span>STAND+ ($149.99)</span>
            </button>
          </div>

          {edition === 'stand' ? (
            <>
              <div className="hud-control-row">
                <button
                  type="button"
                  className={`hud-btn ${!isSplitMode && !isFoldMode ? 'active' : ''}`}
                  onClick={setAssembledMode}
                >
                  <Minimize2 size={13} />
                  <span>Assembled</span>
                </button>
                <button
                  type="button"
                  className={`hud-btn ${isSplitMode ? 'active' : ''}`}
                  onClick={setSplitApartMode}
                >
                  <Expand size={13} />
                  <span>Split Apart</span>
                </button>
                <button
                  type="button"
                  className={`hud-btn ${isFoldMode ? 'active' : ''}`}
                  onClick={setFoldedMode}
                >
                  <FolderClosed size={13} />
                  <span>Folded</span>
                </button>
              </div>

              <div className="hud-control-row compact">
                <div className="hud-segmented">
                  <button
                    type="button"
                    className={`hud-seg-btn ${sections === 3 ? 'active' : ''}`}
                    onClick={() => onSectionsChange(3)}
                    title="3-Section Compact Configuration"
                  >
                    3-SEC
                  </button>
                  <button
                    type="button"
                    className={`hud-seg-btn ${sections === 4 ? 'active' : ''}`}
                    onClick={() => onSectionsChange(4)}
                    title="4-Section Extended Configuration"
                  >
                    4-SEC
                  </button>
                </div>

                <div className="hud-segmented">
                  <button
                    type="button"
                    className={`hud-seg-btn ${accessory === 'clamp' ? 'active' : ''}`}
                    onClick={() => {
                      if (kit === 'base') onKitChange('pro');
                      onAccessoryChange('clamp');
                    }}
                  >
                    PHONE CLAMP
                  </button>
                  <button
                    type="button"
                    className={`hud-seg-btn ${accessory === 'hook' ? 'active' : ''}`}
                    onClick={() => {
                      if (kit === 'base') onKitChange('pro');
                      onAccessoryChange('hook');
                    }}
                  >
                    HANGER HOOK
                  </button>
                </div>

                <div className="hud-segmented">
                  <button
                    type="button"
                    className={`hud-seg-btn ${kit === 'base' ? 'active' : ''}`}
                    onClick={() => onKitChange('base')}
                  >
                    BASE KIT
                  </button>
                  <button
                    type="button"
                    className={`hud-seg-btn ${kit !== 'base' ? 'active' : ''}`}
                    onClick={() => onKitChange('pro')}
                  >
                    PRO KIT
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="hud-control-row">
              <button
                type="button"
                className={`hud-btn ${!solidified ? 'active' : ''}`}
                onClick={() => onSolidifiedChange(false)}
              >
                <Sparkles size={13} />
                <span>Liquid Form</span>
              </button>
              <button
                type="button"
                className={`hud-btn ${solidified ? 'active' : ''}`}
                onClick={() => onSolidifiedChange(true)}
              >
                <Zap size={13} />
                <span>Solidify Lock</span>
              </button>
              <button
                type="button"
                className={`hud-btn ${isSplitMode ? 'active' : ''}`}
                onClick={() => {
                  const nextExplode = isSplitMode ? 0 : 1;
                  onExplodeChange(nextExplode);
                  controllerRef.current?.setCameraPreset('iso', nextExplode);
                }}
              >
                <Expand size={13} />
                <span>Split Apart</span>
              </button>
            </div>
          )}
        </div>

        {/* ISOLATE MODE BANNER */}
        {isolatedId && activeComponent && (
          <div className="isolate-banner" role="status">
            <span className="isolate-tag">ISOLATED // {activeComponent.code}</span>
            <span className="isolate-name">{activeComponent.shortName}</span>
            <div className="isolate-nav">
              <button
                type="button"
                className="isolate-icon-btn"
                onClick={() => handleStepComponent(-1)}
                title="Previous Component"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                className="isolate-icon-btn"
                onClick={() => handleStepComponent(1)}
                title="Next Component"
              >
                <ChevronRight size={14} />
              </button>
              <button
                type="button"
                className="isolate-exit-btn"
                onClick={() => onIsolatedIdChange(null)}
              >
                <X size={13} />
                <span>Show All (ESC)</span>
              </button>
            </div>
          </div>
        )}

        {/* RIGHT-SIDE COMPONENT MANIFEST DRAWER */}
        <aside className={`hud-manifest ${manifestOpen ? 'open' : 'collapsed'}`}>
          <button
            type="button"
            className="manifest-toggle"
            onClick={() => setManifestOpen((o) => !o)}
          >
            <ListTree size={14} />
            <span>COMPONENTS ({componentList.length})</span>
            <ChevronRight size={14} className={`manifest-chevron ${manifestOpen ? 'rot' : ''}`} />
          </button>

          {manifestOpen && (
            <div className="manifest-list">
              {componentList.map((comp) => {
                const isSelected = isolatedId === comp.id;
                const isActive = activeComponentId === comp.id;
                const disabledBy3Sec = comp.id === 'section-4-bar' && sections === 3 && edition === 'stand';
                return (
                  <button
                    key={comp.id}
                    type="button"
                    className={`manifest-item ${isActive ? 'hovered' : ''} ${
                      isSelected ? 'selected' : ''
                    } ${disabledBy3Sec ? 'muted' : ''}`}
                    onMouseEnter={() => setManifestHoveredId(comp.id)}
                    onMouseLeave={() => setManifestHoveredId(null)}
                    onClick={() => {
                      if (disabledBy3Sec) {
                        onSectionsChange(4);
                      }
                      handleSelectManifestItem(comp.id);
                    }}
                  >
                    <span className="manifest-code">{comp.code}</span>
                    <span className="manifest-title">{comp.shortName}</span>
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        {/* BOTTOM-CENTER CONTROL CONSOLE */}
        <div className="hud-bottom-bar">
          <div className="explode-slider-wrap">
            <SlidersHorizontal size={14} className="slider-icon" />
            <label htmlFor="split-apart-range" className="slider-label">
              SPLIT APART
            </label>
            <input
              id="split-apart-range"
              type="range"
              min={0}
              max={100}
              value={Math.round(explode * 100)}
              onChange={(e) => {
                const next = Number(e.target.value) / 100;
                if (next > 0.05 && fold > 0) {
                  onFoldChange(0);
                }
                onExplodeChange(next);
              }}
              className="explode-range"
            />
            <span className="slider-readout">{Math.round(explode * 100)}%</span>
          </div>

          {edition === 'stand' && (
            <div className="preset-pills" role="group" aria-label="Camera presets">
              <button
                type="button"
                className="preset-btn"
                onClick={() => controllerRef.current?.setCameraPreset('iso')}
              >
                ISO
              </button>
              <button
                type="button"
                className="preset-btn"
                onClick={() => controllerRef.current?.setCameraPreset('four-sides')}
              >
                4-SIDES
              </button>
              <button
                type="button"
                className="preset-btn"
                onClick={() => controllerRef.current?.setCameraPreset('joints')}
              >
                JOINTS
              </button>
              <button
                type="button"
                className="preset-btn"
                onClick={() => controllerRef.current?.setCameraPreset('tripod')}
              >
                BASE
              </button>
            </div>
          )}

          <div className="camera-actions">
            <button
              type="button"
              className="cam-icon-btn"
              onClick={() => controllerRef.current?.zoomByFactor(0.8)}
              title="Zoom In"
              aria-label="Zoom In"
            >
              <ZoomIn size={15} />
            </button>
            <button
              type="button"
              className="cam-icon-btn"
              onClick={() => controllerRef.current?.zoomByFactor(1.25)}
              title="Zoom Out"
              aria-label="Zoom Out"
            >
              <ZoomOut size={15} />
            </button>
            <button
              type="button"
              className={`cam-icon-btn ${autoRotate ? 'active' : ''}`}
              onClick={() => setAutoRotate((a) => !a)}
              title={autoRotate ? 'Pause Auto-Rotation' : 'Resume Auto-Rotation'}
              aria-label="Toggle Auto-Rotation"
            >
              <RotateCw size={15} />
            </button>
            <button
              type="button"
              className="cam-icon-btn"
              onClick={() => {
                onIsolatedIdChange(null);
                controllerRef.current?.setCameraPreset('reset');
              }}
              title="Reset Camera View"
              aria-label="Reset Camera View"
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        {/* FLOATING 3D CALLOUT TOOLTIP & SVG LEADER LINE */}
        <div
          className={`callout-overlay ${
            activeComponent && anchorVisible ? 'visible' : 'hidden'
          }`}
          aria-live="polite"
        >
          <svg className="callout-svg" width="100%" height="100%">
            <circle ref={anchorPulseRef} className="callout-pulse" r="10" cx="0" cy="0" />
            <polyline ref={svgLineRef} className="callout-leader" points="0,0 0,0 0,0" />
            <circle ref={anchorDotRef} className="callout-dot" r="4" cx="0" cy="0" />
          </svg>

          {activeComponent && (
            <div
              ref={tooltipCardRef}
              className={`callout-card ${isPinned ? 'interactive' : ''}`}
            >
              <div className="callout-header">
                <div className="callout-meta">
                  <span className="callout-code">{activeComponent.code}</span>
                  <span className="callout-cat">{activeComponent.category}</span>
                </div>
                <span className="callout-kit-badge">{activeComponent.kitAvailability}</span>
              </div>

              <h3 className="callout-title">{activeComponent.name}</h3>

              <div className="callout-block">
                <span className="callout-block-label">WHAT IT IS</span>
                <p>{activeComponent.whatItIs}</p>
              </div>

              <div className="callout-block">
                <span className="callout-block-label">WHY IT WAS CHOSEN</span>
                <p>{activeComponent.whyChosen}</p>
              </div>

              <div className="callout-specs">
                {activeComponent.specs.map((sp) => (
                  <div key={sp.label} className="callout-spec-item">
                    <span className="spec-k">{sp.label}</span>
                    <span className="spec-v">{sp.value}</span>
                  </div>
                ))}
              </div>

              <div className="callout-footer-hint">
                <Crosshair size={11} />
                <span>
                  {isPinned
                    ? 'Isolated component locked · Click canvas or ESC to show all'
                    : 'Click component to isolate & lock inspection'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
