import Image from "next/image";
import { navLinks } from "@/lib/content";
import styles from "./Nav.module.css";

export default function Nav() {
  return (
    <header className={styles.nav}>
      <div className={`wrap ${styles.inner}`}>
        <a className={styles.home} href="#top" aria-label="Pharmaware home">
          <Image src="/logo.png" alt="Pharmaware" width={148} height={32} loading="eager" />
        </a>
        <ul>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <a className={`btn ${styles.cta}`} href="#demo">
          Book a demo
        </a>
      </div>
    </header>
  );
}
