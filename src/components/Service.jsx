import styles from "./Service.module.css";

const services = [
  { nom: "Spa", icon: "spa" },
  { nom: "Restaurant", icon: "restaurant" },
  { nom: "Wifi", icon: "wifi" },
  { nom: "Piscine", icon: "piscine" },
  { nom: "Parking", icon: "parking" },
  { nom: "Room Service", icon: "roomService" },
];

function Icon({ name }) {
  const common = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    focusable: "false",
  };

  switch (name) {
    case "spa":
      return (
        <svg {...common}>
          <path d="M12 3c2 2 2 4 0 6s-2 4 0 6 2 4 0 6" />
          <path d="M8 5c1.5 1.5 1.5 3 0 4.5S6.5 12 8 13.5 9.5 16.5 8 18" />
          <path d="M16 5c1.5 1.5 1.5 3 0 4.5S14.5 12 16 13.5 17.5 16.5 16 18" />
        </svg>
      );
    case "restaurant":
      return (
        <svg {...common}>
          <path d="M6 2v10" />
          <path d="M10 2v10" />
          <path d="M6 6h4" />
          <path d="M14 2v7a3 3 0 0 0 6 0V2" />
          <path d="M6 12v10" />
          <path d="M10 12v10" />
          <path d="M17 12v10" />
        </svg>
      );
    case "wifi":
      return (
        <svg {...common}>
          <path d="M5 9a11 11 0 0 1 14 0" />
          <path d="M8.5 12.5a6 6 0 0 1 7 0" />
          <path d="M12 16.5h.01" />
        </svg>
      );
    case "piscine":
      return (
        <svg {...common}>
          <path d="M7 7c2-2 8-2 10 0" />
          <path d="M12 7v14" />
          <path d="M7 12h10" />
          <path d="M4 18c2-1 4-1 6 0s4 1 6 0 4-1 6 0" />
        </svg>
      );
    case "parking":
      return (
        <svg {...common}>
          <path d="M6 3h6a5 5 0 0 1 0 10H6z" />
          <path d="M6 13v8" />
        </svg>
      );
    case "roomService":
      return (
        <svg {...common}>
          <path d="M5 11a7 7 0 0 1 14 0" />
          <path d="M4 11h16" />
          <path d="M3 20h18" />
          <path d="M7 20v-3" />
          <path d="M17 20v-3" />
        </svg>
      );
    default:
      return null;
  }
}

function ServiceItem({ nom, icon }) {
  return (
    <div className={styles.item}>
      <span className={styles.logo} aria-hidden="true">
        <Icon name={icon} />
      </span>
      <span className={styles.label}>{nom}</span>
    </div>
  );
}

export default function Services() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Services</h2>
      <div className={styles.row}>
        {services.map((s) => (
          <ServiceItem key={s.nom} nom={s.nom} icon={s.icon} />
        ))}
      </div>
    </section>
  );
}
