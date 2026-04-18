import { WHATSAPP_BASE_URL } from "../../config";
import styles from "./Hero.module.css";

const Hero = () => {
  const whatsappUrl = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    "Hola, quiero saber más sobre Ryze Agency"
  )}`;

  return (
    <section id="hero" className={styles.hero}>
      {/* Partículas animadas en CSS puro */}
      <div className={styles.particles}>
        {Array.from({ length: 60 }).map((_, i) => (
          <span key={i} className={styles.particle} style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${4 + Math.random() * 6}s`,
            width: `${1 + Math.random() * 3}px`,
            height: `${1 + Math.random() * 3}px`,
          }} />
        ))}
      </div>

      {/* Orbes de fondo */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />

      <div className={styles.content}>
        {/* Título animado con gradiente */}
        <h1 className={styles.title}>RYZE</h1>

        <p className={styles.tagline}>It's time to Ryze</p>

        <p className={styles.description}>
          Hacemos crecer tu marca en el mundo digital.
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cta}
        >
          Hablemos
        </a>
      </div>

      {/* Indicador de scroll */}
      <div className={styles.scrollIndicator}>
        <div className={styles.mouse}>
          <div className={styles.wheel} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
