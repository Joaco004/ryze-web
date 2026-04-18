import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import useInView from "../../hooks/useInView";
import styles from "./FAQ.module.css";

const faqs = [
  {
    question: "¿Con cuánta anticipación se entregan los contenidos?",
    answer:
      "Entregamos el calendario de contenido con al menos 7 días de anticipación, para que tengas tiempo de revisarlo, sugerir cambios y aprobarlo antes de que se publique.",
  },
  {
    question: "¿Puedo cambiar de plan?",
    answer:
      "¡Claro! Podés cambiar de plan en cualquier momento. Si necesitás escalar, lo hacemos de inmediato. Los cambios aplican desde el mes siguiente a la solicitud.",
  },
  {
    question: "¿Hacen contenido para cualquier rubro?",
    answer:
      "Trabajamos con una amplia variedad de industrias: moda, gastronomía, salud, fitness, tecnología, servicios profesionales, retail y más. Antes de empezar hacemos un análisis de tu industria y competencia.",
  },
  {
    question: "¿Cuánto tarda en verse resultados?",
    answer:
      "Los primeros resultados en engagement y alcance suelen verse entre el primer y segundo mes. Para un crecimiento sostenido y consistente, recomendamos al menos 3 meses de trabajo continuo.",
  },
  {
    question: "¿Trabajan con marcas fuera de Argentina?",
    answer:
      "Sí, trabajamos con clientes en toda Latinoamérica y también con marcas que operan en mercados hispanohablantes globalmente. Nos adaptamos a cada zona horaria y mercado.",
  },
  {
    question: "¿Necesito tener redes sociales creadas?",
    answer:
      "No es necesario. Podemos crear y configurar tus perfiles desde cero, incluyendo la bio, foto de perfil, highlights y toda la identidad visual inicial.",
  },
];

const FAQItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={`${styles.item} ${open ? styles.open : ""}`}>
      <button
        className={styles.question}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{question}</span>
        <FaChevronDown className={styles.chevron} />
      </button>
      <div className={styles.answerWrapper}>
        <p className={styles.answer}>{answer}</p>
      </div>
    </div>
  );
};

const FAQ = () => {
  const [titleRef, titleVisible] = useInView();
  const [listRef, listVisible] = useInView();

  return (
    <section id="faq" className={`${styles.faq} section`}>
      <div className="container">
        <div
          ref={titleRef}
          className={`fade-up ${titleVisible ? "visible" : ""}`}
        >
          <h2 className="section-title">Preguntas frecuentes</h2>
          <p className="section-subtitle">
            Respondemos las dudas más comunes antes de que las tengas.
          </p>
        </div>

        <div
          ref={listRef}
          className={`${styles.list} fade-up ${listVisible ? "visible" : ""}`}
        >
          {faqs.map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
