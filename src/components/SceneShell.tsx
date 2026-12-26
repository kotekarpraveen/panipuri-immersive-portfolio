import type { SceneDefinition } from '../types/scene';
import { PuriBuilder } from '../features/PuriBuilder/PuriBuilder';

type Props = {
  scene: SceneDefinition;
  index: number;
  reducedMotion: boolean;
};

function FoodVisual({ sceneId, visualDescription, visualMark }: {
  sceneId: string;
  visualDescription: string;
  visualMark: string;
}) {
  return (
    <div className={`scene-visual scene-visual--${sceneId}`} aria-label={visualDescription} role="img">
      <span className="visual-orbit visual-orbit--one" />
      <span className="visual-orbit visual-orbit--two" />
      <span className="food-shadow" />
      <span className="food-shell"><i /><i /><i /><i /><i /></span>
      <span className="food-highlight" />
      <span className="visual-core">{visualMark}</span>
    </div>
  );
}

export function SceneShell({ scene, index, reducedMotion }: Props) {
  const isBuilder = scene.id === 'builder';

  return (
    <article className={`scene scene--${scene.id}`} data-scene={scene.id} id={scene.id}>
      <div className="scene-number">0{index + 1} / 05</div>
      <div className="scene-content">
        <p className="eyebrow">{scene.kicker}</p>
        <h2>{scene.title}<br /><em>{scene.emphasis}</em></h2>
        <p className="scene-description">{scene.description}</p>
        <p className="scene-status">
          {reducedMotion ? 'REDUCED-MOTION PRESENTATION' : 'MADE FOR THE LOVE OF THE PERFECT BITE'}
        </p>
        {isBuilder && <PuriBuilder />}
      </div>
      <FoodVisual
        sceneId={scene.id}
        visualDescription={scene.visualDescription}
        visualMark={scene.visualMark}
      />
    </article>
  );
}
