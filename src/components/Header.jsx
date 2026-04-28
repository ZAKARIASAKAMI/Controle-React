import style from "./Header.module.css";
import logo from "../assets/logo.png";

function Header() {
  return (
    <div className={style.header}>
      {/* LEFT */}
      <img className={style.logo} src={logo} alt="" />

      {/* CENTER */}
      <div className={style.centerSection}>
        <h1 className={style.title}>Hotel Lumiere</h1>

        <nav className={style.nav}>
          <a href="#" className={style.navLink}>
            Accueil
          </a>
          <a href="#" className={style.navLink}>
            Chambre
          </a>
          <a href="#" className={style.navLink}>
            Service
          </a>
          <a href="#" className={style.navLink}>
            Contact
          </a>
        </nav>
      </div>

      {/* RIGHT */}
      <div className={style.rightSection}>
        <button className={style.connectionBtn}>Connexion</button>
      </div>
    </div>
  );
}

export default Header;
