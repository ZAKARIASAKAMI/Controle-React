import style from "./Accueil.module.css";
import image from "../assets/p1.png";

function Accueil() {
  return (
    <div className={style.container}>
      {/* LEFT IMAGE */}
      <div className={style.left}>
        <img src={image} alt="hotel" />
      </div>

      {/* RIGHT TEXT */}
      <div className={style.right}>
        <h2>À propos</h2>
        <p>
          Bienvenue à Hotel Lumiere. Notre hôtel vous offre une expérience
          unique avec des chambres confortables, des services de qualité et un
          accueil chaleureux. Profitez de votre séjour dans un cadre élégant et
          relaxant.
        </p>
      </div>
    </div>
  );
}

export default Accueil;
