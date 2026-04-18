import {
  FaInstagram,
  FaLightbulb,
  FaPalette,
  FaVideo,
  FaBullseye,
} from "react-icons/fa";
import useInView from "../../hooks/useInView";
import styles from "./Services.module.css";

const services = [
  {
    icon: <FaInstagram />,
    title: "Gestión de redes sociales",
    description:
      "Manejamos tu presencia en Instagram, TikTok, LinkedIn y más. Publicaciones constantes, comunidad activa y estrategia de crecimiento.",
  },
  {
    icon: <FaLightbulb />,
    title: "Estrategia de contenido",
    description:
      "Planificamos cada pieza de contenido con un propósito claro: atraer, convertir y fidelizar a tu audiencia ideal.",
  },
  {
    icon: <FaPalette />,
    title: "Diseño gráfico",
    description:
      "Creamos identidad visual coherente y atractiva. Desde posts y stories hasta piezas para campañas publicitarias.",
  },
  {
    icon: <FaVideo />,
    title: "Edición de video",
    description:
      "Producimos reels, shorts y videos para redes con edición profesional que capta la atención en los primeros segundos.",
  },
  {
    icon: <FaBullseye />,
    title: "Estrategia de marca",
    description:
      "Definimos tu posicionamiento, tono de voz y diferenciación para que tu marca sea reconocida y recuerde en el mercado.",
  },
];

const Services = () => {
  const [titleRef, titleVisible] = useInView();
  const [gridRef, gridVisible] = useInView();

  return (
    <section id="services" className={`${styles.services} section`}>
      <div className="container">
        <div
          ref={titleRef}
          className={`fade-up ${titleVisible ? "visible" : ""}`}
        >
          <h2 className="section-title">Nuestros servicios</h2>
          <p className="section-subtitle">
            Todo lo que tu marca necesita para crecer en el mundo digital, en un
            solo lugar.
          </p>
        </div>

        <div
          ref={gridRef}
          className={`${styles.grid} ${gridVisible ? styles.gridVisible : ""}`}
        >
          {services.map((service, i) => (
            <div
              key={service.title}
              className={styles.card}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className={styles.iconWrapper}>{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
