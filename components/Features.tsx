import type { ReactNode } from "react";
import { featureGroups, type FeatureIcon } from "@/lib/content";
import styles from "./Features.module.css";

const icons: Record<FeatureIcon, ReactNode> = {
  sell: (
    <>
      <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2" />
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="17" cy="20" r="1.4" />
    </>
  ),
  dispense: (
    <>
      <path d="M9 3h6M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3" />
      <path d="M7.5 14h9" />
    </>
  ),
  stock: (
    <>
      <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
      <path d="m3 8 9 5 9-5M12 13v8" />
    </>
  ),
  control: (
    <>
      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
};

export default function Features() {
  return (
    <section className="band" id="features">
      <div className="wrap">
        <h2>Everything the counter needs. Nothing it doesn&apos;t.</h2>
        <p className={`lead ${styles.intro}`}>
          Four jobs, one app. Every screen is built for someone serving a queue.
        </p>
        <div className={styles.groups}>
          {featureGroups.map(({ title, icon, summary, items }) => (
            <div className={styles.group} key={title}>
              <div className={styles.icon}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {icons[icon]}
                </svg>
              </div>
              <h3>{title}</h3>
              <p>{summary}</p>
              <ul>
                {items.map((item) => (
                  <li key={item.title}>
                    <b>{item.title}</b>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
