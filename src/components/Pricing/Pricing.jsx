import { FaCheck } from "react-icons/fa";
import { WHATSAPP_BASE_URL } from "../../config";
import useInView from "../../hooks/useInView";
import styles from "./Pricing.module.css";

const plans = [
  {
    name: "Basic",
    tagline: "Ideal para empezar",
    price: "$45.000 / mes",
    features: [
      "1 red social",
      "8 posts por mes",
      "Reporte mensual",
      "Asesoramiento básico",
      "Soporte por email",
    ],
    popular: false,
    whatsappText: "Hola, me interesa el plan Basic de Ryze Agency",
  },
  {
    name: "Pro",
    tagline: "El más elegido",
    price: "$65.000 / mes",
    features: [
      "2 redes sociales",
      "16 posts por mes",
      "Diseño gráfico",
      "Guiones para contenido",
      "Edición de video",
      "Reportes semanales",
      "Estrategia de contenido",
      "Soporte por WhatsApp",
    ],
    popular: true,
    whatsappText: "Hola, me interesa el plan Pro de Ryze Agency",
  },
  {
    name: "Premium",
    tagline: "Crecimiento total",
    price: "$150.000 / mes",
    features: [
      "Redes ilimitadas",
      "Contenido diario",
      "Diseño gráfico",
      "Guiones para contenido",
      "Edición de video",
      "Estrategia de marca",
      "Reportes en tiempo real",
      "Soporte 24/7",
      "Reuniones mensuales",
    ],
    popular: false,
    whatsappText: "Hola, me interesa el plan Premium de Ryze Agency",
  },
];

const Pricing = () => {
  const [titleRef, titleVisible] = useInView();
  const [cardsRef, cardsVisible] = useInView();

  return (
    <section id="pricing" className={`${styles.pricing} section`}>
      <div className="container">
        <div
          ref={titleRef}
          className={`fade-up ${titleVisible ? "visible" : ""}`}
        >
          <h2 className="section-title">Planes y precios</h2>
          <p className="section-subtitle">
            Elegí el plan que mejor se adapte a tu negocio. Sin contratos largos,
            sin letras chicas.
          </p>
        </div>

        <div
          ref={cardsRef}
          className={`${styles.grid} ${cardsVisible ? styles.gridVisible : ""}`}
        >
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`${styles.card} ${plan.popular ? styles.popular : ""}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {plan.popular && (
                <div className={styles.badge}>Más popular</div>
              )}

              <div className={styles.cardHeader}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <p className={styles.planTagline}>{plan.tagline}</p>
              </div>

              <p className={styles.planPrice}>{plan.price}</p>

              <ul className={styles.featureList}>
                {plan.features.map((feat) => (
                  <li key={feat} className={styles.feature}>
                    <FaCheck className={styles.checkIcon} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(plan.whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={plan.popular ? styles.btnPrimary : styles.btnOutline}
              >
                Contactar
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
