import instagram from '../../assets/instagram.svg';
import whatsapp from '../../assets/whatsapp.svg';
import styles from './styles.module.css';

export default function Footer() {
  return (
    <footer className={`container ${styles.footer}`}>
      <h2>Contact</h2>
      <div className={styles.grid}>
        <div className={styles.cell}>
          <span>Phone</span>
          <strong>+7 (499) 350-66-04</strong>
        </div>
        <div className={styles.cell}>
          <span>Socials</span>
          <div className={styles.icons}>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><img src={instagram} alt="Instagram" /></a>
            <a href="https://whatsapp.com" target="_blank" rel="noreferrer"><img src={whatsapp} alt="WhatsApp" /></a>
          </div>
        </div>
        <div className={styles.cell}>
          <span>Address</span>
          <strong>Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</strong>
        </div>
        <div className={styles.cell}>
          <span>Working Hours</span>
          <strong>24 hours a day</strong>
        </div>
      </div>
      <iframe
        title="Map"
        className={styles.map}
        loading="lazy"
        src="https://maps.google.com/maps?q=Dubininskaya%20Ulitsa%2096%20Moscow&output=embed"
      />
    </footer>
  );
}
