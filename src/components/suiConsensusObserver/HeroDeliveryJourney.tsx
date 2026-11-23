import styles from "./hero-delivery.module.css";

function Stage({
  number,
  role,
  title,
  detail,
}: {
  number: string;
  role: string;
  title: string;
  detail: string;
}) {
  return (
    <div className={styles.stage}>
      <span className={styles.ordinal}>{number}</span>
      <div>
        <span className={styles.role}>{role}</span>
        <strong>{title}</strong>
        <small>{detail}</small>
      </div>
    </div>
  );
}
function Transfer({ title, label }: { title: string; label: string }) {
  return (
    <div className={styles.transfer}>
      <span aria-hidden="true">↓</span>
      <strong>{title}</strong>
      <small>{label}</small>
    </div>
  );
}

export default function HeroDeliveryJourney() {
  return (
    <figure className={styles.panel} aria-labelledby="hero-journey-title">
      <header className={styles.header}>
        <span id="hero-journey-title">THE DELIVERY JOURNEY</span>
        <span>FRANKFURT / OVH</span>
      </header>
      <div className={styles.routes}>
        <div className={`${styles.route} ${styles.managed}`}>
          <div className={styles.routeHeading}>
            <h2>Managed</h2>
            <p>One private-network hop away.</p>
            <span>RUBY OPERATES THE FULLNODE</span>
          </div>
          <Stage
            number="01"
            role="SOURCE"
            title="Ruby relay"
            detail="Validator consensus data"
          />
          <Transfer title="Private vRack" label="OVH Frankfurt" />
          <Stage
            number="02"
            role="PROCESS"
            title="Managed fullnode"
            detail="Ruby operates"
          />
          <Transfer title="Application access" label="Your integration" />
          <Stage
            number="03"
            role="CONSUME"
            title="Your application"
            detail="Your integration"
          />
          <div className={styles.benefit}>
            Nearby infrastructure.
            <br />
            Relay access included.
          </div>
        </div>
        <div className={styles.route}>
          <div className={styles.routeHeading}>
            <h2>Relay</h2>
            <p>Data to your infrastructure.</p>
            <span>YOU OPERATE THE FULLNODE</span>
          </div>
          <Stage
            number="01"
            role="SOURCE"
            title="Ruby validator"
            detail="Sui consensus"
          />
          <Transfer title="Private network" label="OVH Frankfurt" />
          <Stage
            number="02"
            role="FORWARD"
            title="Ruby relay"
            detail="Ruby operates"
          />
          <Transfer title="Relay feed" label="To your infrastructure" />
          <Stage
            number="03"
            role="PROCESS"
            title="Customer fullnode"
            detail="You operate"
          />
          <Transfer title="Application access" label="Your integration" />
          <Stage
            number="04"
            role="CONSUME"
            title="Your application"
            detail="Your integration"
          />
        </div>
      </div>
      <figcaption className={styles.caption}>
        <strong>OVH Frankfurt · Lowest latency</strong>
        <span>
          Managed fullnodes include relay access over private vRack networking.
        </span>
      </figcaption>
    </figure>
  );
}
