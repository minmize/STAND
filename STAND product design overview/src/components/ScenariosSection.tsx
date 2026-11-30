import React, { useState } from 'react';
import { Briefcase, Camera, Hammer } from 'lucide-react';
import { SCENARIOS, ScenarioSpec } from '../data/componentsData';

export const ScenariosSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ScenarioSpec['id']>('diy');

  const current = SCENARIOS.find((s) => s.id === activeTab) ?? SCENARIOS[0];

  const getIcon = (id: ScenarioSpec['id']) => {
    if (id === 'diy') return <Hammer size={15} />;
    if (id === 'mobile') return <Briefcase size={15} />;
    return <Camera size={15} />;
  };

  return (
    <section id="scenarios" className="dossier-section">
      <div className="dossier-container">
        <div className="section-header">
          <span className="section-code">SECTION 03 // FIELD APPLICATIONS</span>
          <h2 className="section-title">Built for Every Scenario and Lifestyle</h2>
          <p className="section-lead">
            From holding up lighting or propping up a bed frame while you drive screws in, to serving as a
            coat hanger, wall support, or hands-free phone stand—The STAND handles every environment with ease.
          </p>
        </div>

        <div className="scenario-tabs" role="tablist" aria-label="User scenarios">
          {SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={activeTab === sc.id}
              className={`scenario-tab ${activeTab === sc.id ? 'active' : ''}`}
              onClick={() => setActiveTab(sc.id)}
            >
              {getIcon(sc.id)}
              <span>{sc.tabLabel}</span>
            </button>
          ))}
        </div>

        <div className="scenario-stage">
          <div className="scenario-intro">
            <span className="scenario-audience">{current.audience}</span>
            <h3 className="scenario-headline">{current.headline}</h3>
            <p className="scenario-summary">{current.summary}</p>
            <div className="scenario-rec">
              <span className="rec-label">RECOMMENDED LOADOUT</span>
              <span className="rec-value">{current.recommendedConfig}</span>
            </div>
          </div>

          <div className="scenario-cases">
            {current.useCases.map((uc, idx) => (
              <div key={uc.title} className="scenario-case-card">
                <span className="case-index">0{idx + 1}</span>
                <h4>{uc.title}</h4>
                <p>{uc.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
