import useInView from "../../hooks/useInView";
import styles from "./Results.module.css";

const metrics = [
  { value: "+300%", label: "Alcance orgánico", detail: "promedio en 3 meses" },
  { value: "+150%", label: "Engagement", detail: "en redes gestionadas" },
  { value: "50+", label: "Marcas ayudadas", detail: "en distintos rubros" },
  { value: "2M+", label: "Impresiones", detail: "generadas para clientes" },
];

const Results = () => {
  const [titleRef, titleVisible] = useInView();
  const [metricsRef, metricsVisible] = useInView();

  return (
    <section id="results" className={`${styles.results} section`}>
      <div className="container">
        <div
          ref={titleRef}
          className={`fade-up ${titleVisible ? "visible" : ""}`}
        >
          <h2 className="section-title">Resultados reales</h2>
          <p className="section-subtitle">
            Los números hablan por sí solos. Esto es lo que logramos para
            nuestros clientes.
          </p>
        </div>

        <div
          ref={metricsRef}
          className={`${styles.metricsGrid} ${metricsVisible ? styles.metricsVisible : ""}`}
        >
          {metrics.map((metric, i) => (
            <div
              key={metric.label}
              className={styles.metricCard}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <span className={styles.metricValue}>{metric.value}</span>
              <span className={styles.metricLabel}>{metric.label}</span>
              <span className={styles.metricDetail}>{metric.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;
