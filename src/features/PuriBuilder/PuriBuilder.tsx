import { useMemo, useState } from 'react';

const ingredients = [
  { id: 'potato', label: 'Spiced potato', detail: 'Soft, warm & comforting', symbol: '◉' },
  { id: 'onion', label: 'Red onion', detail: 'A little sharp crunch', symbol: '✳' },
  { id: 'chana', label: 'Black chana', detail: 'Earthy & hearty', symbol: '●' },
  { id: 'coriander', label: 'Fresh coriander', detail: 'A bright green finish', symbol: '✿' },
  { id: 'sev', label: 'Fine sev', detail: 'One last crispy layer', symbol: '⁙' },
];

const paniOptions = ['Classic mint', 'Extra spicy', 'Sweet & tangy'];

export function PuriBuilder() {
  const [selected, setSelected] = useState<string[]>(['potato', 'onion', 'chana']);
  const [pani, setPani] = useState(paniOptions[0]);
  const [isRevealed, setIsRevealed] = useState(false);

  const chosenLabels = useMemo(
    () => ingredients.filter((item) => selected.includes(item.id)).map((item) => item.label),
    [selected],
  );

  function toggleIngredient(id: string) {
    setSelected((current) => current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id]);
    setIsRevealed(false);
  }

  const paniTone = pani === 'Extra spicy' ? 'spicy' : pani === 'Sweet & tangy' ? 'sweet' : 'classic';

  return (
    <div className="builder" aria-label="Build your panipuri">
      <div className="builder-heading">
        <span>MAKE IT YOURS</span>
        <span>{selected.length} / {ingredients.length} ADD-ONS</span>
      </div>
      <div className={`bite-preview bite-preview--${paniTone}`} aria-label={`Live preview: ${chosenLabels.length ? chosenLabels.join(', ') : 'empty puri'}, ${pani} pani`}>
        <div className="preview-puri" aria-hidden="true">
          <span className="preview-puri-hole" />
          <span className="preview-pani" />
          <span className="preview-herb preview-herb--one" />
          <span className="preview-herb preview-herb--two" />
          {selected.map((id) => <i className={`preview-filling preview-filling--${id}`} key={id} />)}
        </div>
        <div className="preview-copy">
          <span className="preview-kicker">LIVE BITE PREVIEW</span>
          <strong>{selected.length ? `${selected.length} fillings selected` : 'A simple crispy shell'}</strong>
          <small>{pani} pani</small>
        </div>
      </div>
      <div className="ingredient-list">
        {ingredients.map((item) => {
          const active = selected.includes(item.id);
          return (
            <button
              className={`ingredient-option ${active ? 'is-selected' : ''}`}
              type="button"
              key={item.id}
              aria-pressed={active}
              onClick={() => toggleIngredient(item.id)}
            >
              <span className="ingredient-symbol" aria-hidden="true">{item.symbol}</span>
              <span className="ingredient-copy"><strong>{item.label}</strong><small>{item.detail}</small></span>
              <span className="ingredient-check" aria-hidden="true">{active ? '✓' : '+'}</span>
            </button>
          );
        })}
      </div>
      <div className="pani-picker">
        <span className="picker-label">PICK YOUR PANI</span>
        <div className="pani-options">
          {paniOptions.map((option) => (
            <button
              type="button"
              key={option}
              className={pani === option ? 'pani-option is-active' : 'pani-option'}
              aria-pressed={pani === option}
              onClick={() => { setPani(option); setIsRevealed(false); }}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <button className="build-button" type="button" onClick={() => setIsRevealed(true)}>
        BUILD MY BITE <span>↗</span>
      </button>
      <div className="builder-result" aria-live="polite">
        {isRevealed ? (
          <>
            <strong>Your perfect bite is ready.</strong>
            <span>{chosenLabels.length ? chosenLabels.join(' · ') : 'A simple, crispy shell'} with {pani.toLowerCase()} pani.</span>
          </>
        ) : (
          <span>Choose your fillings, then reveal your perfect bite.</span>
        )}
      </div>
    </div>
  );
}
