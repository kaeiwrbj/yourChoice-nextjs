// Location.js
import styles from './Location.module.css';

const Location = ({ name, address, phone, hasMenu }) => (
  <div className={styles.locationBlock}>
    <h3>{name}</h3>
    <p className={styles.redText}>{address}</p>
    <p className={styles.redText}>{phone}</p>
    <div className={styles.btnGroup}>
      {hasMenu && <button className={styles.btn}>MENU</button>}
      <button className={styles.btn}>ORDER ONLINE</button>
    </div>
  </div>
);

export default Location;