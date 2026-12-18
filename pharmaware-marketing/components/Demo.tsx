import Image from "next/image";
import { nextSteps } from "@/lib/content";
import { screenshotQuality } from "@/lib/images";
import DemoForm from "./DemoForm";
import styles from "./Demo.module.css";

export default function Demo() {
  return (
    <section className={`band ${styles.demo}`} id="demo">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.box}>
          <h2>See it on your own counter.</h2>
          <p>A walk-through with your products, your currencies and your questions.</p>
          <DemoForm />
        </div>
        <div className={styles.box}>
          <h2>What happens next</h2>
          <ul className={styles.list}>
            {nextSteps.map((step, index) => (
              <li key={step}>
                <b>{index + 1}</b>
                <span>{step}</span>
              </li>
            ))}
          </ul>
          <div className={`shot ${styles.screenshot}`}>
            <Image
              src="/p1-notify-stack.jpg"
              alt="Till with notification windows in the corner: an approval request, a low-stock warning and a completed sale"
              width={1440}
              height={900}
              sizes="(max-width: 900px) 85vw, 480px"
              quality={screenshotQuality}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
