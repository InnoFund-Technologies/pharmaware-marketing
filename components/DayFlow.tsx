import { daySteps } from "@/lib/content";
import styles from "./DayFlow.module.css";

export default function DayFlow() {
  return (
    <section className="band" id="flow">
      <div className="wrap">
        <h2>One day at the pharmacy, start to finish.</h2>
        <ol className={styles.steps}>
          {daySteps.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
