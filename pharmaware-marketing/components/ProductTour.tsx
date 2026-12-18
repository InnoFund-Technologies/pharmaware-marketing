"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { tourTabs } from "@/lib/content";
import { screenshotQuality, screenshotSizes } from "@/lib/images";
import styles from "./ProductTour.module.css";

export default function ProductTour() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = tourTabs[active];

  function onKeyDown(event: KeyboardEvent) {
    const last = tourTabs.length - 1;
    const targets: Partial<Record<string, number>> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;

    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <section className={`band ${styles.tour}`} id="tour">
      <div className="wrap">
        <div className={styles.top}>
          <h2 id="tour-heading">
            Built as <i className="gradientText">one product</i>, not stitched together.
          </h2>
          <p className="lead">
            It looks clean like a web app and behaves like Windows: records open in their own
            windows, so you can keep the till open while you check a patient.
          </p>
        </div>
        <div
          className={styles.tabs}
          role="tablist"
          aria-labelledby="tour-heading"
          onKeyDown={onKeyDown}
        >
          {tourTabs.map(({ label }, index) => (
            <button
              key={label}
              ref={(button) => {
                buttons.current[index] = button;
              }}
              type="button"
              role="tab"
              id={`tour-tab-${index}`}
              aria-selected={index === active}
              aria-controls="tour-panel"
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
            >
              {label}
            </button>
          ))}
        </div>
        <div role="tabpanel" id="tour-panel" aria-labelledby={`tour-tab-${active}`}>
          <figure>
            <div className="shot">
              <Image
                {...tab.image}
                alt={tab.alt}
                sizes={screenshotSizes}
                quality={screenshotQuality}
              />
            </div>
            <figcaption>
              <b>{tab.captionTitle}.</b> {tab.caption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
