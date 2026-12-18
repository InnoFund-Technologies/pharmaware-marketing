import { builtFor } from "@/lib/content";
import styles from "./BuiltForStrip.module.css";

// The strip scrolls by half its width and loops, so the list is repeated to fill it.
const copies = [0, 1, 2, 3];

export default function BuiltForStrip() {
  return (
    <div
      className={styles.strip}
      role="img"
      aria-label="Built for retail pharmacies, dispensaries, pharmacy chains, hospital pharmacies and clinics"
    >
      <div className={styles.track}>
        {copies.map((copy) =>
          builtFor.map((place, index) => (
            <span key={`${copy}-${place}`}>
              {index === 0 && (
                <>
                  <b>Built for</b>
                  {" \u00a0"}
                </>
              )}
              {place}
            </span>
          )),
        )}
      </div>
    </div>
  );
}
