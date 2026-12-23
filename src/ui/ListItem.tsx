import { Link } from 'react-router';

interface Props {
  meta: string;
  title: string;
  detail: string;
  to: string;
}

export function ListItem({ meta, title, detail, to }: Props) {
  return (
    <Link className="list-item" to={to}>
      <span className="meta">{meta}</span>
      <span className="title">
        {title} <span className="sub">{detail}</span>
      </span>
      <span className="arr" aria-hidden="true">
        →
      </span>
    </Link>
  );
}
