import type { CSSProperties } from 'react';
import { gem, type GemNode } from '@/data/gem';
import styles from './Gem.module.css';

function renderNode(node: GemNode, key: number) {
  if (node.src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img key={key} src={node.src} alt="" className={styles.layer} />;
  }
  return (
    <div key={key} className={styles.node} style={node.s as CSSProperties}>
      {node.c?.map(renderNode)}
    </div>
  );
}

/**
 * The faceted blue gem from the Process section, rebuilt layer by layer from the Figma "gem 1" frame
 * (back + front facets, 130 vector layers).
 *
 * Note: in Figma each facet cycles its fill/stroke colour over a 4.9s loop. Those animations rely on
 * the raw path data, so this version renders the facets statically.
 */
export default function Gem() {
  return (
    <div className={styles.gem} role="img" aria-label="Illustration of a cut blue gemstone">
      {gem.c?.map(renderNode)}
    </div>
  );
}
