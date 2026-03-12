// Header.js
import styles from './Header.module.css';
import Link from 'next/link';

const Header = () => (
  <nav className={styles.navbar}>
    <Link href="/">HOME</Link>
    <a href="/specials">KING STREET SPECIALS</a>
    <a href="/combos">COMBO SETS</a>
    <a href="/ramen">RAMEN</a>
    <a href="/more">MORE...</a>
  </nav>
);
export default Header;