// Hero.js
import Image from 'next/image';
import styles from './Hero.module.css';

const Hero = () => (
  <section className={styles.heroContainer}>
    <div className={styles.bannerImage}></div>
    
    <div className={styles.introContent}>
      <Image src="/logo-onoya.png" alt="Ramen Ono-Ya" className={styles.logo} width={200} height={100} />
      <h2 className={styles.title}>OUR RAMEN</h2>
      <p className={styles.description}>
        At Onoya Ramen, we truly love the ingredients we serve. We always try to use the best 
        wholesome ingredients that are 100% free of artificial colors, flavors, and preservatives.
      </p>
    </div>
  </section>
);

export default Hero;