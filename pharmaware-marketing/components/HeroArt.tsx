import styles from "./Hero.module.css";

export default function HeroArt() {
  return (
    <svg className={styles.art} viewBox="0 0 440 400" role="img" aria-label="Illustration: the Pharmaware cross with a glowing capsule and circuit lines">
      <defs>
      <linearGradient id="cr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b07af5"/><stop offset=".5" stopColor="#7a35e0"/><stop offset="1" stopColor="#3a0a9a"/></linearGradient>
      <linearGradient id="crs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a1dc4"/><stop offset="1" stopColor="#22055f"/></linearGradient>
      <linearGradient id="cap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff"/><stop offset="1" stopColor="#e9e0f7"/></linearGradient>
      <linearGradient id="cap2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9b5cf0"/><stop offset="1" stopColor="#4a12b8"/></linearGradient>
      <radialGradient id="glow"><stop offset="0" stopColor="#c79bff" stopOpacity=".85"/><stop offset="1" stopColor="#7a35e0" stopOpacity="0"/></radialGradient>
      </defs>
      <circle cx="220" cy="200" r="190" fill="url(#glow)" opacity=".55"/>
      <g className={styles.float}>
      <path d="M160 40h90a22 22 0 0 1 22 22v76h76a22 22 0 0 1 22 22v90a22 22 0 0 1-22 22h-76v76a22 22 0 0 1-22 22h-90a22 22 0 0 1-22-22v-76H62a22 22 0 0 1-22-22v-90a22 22 0 0 1 22-22h76V62a22 22 0 0 1 22-22z" fill="url(#crs)" transform="translate(10 12)" opacity=".7"/>
      <path d="M160 40h90a22 22 0 0 1 22 22v76h76a22 22 0 0 1 22 22v90a22 22 0 0 1-22 22h-76v76a22 22 0 0 1-22 22h-90a22 22 0 0 1-22-22v-76H62a22 22 0 0 1-22-22v-90a22 22 0 0 1 22-22h76V62a22 22 0 0 1 22-22z" fill="url(#cr)"/>
      <path d="M160 40h90a22 22 0 0 1 22 22v40L60 300a22 22 0 0 1-20-22v-118a22 22 0 0 1 22-22h76V62a22 22 0 0 1 22-22z" fill="#fff" opacity=".1"/>
      <g stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".95"><path d="M250 180h44l14-14h22"/><path d="M256 205h70"/><path d="M250 230h44l14 14h22"/></g>
      <g fill="#fff"><circle cx="336" cy="166" r="8"/><circle cx="336" cy="205" r="8"/><circle cx="336" cy="244" r="8"/></g>
      </g>
      <g transform="rotate(-42 190 215)"><g className={styles.floatSlow}>
      <rect x="110" y="170" width="170" height="86" rx="43" fill="#1a0640" opacity=".35" transform="translate(8 10)"/>
      <path d="M153 170h42v86h-42a43 43 0 0 1 0-86z" fill="url(#cap)"/>
      <path d="M195 170h42a43 43 0 0 1 0 86h-42z" fill="url(#cap2)"/>
      <rect x="128" y="182" width="56" height="12" rx="6" fill="#fff" opacity=".9"/>
      <rect x="206" y="182" width="50" height="10" rx="5" fill="#fff" opacity=".35"/>
      </g></g>
      <g fill="#e6d4ff"><circle cx="58" cy="78" r="5" opacity=".8"/><circle cx="392" cy="60" r="3"/><circle cx="404" cy="330" r="6" opacity=".6"/><circle cx="40" cy="350" r="3"/></g>
      <g transform="translate(330 300) rotate(30)"><g className={styles.float}><path d="M15 0h10v30H15a15 15 0 0 1 0-30z" fill="#fff"/><path d="M25 0h10a15 15 0 0 1 0 30H25z" fill="#b07af5"/></g></g>
      <g transform="translate(60 120) rotate(-20)"><g className={styles.floatSlow}><path d="M11 0h8v22h-8a11 11 0 0 1 0-22z" fill="#fff" opacity=".9"/><path d="M19 0h8a11 11 0 0 1 0 22h-8z" fill="#8e4cf0"/></g></g>
    </svg>
  );
}
