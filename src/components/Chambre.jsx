import styles from "./Chambre.module.css";

import room1 from "../assets/p1.png";
import room2 from "../assets/p2.png";
import room3 from "../assets/p4.png";

const chambres = [
  {
    nom: "Chambre Standard",
    image: room1,
    prix: "690 MAD / nuit",
    description: "Confort simple et moderne, ideale pour un sejour court.",
  },
  {
    nom: "Chambre Deluxe",
    image: room2,
    prix: "990 MAD / nuit",
    description: "Espace plus large avec vue agreable et equipements premium.",
  },
  {
    nom: "Suite Familiale",
    image: room3,
    prix: "1490 MAD / nuit",
    description: "Parfaite pour les familles, avec grand espace et coin salon.",
  },
];

function ChambreCard({ nom, image, prix, description }) {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={image} alt={nom} loading="lazy" />
      <div className={styles.content}>
        <h3 className={styles.nom}>{nom}</h3>
        <p className={styles.prix}>{prix}</p>
        <p className={styles.description}>{description}</p>
        <button type="button" className={styles.reserver}>
          Réserver
        </button>
      </div>
    </article>
  );
}

export default function Chambre() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Chambres</h2>
      <div className={styles.grid}>
        {chambres.map((chambre) => (
          <ChambreCard
            key={chambre.nom}
            nom={chambre.nom}
            image={chambre.image}
            prix={chambre.prix}
            description={chambre.description}
          />
        ))}
      </div>
    </section>
  );
}
