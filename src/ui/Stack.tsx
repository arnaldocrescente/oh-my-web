import { ALSO_TOUCHED, STACK } from '../content/stack';
import { useText } from '../preferences/preferences';

export function Stack() {
  const text = useText();
  return (
    <>
      <h2>{text({ it: 'Stack e strumenti', en: 'Stack and tools' })}</h2>
      <div className="stack">
        {STACK.map((category) => (
          <section className="stack-cat" key={category.label}>
            <h3>{category.label}</h3>
            {category.items.map((item) => (
              <div className="stack-row" key={item.name}>
                <svg
                  className="stack-glyph"
                  viewBox="0 0 28 28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: item.glyph }}
                />
                <span className="stack-name">
                  {item.name}
                  <span className="sub">{item.detail}</span>
                </span>
                {item.years && (
                  <span className="stack-yrs">
                    {item.years} {text({ it: 'anni', en: 'years' })}
                  </span>
                )}
              </div>
            ))}
          </section>
        ))}
      </div>
      <p className="also">
        {text({ it: 'Usati anche: ', en: 'Also used: ' })}
        {ALSO_TOUCHED.join(', ')}.
      </p>
    </>
  );
}
