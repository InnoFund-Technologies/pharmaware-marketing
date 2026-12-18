import Image from "next/image";
import { controls } from "@/lib/content";
import { screenshotQuality, screenshotSizes } from "@/lib/images";
import styles from "./Controls.module.css";

export default function Controls() {
  return (
    <section className="band" id="control">
      <div className="wrap">
        <h2>
          Built for <i className="gradientText">the inspector</i>, not the brochure.
        </h2>
        <p className={`lead ${styles.intro}`}>
          The records a pharmacy is asked for are kept as you work, not pieced together at the end
          of the month.
        </p>
        <div className={styles.grid}>
          {controls.map(({ title, text }) => (
            <div className={styles.card} key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className={`shot ${styles.screenshot}`}>
          <Image
            src="/p2-cashup-count-window.jpg"
            alt="Cash-up window: a blind count of US dollar notes with live totals, and a summary of each currency counted"
            width={1440}
            height={900}
            sizes={screenshotSizes}
            quality={screenshotQuality}
          />
        </div>
      </div>
    </section>
  );
}
