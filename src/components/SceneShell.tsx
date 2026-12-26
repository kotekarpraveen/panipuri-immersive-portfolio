import type { SceneDefinition } from '../types/scene';
import { PuriBuilder } from '../features/PuriBuilder/PuriBuilder';

type Props = {
  scene: SceneDefinition;
  index: number;
  reducedMotion: boolean;
};

function FoodVisual({ scene, index }: { scene: SceneDefinition; index: number }) {
  return (
    <figure className={`scene-visual scene-visual--${scene.id}`} role="img" aria-label={scene.visualDescription}>
      <img
        className="scene-photo"
        src={scene.visualImage}
        alt=""
        loading={index === 0 ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={index === 0 ? 'high' : 'auto'}
        onError={(event) => event.currentTarget.classList.add('is-unavailable')}
      />
      <span className="scene-photo-shade" aria-hidden="true" />
      <figcaption className="scene-photo-caption">
        <span>0{index + 1}</span>
        <span>{scene.imageCredit}</span>
      </figcaption>
    </figure>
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
      <FoodVisual scene={scene} index={index} />
    </article>
  );
}
