import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Contact</h2>
      <p className={styles.subtitle}>
      </p>

      <form className={styles.form}>
        <div className={styles.fieldsRow}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="name">
              Nom
            </label>
            <input
              id="name"
              className={styles.input}
              type="text"
              placeholder="Votre nom"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="email">
              Email
            </label>
            <input
              id="email"
              className={styles.input}
              type="email"
              placeholder="votre@email.com"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="street">
              La rue
            </label>
            <input
              id="street"
              className={styles.input}
              type="text"
              placeholder="Votre rue"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="phone">
              Numero
            </label>
            <input
              id="phone"
              className={styles.input}
              type="tel"
              placeholder="06 00 00 00 00"
            />
          </div>
        </div>

        <button type="button" className={styles.button}>
          Envoyer
        </button>
      </form>
    </section>
  );
}
