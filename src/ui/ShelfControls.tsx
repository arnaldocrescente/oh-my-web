import type { Localized } from '../domain/localized';
import { SHELF_ORDERS, type ShelfOrder } from '../domain/shelf-order';
import { useText } from '../preferences/preferences';
import { Segmented } from './Segmented';

const ORDER_LABELS: Record<ShelfOrder, Localized> = {
  shelf: { it: 'scaffale', en: 'shelf' },
  title: { it: 'titolo', en: 'title' },
  author: { it: 'autore', en: 'author' },
  random: { it: 'random', en: 'random' },
};

interface Props {
  order: ShelfOrder;
  /** Also called when the current order is picked again. */
  onOrder: (order: ShelfOrder) => void;
  query: string;
  onQuery: (query: string) => void;
}

export function ShelfControls({ order, onOrder, query, onQuery }: Props) {
  const text = useText();
  const label = text({
    it: 'Cerca per titolo o autore',
    en: 'Search by title or author',
  });
  return (
    <div className="shelf-controls">
      <input
        type="search"
        value={query}
        placeholder={label}
        aria-label={label}
        onChange={(event) => onQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          if (query) onQuery('');
          else event.currentTarget.blur();
        }}
      />
      <Segmented
        label={text({ it: 'Ordine', en: 'Order' })}
        value={order}
        onChange={onOrder}
        options={SHELF_ORDERS.map((value) => ({
          value,
          label: text(ORDER_LABELS[value]),
        }))}
      />
    </div>
  );
}
