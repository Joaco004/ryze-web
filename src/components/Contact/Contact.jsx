import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_BASE_URL } from "../../config";
import useInView from "../../hooks/useInView";
import styles from "./Contact.module.css";

const Contact = () => {
  const [titleRef, titleVisible] = useInView();
  const [formRef, formVisible] = useInView();

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "El nombre es obligatorio.";
    if (!form.email.trim()) {
      errs.email = "El email es obligatorio.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "Ingresá un email válido.";
    }
    if (!form.message.trim()) errs.message = "El mensaje es obligatorio.";
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Limpiar error del campo al editar
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSending(true);

    // Construir mensaje para WhatsApp con los datos del formulario
    const text = `Nombre: ${form.name}\nEmail: ${form.email}\nMensaje: ${form.message}`;
    const url = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(text)}`;

    // Breve delay para feedback visual antes de abrir WhatsApp
    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setSending(false);
      setForm({ name: "", email: "", message: "" });
    }, 600);
  };

  return (
    <section id="contact" className={`${styles.contact} section`}>
      <div className="container">
        <div
          ref={titleRef}
          className={`fade-up ${titleVisible ? "visible" : ""}`}
        >
          <h2 className="section-title">Hablemos de tu proyecto</h2>
          <p className="section-subtitle">
            Completá el formulario y te respondemos por WhatsApp a la brevedad.
          </p>
        </div>

        <div
          ref={formRef}
          className={`${styles.formWrapper} fade-up ${formVisible ? "visible" : ""}`}
        >
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            {/* Nombre */}
            <div className={styles.field}>
              <label htmlFor="name" className={styles.label}>
                Nombre
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Tu nombre"
                value={form.name}
                onChange={handleChange}
                className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
              />
              {errors.name && (
                <span className={styles.errorMsg}>{errors.name}</span>
              )}
            </div>

            {/* Email */}
            <div className={styles.field}>
              <label htmlFor="email" className={styles.label}>
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="tu@email.com"
                value={form.email}
                onChange={handleChange}
                className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
              />
              {errors.email && (
                <span className={styles.errorMsg}>{errors.email}</span>
              )}
            </div>

            {/* Mensaje */}
            <div className={styles.field}>
              <label htmlFor="message" className={styles.label}>
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Contanos sobre tu proyecto..."
                value={form.message}
                onChange={handleChange}
                className={`${styles.input} ${styles.textarea} ${
                  errors.message ? styles.inputError : ""
                }`}
              />
              {errors.message && (
                <span className={styles.errorMsg}>{errors.message}</span>
              )}
            </div>

            {/* Botón submit */}
            <button
              type="submit"
              className={`${styles.submitBtn} ${sending ? styles.sending : ""}`}
              disabled={sending}
            >
              {sending ? (
                "Abriendo WhatsApp..."
              ) : (
                <>
                  <FaWhatsapp />
                  Enviar por WhatsApp
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
