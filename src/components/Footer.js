import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.location}>
          <h3>KING ST LOCATION</h3>
          <p>1785 South King St.<br />Honolulu, HI 96826</p>
          <p>808.888.0607</p>
        </div>

        <div className={styles.location}>
          <h3>KAPAHULU LOCATION</h3>
          <p>611 Kapahulu Ave.<br />Honolulu, HI 96815</p>
          <p>808.425.4415</p>
        </div>

        <div className={styles.social}>
          <p>Follow Us at @onoyaramen</p>
          {/* Add social icons here if needed */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;