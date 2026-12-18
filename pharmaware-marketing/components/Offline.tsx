import { offlineFacts, offlinePoints } from "@/lib/content";
import styles from "./Offline.module.css";

export default function Offline() {
  return (
    <section className={`band ${styles.offline}`} id="offline">
      <div className={`wrap ${styles.inner}`}>
        <div>
          <h2>Keeps selling when the internet doesn&apos;t.</h2>
          <p className="lead">
            Every till keeps its own copy of products, prices and patients. When the connection
            drops, sales carry on and queue up. When it&apos;s back, they send themselves.
          </p>
          <ul>
            {offlinePoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <div className={styles.facts}>
          {offlineFacts.map(({ title, text }) => (
            <div key={title}>
              <b>{title}</b>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
