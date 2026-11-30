import React from 'react';
import { EditionMode } from '../data/componentsData';
import { Layers, Sparkles } from 'lucide-react';

interface NavbarProps {
  edition: EditionMode;
  onEditionChange: (edition: EditionMode) => void;
  onNavigateSection: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  edition,
  onEditionChange,
  onNavigateSection,
}) => {
  return (
    <header className="top-nav">
      <div className="top-nav-inner">
        <a
          href="#viewport-3d"
          className="brand-lockup"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('viewport-3d');
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark-inner" />
          </span>
          <span className="brand-text">
            <span className="brand-name">THE STAND</span>
            <span className="brand-sub">SPEC // REV 4.0</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary sections">
          <button
            type="button"
            className="nav-link"
            onClick={() => onNavigateSection('viewport-3d')}
          >
            3D Inspector
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => onNavigateSection('engineering')}
          >
            Engineering
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => onNavigateSection('modularity')}
          >
            4-Sided Bar
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => onNavigateSection('scenarios')}
          >
            Scenarios
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => onNavigateSection('stand-plus')}
          >
            STAND+
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => onNavigateSection('kits')}
          >
            Kits
          </button>
        </nav>

        <div className="nav-actions">
          <div className="edition-pill-group" role="group" aria-label="Model edition">
            <button
              type="button"
              className={`edition-pill ${edition === 'stand' ? 'active' : ''}`}
              onClick={() => onEditionChange('stand')}
            >
              <Layers size={13} />
              <span>THE STAND</span>
            </button>
            <button
              type="button"
              className={`edition-pill ${edition === 'stand-plus' ? 'active' : ''}`}
              onClick={() => onEditionChange('stand-plus')}
            >
              <Sparkles size={13} />
              <span>STAND+</span>
            </button>
          </div>
          <button
            type="button"
            className="nav-cta"
            onClick={() => onNavigateSection('kits')}
          >
            Choose Kit
          </button>
        </div>
      </div>
    </header>
  );
};
