import Container from "@/components/common/Container";
import Link from "next/link";
import styles from "./observer.module.css";
import HeroDeliveryJourney from "./HeroDeliveryJourney";

const contact =
  "mailto:peter@rubynodes.io?subject=Sui%20ConsensusObserver%20enquiry";

const plans = [
  {
    number: "01",
    name: "Relay access",
    price: "$800",
    scope: "For teams running their own observer.",
    features: [
      "Connect through a Ruby-operated relay",
      "One organization · one active observer peer",
      "Coordinated onboarding and catch-up",
    ],
    action: "Discuss relay access",
  },
  {
    number: "02",
    name: "Managed infrastructure",
    price: "$1,650",
    scope: "Ruby hosts and operates the node.",
    features: [
      "Dedicated fullnode infrastructure",
      "Frankfurt deployment with private vRack networking",
      "Relay access included — no additional relay fee",
    ],
    action: "Plan a managed deployment",
  },
  {
    number: "03",
    name: "Direct peering",
    price: "Coming soon",
    comingSoon: true,
    scope: "A direct connection to Ruby’s validator.",
    features: [
      "Peer with the validator’s observer feed",
      "One approved active observer peer",
      "Pricing to be announced",
    ],
    action: "Enquire about direct peering",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className={styles.eyebrow}>{children}</p>;
}

export function SuiConsensusTeaser() {
  return (
    <section className={styles.teaser} aria-labelledby="sui-teaser-title">
      <Container>
        <div className={styles.teaserInner}>
          <div>
            <Eyebrow>Sui Consensus Observer · Frankfurt</Eyebrow>
            <h2 id="sui-teaser-title">Get closer to Sui consensus.</h2>
            <p>
              Relay access and managed fullnodes in Frankfurt. Direct
              validator peering is coming soon.
            </p>
          </div>
          <Link className={styles.primary} href="/sui-consensus-observer">
            Explore the service <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}

export default function SuiConsensusObserver() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="sui-title">
        <Container>
          <div className={styles.heroGrid}>
            <div>
              <Eyebrow>Sui Consensus Observer</Eyebrow>
              <h1 id="sui-title">
                Get closer to
                <br />
                Sui <span>consensus.</span>
              </h1>
              <p className={styles.lead}>
                Connect your observer through Ruby’s relay, or choose a
                Ruby-managed fullnode in Frankfurt with private vRack
                networking and relay access included. Direct validator peering
                is coming soon.
              </p>
              <div className={styles.actions}>
                <a className={styles.primary} href={contact}>
                  Discuss your setup <span aria-hidden="true">↗</span>
                </a>
                <a className={styles.secondary} href="#pricing">
                  Compare options <span aria-hidden="true">↓</span>
                </a>
                <a className={styles.secondary} href="#effects-discovery">
                  Transaction effects stream <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className={styles.heroFacts}>
                <span>Access to validator data</span>
                <span>Frankfurt</span>
                <span>From $800 / month</span>
              </div>
            </div>
            <HeroDeliveryJourney />
          </div>
        </Container>
      </section>

      <section className={styles.intro}>
        <Container>
          <div className={styles.introGrid}>
            <div>
              <Eyebrow>A second path to network activity</Eyebrow>
              <h2>
                Consensus data.
                <br />
                Alongside checkpoint sync.
              </h2>
            </div>
            <div>
              <p>
                A Consensus Observer is a Sui fullnode that receives and
                processes consensus blocks through an observer connection, in
                addition to its normal checkpoint-based state synchronization.
                These blocks can be observed before execution, when transaction
                outcomes are not yet known.
              </p>
              <p>
                It gives trading teams, data platforms and infrastructure
                operators another data path for custom processing. It remains a
                fullnode, with no validator voting power. How your application
                consumes the data depends on your node and integration; ordinary
                RPC methods do not automatically expose raw consensus blocks.
                Developed with input from the Mysten Labs/Sui team.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="effects-discovery"
        className={styles.discovery}
        aria-labelledby="effects-discovery-title"
      >
        <Container>
          <div className={styles.discoveryInner}>
            <div>
              <Eyebrow>Validator transaction stream · Available</Eyebrow>
              <h2 id="effects-discovery-title">
                Need transaction effects after execution?
              </h2>
            </div>
            <div className={styles.discoveryContent}>
              <p>
                Ruby offers a validator transaction and effects stream alongside
                its Consensus Observer service. Receive transaction information
                after validator execution, without waiting for checkpoint
                certification. The stream is distinct from the observer&apos;s
                pre-execution consensus data and is not itself proof of
                certified finality.
              </p>
              <p>
                Compare the two data paths to choose what your application
                needs.
              </p>
              <div className={styles.discoveryAction}>
                <Link
                  className={styles.primary}
                  href="/sui-validator-transaction-stream"
                >
                  Explore the transaction stream{" "}
                  <span aria-hidden="true">↗</span>
                </Link>
                <p className={styles.discoveryNotice}>
                  Direct and relay access are available. Contact us for pricing.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="deployment-title">
        <Container>
          <div className={styles.sectionHeading}>
            <div>
              <Eyebrow>Location is part of the architecture</Eyebrow>
              <h2 id="deployment-title">
                Less network distance.
                <br />
                Less infrastructure to manage.
              </h2>
            </div>
            <p>
              Run your own observer wherever your application needs it, or
              discuss dedicated infrastructure close to Ruby’s Frankfurt
              validator.
            </p>
          </div>
          <div className={styles.benefitGrid}>
            <article>
              <span className={styles.number}>01 / CONNECT</span>
              <h3>Choose your data path</h3>
              <p>
                Connect through Ruby’s relay with your own observer or a
                Ruby-managed fullnode. Direct validator peering is coming soon,
                with pricing to be announced.
              </p>
            </article>
            <article>
              <span className={styles.number}>02 / LOCATE</span>
              <h3>Bring the node closer</h3>
              <p>
                Ruby can deploy and operate your fullnode in Frankfurt with
                private vRack connectivity. The goal is to reduce network
                distance and operational workload.
              </p>
            </article>
            <article>
              <span className={styles.number}>03 / MEASURE</span>
              <h3>Validate what improves</h3>
              <p>
                Evaluate arrival timing, completeness and recovery against your
                application’s baseline. A more involved deployment should
                demonstrate useful value.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className={styles.research} aria-labelledby="research-title">
        <Container>
          <div className={styles.researchGrid}>
            <div>
              <Eyebrow>Connectivity research</Eyebrow>
              <h2 id="research-title">
                Location deserves
                <br />
                measurement.
              </h2>
              <p>
                We have compared validator connectivity across regions,
                including London and Frankfurt. Deploy alongside Ruby’s
                infrastructure in Frankfurt with private vRack networking,
                or connect your own observer through our relay.
              </p>
            </div>
            <div className={styles.study}>
              <div className={styles.studyHeader}>
                <span>CONNECTIVITY RESEARCH</span>
                <strong>London &amp; Frankfurt</strong>
              </div>
              <dl>
                <div>
                  <dt>London</dt>
                  <dd>Quorum-threshold connectivity proxy studied</dd>
                </div>
                <div>
                  <dt>Frankfurt</dt>
                  <dd>Infrastructure deployment</dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="pricing"
        className={`${styles.section} ${styles.pricing}`}
        aria-labelledby="pricing-title"
      >
        <Container>
          <div className={styles.sectionHeading}>
            <div>
              <Eyebrow>Choose how you connect</Eyebrow>
              <h2 id="pricing-title">Start with the path you need.</h2>
            </div>
            <p>
              USD per month. Deployment scope, connection requirements and any
              setup work are confirmed before agreement.
            </p>
          </div>
          <div className={styles.pricingGrid}>
            {plans.map((plan) => (
              <article className={styles.plan} key={plan.number}>
                <span className={styles.number}>
                  {plan.number} /{" "}
                  {plan.number === "02" ? "WE OPERATE" : "YOU OPERATE"}
                </span>
                <h3>{plan.name}</h3>
                <p className={styles.scope}>{plan.scope}</p>
                <div className={styles.price}>
                  <strong>{plan.price}</strong>
                  {!plan.comingSoon && <span>/ month</span>}
                </div>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a className={styles.planCta} href={contact}>
                  {plan.action} <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
          <div className={styles.future}>
            <div>
              <span className={styles.number}>04 / IN DEVELOPMENT</span>
              <h3>Multiple validators. One potential feed.</h3>
              <p>
                We’re exploring whether data from multiple participating
                validators could be aggregated. Availability, design,
                performance and pricing are not yet established.
              </p>
            </div>
            <a className={styles.secondary} href={contact}>
              Discuss aggregation <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Container>
      </section>

      <section className={styles.operations} aria-labelledby="operations-title">
        <Container>
          <div className={styles.introGrid}>
            <div>
              <Eyebrow>Find the right fit</Eyebrow>
              <h2 id="operations-title">Frequently asked questions</h2>
              <p>
                Compare the data path, hosting options and level of management
                that make sense for your application.
              </p>
            </div>
            <div className={styles.faq}>
              <details>
                <summary>
                  How much faster is the feed than standard RPC?
                </summary>
                <p>
                  An observer adds a consensus-data path alongside checkpoint
                  synchronization, which can let your integration process
                  activity without waiting for checkpoint-based delivery. The
                  useful speed difference depends on the data you need and how
                  your application consumes it.
                </p>
              </details>
              <details>
                <summary>
                  Why choose private vRack networking over my own remote node?
                </summary>
                <p>
                  A Ruby-managed fullnode near our Frankfurt validator can use a
                  private vRack connection instead of a long public-network path
                  to a remote node. That reduces network distance and gives Ruby
                  responsibility for the agreed infrastructure operations.
                </p>
              </details>
              <details>
                <summary>
                  Relay or direct peering—which should I choose?
                </summary>
                <p>
                  Relay access costs $800/month for teams operating their own
                  observer. It connects your fullnode through a Ruby-operated
                  relay. Direct validator peering will offer a connection to
                  Ruby’s validator without the relay hop. Direct peering is
                  coming soon; pricing will be announced later.
                </p>
              </details>
              <details>
                <summary>Can Ruby run the fullnode for me?</summary>
                <p>
                  Yes. A managed fullnode costs $1,650/month, including relay
                  access. Ruby hosts and operates the node in Frankfurt with
                  private vRack networking. There is no additional $800 relay
                  fee. We confirm the deployment scope and integration with your
                  team before deployment.
                </p>
              </details>
              <details>
                <summary>Can I start small and upgrade later?</summary>
                <p>
                  Start with relay access if you already run an observer, then
                  move to a managed fullnode with relay access included as your
                  needs develop. Direct peering will be a future option once
                  available. We can compare options against your existing setup
                  so a larger deployment has a clear purpose for your
                  application.
                </p>
              </details>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.contact}>
        <Container>
          <div className={styles.contactInner}>
            <Eyebrow>Build your connection to Sui</Eyebrow>
            <h2>
              Tell us what your
              <br />
              application needs to see.
            </h2>
            <p>
              Share what you need to consume, where you run and what you want to
              improve. We’ll discuss a practical starting point.
            </p>
            <div className={styles.actions}>
              <a className={styles.primary} href={contact}>
                Contact Ruby Nodes <span aria-hidden="true">↗</span>
              </a>
              <a className={styles.secondary} href="https://t.me/pmensik">
                Message Ruby Nodes <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
