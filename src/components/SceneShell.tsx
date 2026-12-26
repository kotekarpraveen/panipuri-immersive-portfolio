import type { SceneDefinition } from '../types/scene';
import { PuriBuilder } from '../features/PuriBuilder/PuriBuilder';

type Props = { scene: SceneDefinition; index: number; reducedMotion: boolean };

const sceneImages: Record<string, string> = {
  origin: '/scene-origin.jpg',
  transformation: '/scene-frying.jpg',
  golden: '/scene-golden.jpg',
  builder: '/scene-builder.jpg',
  finale: '/scene-finale.jpg',
};

function FoodVisual({ sceneId, visualDescription }: { sceneId: string; visualDescription: string }) {
  return (
    <div className={`scene-visual scene-visual--${sceneId}`} role="img" aria-label={visualDescription}>
      <img className="scene-photo" src={sceneImages[sceneId]} alt="" loading="lazy" decoding="async" />
      <span className="scene-photo-shade" />
      <span className="scene-photo-caption" aria-hidden="true">PANIPURI · THE ART OF ONE BITE</span>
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
        <p className="scene-status">{reducedMotion ? 'REDUCED-MOTION PRESENTATION' : 'MADE FOR THE LOVE OF THE PERFECT BITE'}</p>
        {isBuilder && <PuriBuilder />}
      </div>
      <FoodVisual sceneId={scene.id} visualDescription={scene.visualDescription} />
    </article>
  );
}
