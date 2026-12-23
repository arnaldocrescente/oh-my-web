import { Link } from 'react-router';

interface Props {
  meta: string;
  title: string;
  detail: string;
  to?: string;
}

export function ListItem({ meta, title, detail, to }: Props) {
  const content = (
    <>
      <span className="meta">{meta}</span>
      <span className="title">
        {title} <span className="sub">{detail}</span>
      </span>
      {to && (
        <span className="arr" aria-hidden="true">
          →
        </span>
      )}
    </>
  );
  return to ? (
    <Link className="list-item" to={to}>
      {content}
    </Link>
  ) : (
    <div className="list-item">{content}</div>
  );
}
