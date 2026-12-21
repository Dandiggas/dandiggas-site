import Image from "next/image";
import styles from "./Picks.module.css";

export function Karma() {
  return (
    <section className={styles.karma} id="karma" aria-labelledby="karma-title">
      <div className={styles.headline}>
        <h2 id="karma-title">Karma</h2>
        <p><b>Mahalia</b>Love and Compromise · 2019</p>
      </div>
      <div className={styles.pair}>
        <a href="https://open.spotify.com/track/45L5R01QrCXNDrQIHUSWoz" rel="noopener noreferrer" target="_blank">
          <div className={styles.rail}><strong><small>01</small>In the studio</strong><span>Production</span></div>
          <div className={styles.shot}><Image src="/press/karma-studio.jpg" width={1200} height={1200} unoptimized alt="Mahalia’s Love and Compromise album cover"/></div>
          <div className={styles.listen}>Listen on Spotify <span>↗</span></div>
        </a>
        <a href="https://www.youtube.com/watch?v=QbtNtsyNfEk&autoplay=1" rel="noopener noreferrer" target="_blank">
          <div className={styles.rail}><strong><small>02</small>On stage</strong><span>YouTube Space, London</span></div>
          <div className={styles.shot}>
            <Image src="/press/karma-live.jpg" width={1280} height={720} unoptimized alt="Mahalia performing Karma in London"/>
            <span className={styles.play}><svg viewBox="0 0 30 32" width="32%" aria-hidden="true"><path fill="#151515" d="M3 1L29 16 3 31Z"/></svg></span>
          </div>
          <div className={styles.listen}>Watch live <span>↗</span></div>
        </a>
      </div>
      <div className={styles.meta}>Dan Diggas &nbsp; / &nbsp; Production on the record, keys on stage<a href="#on-record">Browse On record →</a></div>
    </section>
  );
}
