import React, { useCallback, useState } from 'react';
import {
  CameraPresetId,
  EditionMode,
  KitSpec,
  StandAccessoryType,
  StandKitId,
} from './data/componentsData';
import { Navbar } from './components/Navbar';
import { Viewport3D } from './components/Viewport3D';
import { EngineeringSection } from './components/EngineeringSection';
import { ModularitySection } from './components/ModularitySection';
import { ScenariosSection } from './components/ScenariosSection';
import { StandPlusSection } from './components/StandPlusSection';
import { KitsSection } from './components/KitsSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [edition, setEdition] = useState<EditionMode>('stand');
  const [explode, setExplode] = useState<number>(0);
  const [fold, setFold] = useState<number>(0);
  const [sections, setSections] = useState<3 | 4>(4);
  const [accessory, setAccessory] = useState<StandAccessoryType>('clamp');
  const [kit, setKit] = useState<StandKitId>('pro');
  const [solidified, setSolidified] = useState<boolean>(false);
  const [isolatedId, setIsolatedId] = useState<string | null>(null);
  const [presetRequest, setPresetRequest] = useState<{
    preset: CameraPresetId;
    focusComponentId?: string;
    nonce: number;
  } | null>(null);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleEditionChange = useCallback((nextEdition: EditionMode) => {
    setEdition(nextEdition);
    setIsolatedId(null);
    setFold(0);
    setExplode(0);
    if (nextEdition === 'stand-plus') {
      setKit('stand-plus');
    } else if (kit === 'stand-plus') {
      setKit('pro');
    }
    setPresetRequest({ preset: 'iso', nonce: Date.now() });
  }, [kit]);

  const handleKitChange = useCallback((nextKit: StandKitId) => {
    setKit(nextKit);
    if (nextKit === 'stand-plus') {
      setEdition('stand-plus');
    } else {
      setEdition('stand');
    }
  }, []);

  const handleInspectIn3D = useCallback(
    (opts: {
      preset: CameraPresetId;
      componentId?: string;
      explode?: number;
      fold?: number;
    }) => {
      setEdition('stand');
      if (kit === 'stand-plus') setKit('pro');
      if (opts.explode !== undefined) setExplode(opts.explode);
      if (opts.fold !== undefined) setFold(opts.fold);
      setIsolatedId(opts.componentId ?? null);
      setPresetRequest({
        preset: opts.preset,
        focusComponentId: opts.componentId,
        nonce: Date.now(),
      });
      scrollToSection('viewport-3d');
    },
    [kit, scrollToSection]
  );

  const handleLaunchStandPlusIn3D = useCallback(
    (targetSolid: boolean) => {
      setEdition('stand-plus');
      setKit('stand-plus');
      setSolidified(targetSolid);
      setExplode(0);
      setFold(0);
      setIsolatedId(null);
      setPresetRequest({ preset: 'iso', nonce: Date.now() });
      scrollToSection('viewport-3d');
    },
    [scrollToSection]
  );

  const handlePreviewKitIn3D = useCallback(
    (selectedKit: KitSpec) => {
      setKit(selectedKit.id);
      setEdition(selectedKit.editionTarget);
      setFold(0);
      setExplode(selectedKit.id === 'base' ? 0.55 : 0);
      setIsolatedId(null);
      setPresetRequest({ preset: 'iso', nonce: Date.now() });
      scrollToSection('viewport-3d');
    },
    [scrollToSection]
  );

  return (
    <div className="app-shell">
      <Navbar
        edition={edition}
        onEditionChange={handleEditionChange}
        onNavigateSection={scrollToSection}
      />

      <main>
        <Viewport3D
          edition={edition}
          onEditionChange={handleEditionChange}
          explode={explode}
          onExplodeChange={setExplode}
          fold={fold}
          onFoldChange={setFold}
          sections={sections}
          onSectionsChange={setSections}
          accessory={accessory}
          onAccessoryChange={setAccessory}
          kit={kit}
          onKitChange={handleKitChange}
          solidified={solidified}
          onSolidifiedChange={setSolidified}
          isolatedId={isolatedId}
          onIsolatedIdChange={setIsolatedId}
          presetRequest={presetRequest}
        />

        <EngineeringSection onInspectIn3D={handleInspectIn3D} />
        <ModularitySection onInspectIn3D={handleInspectIn3D} />
        <ScenariosSection />
        <StandPlusSection onLaunchStandPlusIn3D={handleLaunchStandPlusIn3D} />
        <KitsSection activeKit={kit} onPreviewKitIn3D={handlePreviewKitIn3D} />
      </main>

      <Footer onNavigateSection={scrollToSection} />
    </div>
  );
};

export default App;
