import { Art } from './Art';

export function Illustration({
  svg,
  caption,
}: {
  svg: string;
  caption: string;
}) {
  return (
    <figure className="page-illustration">
      <Art svg={svg} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
