import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_BASE_URL } from "../../config";
import styles from "./WhatsappButton.module.css";

const WhatsappButton = () => {
  const url = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    "Hola, quiero saber más sobre Ryze Agency"
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.button}
      aria-label="Contactar por WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
};

export default WhatsappButton;
