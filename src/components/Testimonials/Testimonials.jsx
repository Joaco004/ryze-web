import useInView from "../../hooks/useInView";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    initials: "ML",
    name: "Martina López",
    role: "Dueña de tienda de ropa",
    company: "Vestire Boutique",
    text: "Desde que empezamos con Ryze, nuestras ventas online crecieron un 200%. El equipo entiende exactamente qué necesita mi marca y siempre están un paso adelante.",
    color: "#7B2FFF",
  },
  {
    initials: "SA",
    name: "Santiago Álvarez",
    role: "CEO",
    company: "FitZone Gym",
    text: "Nuestra comunidad en redes pasó de 800 a 12.000 seguidores en 4 meses. Los contenidos que crean son increíbles y el engagement es real. 100% recomendados.",
    color: "#2109C2",
  },
  {
    initials: "VR",
    name: "Valentina Rodríguez",
    role: "Fundadora",
    company: "Green Eats",
    text: "Profesionalismo total. Nos ayudaron a construir una identidad de marca sólida desde cero. Hoy nuestros clientes nos reconocen apenas ven el contenido.",
    color: "#00B4CC",
  },
];

const Testimonials = () => {
  const [titleRef, titleVisible] = useInView();
  const [gridRef, gridVisible] = useInView();

  return (
    <section id="testimonials" className={`${styles.testimonials} section`}>
      <div className="container">
        <div
          ref={titleRef}
          className={`fade-up ${titleVisible ? "visible" : ""}`}
        >
          <h2 className="section-title">Lo que dicen nuestros clientes</h2>
          <p className="section-subtitle">
            La satisfacción de nuestros clientes es nuestro mejor indicador de éxito.
          </p>
        </div>

        <div
          ref={gridRef}
          className={`${styles.grid} ${gridVisible ? styles.gridVisible : ""}`}
        >
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={styles.card}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {/* Comillas decorativas */}
              <div className={styles.quote}>&ldquo;</div>

              <p className={styles.text}>{t.text}</p>

              <div className={styles.author}>
                {/* Avatar con iniciales */}
                <div
                  className={styles.avatar}
                  style={{
                    background: `linear-gradient(135deg, ${t.color}, #7B2FFF)`,
                  }}
                >
                  {t.initials}
                </div>
                <div className={styles.authorInfo}>
                  <span className={styles.name}>{t.name}</span>
                  <span className={styles.role}>
                    {t.role} — {t.company}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
