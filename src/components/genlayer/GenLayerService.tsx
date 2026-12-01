import type { ReactNode } from "react";
import Container from "@/components/common/Container";
import styles from "./genlayer.module.css";

const contact =
  "mailto:peter@rubynodes.io?subject=GenLayer%20validator%20enquiry";
const stakingDocs =
  "https://docs.genlayer.com/understand-genlayer-protocol/core-concepts/optimistic-democracy/staking";
const tokenomics =
  "https://portal.genlayer.foundation/assets/documents/genlayer-tokenomics-november-2026.pdf";

const history = [
  {
    name: "Asimov",
    label: "There from the beginning",
    text: "Operating validators since GenLayer’s first testnet, as the foundations of the network took shape.",
  },
  {
    name: "Bradbury",
    label: "Infrastructure meets inference",
    text: "Continuing through the next testnet as AI execution and model configuration became part of validator operations.",
  },
  {
    name: "Clarke",
    label: "Preparing for what comes next",
    text: "Carrying that experience into economic-layer testing and preparation for mainnet operations.",
  },
];

const operations = [
  {
    title: "Automated deployment",
    text: "Repeatable provisioning and configuration, with infrastructure sized for your validator workload.",
    detail: "A consistent starting point",
  },
  {
    title: "Ongoing validator operations",
    text: "Node monitoring, upgrade coordination and incident handling, with a clear technical point of contact.",
    detail: "An accountable operating team",
  },
  {
    title: "Inference configuration",
    text: "Model selection, provider configuration and fallback strategies that account for cost, reliability and execution outcomes.",
    detail: "Built for GenLayer’s AI workloads",
  },
  {
    title: "Reporting for your team",
    text: "Understand validator activity and inference usage, with coordinated reporting for multi-validator deployments.",
    detail: "Visibility across your deployment",
  },
];

const included = [
  "Automated deployment and configuration",
  "Monitoring and network upgrade management",
  "LLM usage and cost analysis",
  "Operator-reviewed tuning recommendations",
];

const faqs = [
  {
    question: "Who controls my GEN and rewards?",
    answer:
      "You retain the owner key, which controls stake, reward claims, exit and operator replacement. Ruby Nodes manages the operator key used for validator duties. Your owner key is not needed on our validator server.",
  },
  {
    question: "What does the management fee include?",
    answer:
      "The sample fee covers deployment, monitoring, upgrade management, LLM usage analysis and configuration recommendations. Hosting infrastructure, LLM/provider usage, external RPC, network gas and taxes are separate. We agree the full cost breakdown and operating scope with you before deployment.",
  },
  {
    question: "Does the minimum stake guarantee an active validator?",
    answer:
      "No. The documented minimum self-stake is 42,000 GEN per validator, and active-set selection depends on the network’s eligibility and weight rules. Purchasing managed operations does not guarantee selection, a Foundation delegation or a particular level of rewards.",
  },
  {
    question: "How does the GenLayer LLM Analyzer help?",
    answer:
      "It examines recorded model usage, latency, failures, retries and available cost data alongside execution outcomes. Our team uses those findings to identify inefficient execution paths and recommend configurations to test. Alternative models are evaluated before changes are applied; coverage depends on the records available.",
  },
  {
    question: "Can an investment fund run multiple validators?",
    answer:
      "Yes. We plan multi-validator deployments around your ownership, infrastructure and reporting requirements. Each validator needs its own qualifying self-stake and must meet network selection rules. Our sample fleet rate applies to deployments of three or more validators.",
  },
  {
    question: "What risks remain with a managed validator?",
    answer:
      "Staked GEN remains exposed to protocol penalties and slashing. Rewards depend on selection, participation and protocol rules. We define operational responsibilities, incident escalation and the treatment of operator-caused losses in the service agreement. LLM analysis does not guarantee savings or eliminate protocol risk.",
  },
];

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className={styles.eyebrow}>{children}</p>;
}

