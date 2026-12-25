import type { SceneDefinition } from '../types/scene';

type Props = {
  scene: SceneDefinition;
  index: number;
  reducedMotion: boolean;
};

export function SceneShell({ scene, index, reducedMotion }: Props) {
  return (
    <article className={`scene scene--${scene.id}`} data-scene={scene.id}>
      <div className="scene-number">0{index + 1} / 05</div>
      <div className="scene-content">
        <p className="eyebrow">{scene.kicker}</p>
        <h2>{scene.title}<br /><em>{scene.emphasis}</em></h2>
        <p className="scene-description">{scene.description}</p>
        <p className="scene-status">
          {reducedMotion ? 'REDUCED-MOTION PRESENTATION' : 'SCENE PLACEHOLDER · ASSETS TO BE ADDED'}
        </p>
      </div>
      <div className="scene-visual" aria-label={scene.visualDescription} role="img">
        <span className="visual-orbit visual-orbit--one" />
        <span className="visual-orbit visual-orbit--two" />
        <span className="visual-core">{scene.visualMark}</span>
      </div>
    </article>
  );
}
