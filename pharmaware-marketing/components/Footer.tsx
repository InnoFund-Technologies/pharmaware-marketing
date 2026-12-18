import Image from "next/image";
import { footerColumns } from "@/lib/content";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.columns}>
          <div>
            <Image src="/logo-white.png" alt="Pharmaware" width={139} height={30} />
            <p className={styles.tagline}>
              The pharmacy system for the till, the dispensary and the back office.
            </p>
          </div>
          {footerColumns.map(({ title, items }) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul className={items.some((item) => item.href) ? styles.links : undefined}>
                {items.map(({ label, href }) => (
                  <li key={label}>{href ? <a href={href}>{label}</a> : label}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.bottom}>
          <span>© 2026 Pharmaware · Made in Zimbabwe</span>
          <span>Windows 10 and 11</span>
        </div>
      </div>
    </footer>
  );
}