export default function GenLayerService() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="genlayer-title">
        <Container>
          <div className={styles.heroGrid}>
            <div>
              <Eyebrow>GenLayer node as a service</Eyebrow>
              <h1 id="genlayer-title">
                Your GenLayer validator.
                <span>Operated by Ruby Nodes.</span>
              </h1>
              <p className={styles.lead}>
                Managed validators for investment funds, treasuries and GEN
                holders. You control your stake. We handle deployment,
                monitoring and inference configuration.
              </p>
              <div className={styles.actions}>
                <a className={styles.primary} href={contact}>
                  Discuss your validator
                </a>
                <a className={styles.secondary} href="#pricing">
                  Explore sample pricing
                </a>
              </div>
              <p className={styles.heroNote}>
                GenLayer genesis validator team. Participating since Asimov.
              </p>
            </div>

            <div className={styles.ownership}>
              <div className={styles.diagramHeader}>
                <span>One validator. Clear responsibilities.</span>
                <span className={styles.diagramLabel}>Owner / operator</span>
              </div>
              <div className={styles.ownerBlock}>
                <p className={styles.blockLabel}>You control</p>
                <h2>Your stake. Your owner key.</h2>
                <div className={styles.permissions}>
                  <span>Stake &amp; claims</span>
                  <span>Exit &amp; operator choice</span>
                </div>
              </div>
              <div className={styles.connection}>
                <span aria-hidden="true" />
                <p>Assign validator operation</p>
                <span aria-hidden="true" />
              </div>
              <div className={styles.operatorBlock}>
                <p className={styles.blockLabel}>Ruby operates</p>
                <h2>The node. The inference setup.</h2>
                <div className={styles.permissions}>
                  <span>Deployment &amp; upgrades</span>
                  <span>Monitoring &amp; LLM analysis</span>
                </div>
              </div>
              <p className={styles.diagramFooter}>
                You keep the owner key. We run the operator key.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <div className={styles.proofStrip}>
        <Container>
          <ul className={styles.proofList} aria-label="Ruby Nodes experience">
            <li>
              <strong>Since Asimov</strong>
              <span>GenLayer’s first testnet</span>
            </li>
            <li>
              <strong>Genesis validators</strong>
              <span>Committed from the start</span>
            </li>
            <li>
              <strong>Automated deployment</strong>
              <span>Repeatable infrastructure</span>
            </li>
          </ul>
        </Container>
      </div>

      <section className={styles.section} aria-labelledby="experience-title">
        <Container>
          <div className={styles.sectionHeading}>
            <div>
              <Eyebrow>Experience through every stage</Eyebrow>
              <h2 id="experience-title">
                Here since the first testnet.
                <br />
                Building for the long term.
              </h2>
            </div>
            <p>
              Our GenLayer experience spans the infrastructure, inference and
              economic layers. We bring that continuity to your deployment.
            </p>
          </div>
          <ol className={styles.timeline}>
            {history.map((item) => (
              <li key={item.name}>
                <span className={styles.timelineMarker} aria-hidden="true" />
                <h3>{item.name}</h3>
                <p className={styles.timelineLabel}>{item.label}</p>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section
        className={styles.operationsSection}
        aria-labelledby="operations-title"
      >
        <Container>
          <div className={styles.operationsGrid}>
            <div className={styles.operationsIntro}>
              <Eyebrow>Built for funds and GEN holders</Eyebrow>
              <h2 id="operations-title">
                Own the validator.
                <br />
                Leave the operations to us.
              </h2>
              <p>
                Participate in GenLayer with an experienced operating team,
                automated infrastructure and a clear view of your deployment.
              </p>
              <a href={contact} className={styles.textLink}>
                Plan your deployment
              </a>
            </div>
            <div className={styles.operationRows}>
              {operations.map((item) => (
                <article key={item.title}>
                  <p className={styles.rowLabel}>{item.detail}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="analyzer-title">
        <Container>
          <div className={styles.analyzer}>
            <div className={styles.analyzerIntro}>
              <div>
                <Eyebrow>Our own GenLayer LLM Analyzer</Eyebrow>
                <h2 id="analyzer-title">
                  Measure the cost
                  <br />
                  of consensus.
                </h2>
              </div>
              <div>
                <p>
                  Model choice is an operating decision. Our analysis engine
                  connects recorded model usage, retries, latency and available
                  inference costs with execution outcomes.
                </p>
                <p>
                  We use that evidence to identify inefficient fallbacks and
                  recommend LLM configurations worth testing for your workloads.
                </p>
              </div>
            </div>
            <ol className={styles.analysisFlow}>
              <li>
                <span className={styles.flowLabel}>Observe</span>
                <h3>Understand each execution</h3>
                <p>
                  See which models answer, how long they take and where attempts
                  fail.
                </p>
              </li>
              <li>
                <span className={styles.flowLabel}>Compare</span>
                <h3>Put cost beside outcomes</h3>
                <p>
                  Find expensive paths, retry overhead and opportunities for a
                  better model mix.
                </p>
              </li>
              <li>
                <span className={styles.flowLabel}>Refine</span>
                <h3>Make informed changes</h3>
                <p>
                  Review recommendations with our operators and test
                  alternatives before deployment.
                </p>
              </li>
            </ol>
            <div className={styles.analyzerFooter}>
              <p>
                Analysis follows the available telemetry. Configuration changes
                are reviewed by an operator and validated against your workload.
              </p>
              <a href={contact} className={styles.textLink}>
                Discuss your LLM setup
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="pricing"
        className={styles.pricingSection}
        aria-labelledby="pricing-title"
      >
        <Container>
          <div className={styles.sectionHeading}>
            <div>
              <Eyebrow>Sample management fees</Eyebrow>
              <h2 id="pricing-title">
                Straightforward management.
                <br />
                Clear cost boundaries.
              </h2>
            </div>
            <p>
              Start with one validator or coordinate a fleet. The same operating
              discipline, sized to your needs.
            </p>
          </div>
          <div className={styles.pricingGrid}>
            <article className={styles.plan}>
              <p className={styles.planLabel}>Managed validator</p>
              <h3>For your first deployment</h3>
              <p className={styles.planSize}>One or two validators</p>
              <p className={styles.price}>
                <strong>$199</strong>
                <span>per validator / month</span>
              </p>
              <p className={styles.sampleLabel}>Sample management fee · USD</p>
              <ul>
                {included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a href={contact} className={styles.planButton}>
                Discuss a validator
              </a>
            </article>
            <article className={`${styles.plan} ${styles.fleetPlan}`}>
              <p className={styles.planLabel}>Fund deployment</p>
              <h3>One team for your fleet</h3>
              <p className={styles.planSize}>Three or more validators</p>
              <p className={styles.price}>
                <strong>$149</strong>
                <span>per validator / month</span>
              </p>
              <p className={styles.sampleLabel}>Sample management fee · USD</p>
              <ul>
                {included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
                <li>Coordinated fleet management and reporting</li>
              </ul>
              <p className={styles.fleetMinimum}>
                Three validators: $447/month in management fees.
              </p>
              <a href={contact} className={styles.primary}>
                Plan a fund deployment
              </a>
            </article>
          </div>
          <div className={styles.pricingNotes}>
            <p>
              <strong>Separate from management:</strong> hosting infrastructure,
              LLM/provider usage, external RPC services, network gas, applicable
              taxes and your GEN stake.
            </p>
            <p>
              Illustrative pricing. Final scope and the full cost breakdown are
              confirmed by quotation before deployment.
            </p>
          </div>
          <p className={styles.customPlan}>
            Need a larger deployment or a dedicated operating arrangement?{" "}
            <a href={contact}>Discuss your requirements.</a>
          </p>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="requirements-title">
        <Container>
          <div className={styles.requirements}>
            <div>
              <Eyebrow>Before you deploy</Eyebrow>
              <h2 id="requirements-title">
                Bring your stake.
                <br />
                Keep your control.
              </h2>
              <p>
                Managed operation runs your own validator. Delegating GEN to an
                existing validator is a different way to participate.
              </p>
            </div>
            <div className={styles.stakePanel}>
              <p className={styles.stakeValue}>
                42,000 <span>GEN</span>
              </p>
              <p className={styles.stakeLabel}>
                Documented minimum self-stake per validator
              </p>
              <p>
                Eligibility and active-set selection depend on network rules.
                Minimum stake alone does not guarantee a seat. Protocol
                parameters may change through governance.
              </p>
              <div className={styles.sourceLinks}>
                <a href={stakingDocs}>GenLayer staking documentation</a>
                <a href={tokenomics}>November 2026 tokenomics</a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.faqSection} aria-labelledby="faq-title">
        <Container>
          <div className={styles.faqGrid}>
            <div>
              <Eyebrow>Common questions</Eyebrow>
              <h2 id="faq-title">
                Know your setup.
                <br />
                Know your operator.
              </h2>
              <p className={styles.faqIntro}>
                A clear agreement on ownership, costs and responsibilities comes
                before your deployment.
              </p>
            </div>
            <div className={styles.faqList}>
              {faqs.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section
        className={styles.contactSection}
        aria-labelledby="contact-title"
      >
        <Container>
          <div className={styles.contactInner}>
            <div>
              <Eyebrow>Your next step</Eyebrow>
              <h2 id="contact-title">
                Build your GenLayer position
                <br />
                with a team there from the start.
              </h2>
              <p>
                Tell us your validator count, timeline and reporting needs.
                We’ll put together your deployment plan.
              </p>
            </div>
            <div className={styles.contactActions}>
              <a href={contact} className={styles.primary}>
                Talk to us
              </a>
              <a href={contact} className={styles.contactEmail}>
                peter@rubynodes.io
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
