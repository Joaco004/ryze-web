import useInView from "../../hooks/useInView";
import styles from "./About.module.css";

const stats = [
  { value: "50+", label: "Clientes" },
  { value: "2", label: "Años de experiencia" },
  { value: "100%", label: "Compromiso" },
];

const About = () => {
  const [sectionRef, sectionVisible] = useInView();
  const [statsRef, statsVisible] = useInView();

  return (
    <section id="about" className={`${styles.about} section`}>
      <div className="container">
        <div
          ref={sectionRef}
          className={`${styles.content} fade-up ${sectionVisible ? "visible" : ""}`}
        >
          <span className={styles.badge}>Sobre nosotros</span>
          <h2 className="section-title" style={{ textAlign: "left" }}>
            Una agencia joven,<br />orientada a resultados
          </h2>

          <p className={styles.text}>
            Agencia de marketing digital especializada en hacer crecer marcas a través
            de estrategias, contenido y resultados reales.
          </p>

          <h3 className={styles.slogan}>CRECE CON NOSOTROS</h3>

          <p className={styles.highlight}>
            "No solo gestionamos tus redes, construimos tu presencia digital."
          </p>
        </div>

        {/* Stats animados */}
        <div
          ref={statsRef}
          className={`${styles.stats} ${statsVisible ? styles.statsVisible : ""}`}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={styles.statCard}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
