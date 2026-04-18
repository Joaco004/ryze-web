import useInView from "../../hooks/useInView";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    initials: "JP",
    name: "Juan Pablo Garinei",
    company: "OneBroker",
    text: "Arrancamos hace apenas dos semanas y los resultados ya son visibles. El Instagram nuevo está traccionando solo, tuve más de 20 consultas en los primeros días. No esperaba resultados tan rápidos.",
    color: "#2109C2",
  },
  {
    initials: "TV",
    name: "Tomás Vázquez",
    company: "TRPhone",
    text: "Desde que trabajamos con Ryze, nuestra presencia en redes cambió completamente. El contenido es constante, prolijo y genera interacción real. Se nota que entienden la marca.",
    color: "#7B2FFF",
  },
  {
    initials: "JG",
    name: "Joaquín Garinei",
    company: "Jaypee",
    text: "El engagement en nuestro Instagram creció un montón desde que empezamos. Cada semana hay contenido nuevo, bien producido y con identidad. Muy conforme con el trabajo.",
    color: "#2109C2",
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
                  <span className={styles.role}>{t.company}</span>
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
