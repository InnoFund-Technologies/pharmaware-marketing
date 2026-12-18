import Image from "next/image";
import { screenshotQuality, screenshotSizes } from "@/lib/images";
import { siteDescription } from "@/lib/site";
import HeroArt from "./HeroArt";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <>
      <section className={styles.hero} id="top">
        <div className={`wrap ${styles.inner}`}>
          <div className={styles.intro}>
            <div>
              <h1>
                The pharmacy system that keeps up with <i className="gradientText">the counter</i>.
              </h1>
              <p className="lead">{siteDescription}</p>
              <div className={styles.ctas}>
                <a className={`btn ${styles.primary}`} href="#demo">
                  Book a demo
                </a>
                <a className={`btn ${styles.secondary}`} href="#tour">
                  Take the product tour
                </a>
              </div>
              <small>Windows 10 and 11 · works offline · USD, ZWG and more</small>
            </div>
            <HeroArt />
          </div>
          <div className="shot">
            <Image
              src="/p1-till.jpg"
              alt="The Pharmaware till: product search, recent products, a cart of six items, keypad and a green Take payment button"
              width={1440}
              height={900}
              sizes={screenshotSizes}
              quality={screenshotQuality}
              preload
              fetchPriority="high"
            />
          </div>
        </div>
      </section>
      <div className={styles.pad} />
    </>
  );
}
