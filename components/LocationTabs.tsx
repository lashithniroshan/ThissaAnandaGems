'use client';

import { useState } from 'react';
import styles from './LocationTabs.module.css';

const tabs = [
  { id: 'location-1', label: 'Location 1', icon: '/images/shared/icon-pin-white.svg', iconInactive: '/images/shared/icon-pin-dark.svg' },
  { id: 'location-2', label: 'Location 2', icon: '/images/shared/icon-pin-white.svg', iconInactive: '/images/shared/icon-pin-dark.svg' },
] as const;

/**
 * Pill-shaped location switcher.
 * The Figma file only defines the content for Location 1 (the map + card below), so Location 2 is
 * rendered and focusable but does not change the content yet. Wire `onChange` to real data when
 * the second location's details are available.
 */
export default function LocationTabs({ onChange }: { onChange?: (id: string) => void }) {
  const [active, setActive] = useState<string>(tabs[0].id);

  return (
    <div className={styles.tabs} role="tablist" aria-label="Locations">
      {tabs.map((tab) => {
        const selected = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            className={`${styles.tab} ${selected ? styles.selected : ''}`}
            onClick={() => {
              setActive(tab.id);
              onChange?.(tab.id);
            }}
          >
            <img src={selected ? tab.icon : tab.iconInactive} alt="" width={12} height={17} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
