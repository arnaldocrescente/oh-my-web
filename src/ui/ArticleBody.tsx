import type { ArticleBlock } from '../domain/article';
import { useText } from '../preferences/preferences';
import { CodeBlock } from './CodeBlock';
import { prose } from './prose';

export function ArticleBody({ blocks }: { blocks: readonly ArticleBlock[] }) {
  const text = useText();
  return blocks.map((block, index) => (
    <section key={index}>
      {block.heading && <h2>{text(block.heading)}</h2>}
      <Block block={block} />
    </section>
  ));
}

function Block({ block }: { block: ArticleBlock }) {
  const text = useText();
  if ('code' in block) return <CodeBlock sample={block} />;
  if ('text' in block) return <p>{prose(text(block.text))}</p>;

  const List = block.ordered ? 'ol' : 'ul';
  return (
    <List>
      {block.items.map((item, index) => (
        <li key={index}>{prose(text(item))}</li>
      ))}
    </List>
  );
}
