import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/common/Container";
import styles from "@/components/suiConsensusObserver/observer.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/sui-validator-transaction-stream",
  "Sui Validator Transaction Stream | Ruby Nodes",
  "Stream Sui transactions, effects and events after validator execution. Direct and relay access in Frankfurt; contact Ruby Nodes for pricing.",
);

const contact =
  "mailto:peter@rubynodes.io?subject=Sui%20validator%20transaction%20stream%20enquiry";

export default function SuiValidatorTransactionStreamPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="stream-title">
        <Container>
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>
                Sui validator transaction stream · Available
              </p>
              <h1 id="stream-title">
                See what happened
                <br />
                <span>after execution.</span>
              </h1>
              <p className={styles.lead}>
                Receive transactions, effects and events emitted after validator
                execution, without waiting for checkpoint certification. Direct
                and relay access are available in Frankfurt, optimized for low
                latency.
              </p>
              <div className={styles.actions}>
                <a className={styles.primary} href={contact}>
                  Contact for pricing <span aria-hidden="true">↗</span>
                </a>
                <a className={styles.secondary} href="#compare">
                  Compare data paths <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className={styles.heroFacts}>
                <span>Direct or relay access</span>
                <span>gRPC client</span>
                <span>Frankfurt</span>
              </div>
            </div>
            <div className={styles.study}>
              <div className={styles.studyHeader}>
                <span>VALIDATOR TRANSACTION STREAM</span>
                <strong>Execution, then data.</strong>
              </div>
              <dl>
                <div>
                  <dt>Data</dt>
                  <dd>Transactions, effects and events</dd>
                </div>
                <div>
                  <dt>Access</dt>
                  <dd>Direct or relay</dd>
                </div>
                <div>
                  <dt>Finality</dt>
                  <dd>The stream is not itself proof of certified finality</dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.intro} aria-labelledby="integration-title">
        <Container>
          <div className={styles.introGrid}>
            <div>
              <p className={styles.eyebrow}>Build with the stream</p>
              <h2 id="integration-title">
                Your application.
                <br />
                Your gRPC client.
              </h2>
            </div>
            <div>
              <p>
                Connect with a gRPC client rather than running your own fullnode
                for the stream. Your application may still need access to a
                fullnode for recovery or verification.
              </p>
              <p>
                Use transaction and execution data in trading systems,
                monitoring tools or data pipelines. Discuss your workload,
                integration and access requirements with Ruby before choosing a
                path.
              </p>
              <p>
                Developed with input from the Mysten Labs/Sui team.{" "}
                <a
                  className={styles.secondary}
                  href="https://github.com/MystenLabs/sui/pull/28794"
                >
                  View the Sui source change <span aria-hidden="true">↗</span>
                </a>
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="compare"
        className={styles.discovery}
        aria-labelledby="compare-title"
      >
        <Container>
          <div className={styles.discoveryInner}>
            <div>
              <p className={styles.eyebrow}>Two distinct data paths</p>
              <h2 id="compare-title">Need an earlier view of consensus?</h2>
            </div>
            <div className={styles.discoveryContent}>
              <p>
                Consensus Observer can receive consensus blocks before
                execution, when transaction outcomes are still uncertain. The
                validator transaction stream instead provides execution data
                afterwards; it is not itself proof of certified finality.
              </p>
              <p>
                Observer relay access and managed fullnodes are available.
                Direct observer peering is coming soon.
              </p>
              <div className={styles.discoveryAction}>
                <Link className={styles.primary} href="/sui-consensus-observer">
                  Explore Consensus Observer <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="access-title">
        <Container>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>Choose your access</p>
              <h2 id="access-title">Connect to the stream.</h2>
            </div>
            <p>
              Direct and relay access are live. Contact us to discuss
              integration and pricing for your application.
            </p>
          </div>
          <div className={styles.benefitGrid}>
            <article>
              <span className={styles.number}>01 / DIRECT</span>
              <h3>Direct access</h3>
              <p>Discuss a direct connection to the validator stream.</p>
            </article>
            <article>
              <span className={styles.number}>02 / RELAY</span>
              <h3>Relay access</h3>
              <p>Discuss access to the validator stream through a relay.</p>
            </article>
            <article>
              <span className={styles.number}>03 / EXPLORATORY</span>
              <h3>Multiple validators</h3>
              <p>
                Aggregating streams from multiple validators is being explored.
                Availability, design and pricing are not established.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className={styles.contact} aria-labelledby="contact-title">
        <Container>
          <div className={styles.contactInner}>
            <p className={styles.eyebrow}>Start a conversation</p>
            <h2 id="contact-title">Tell us what you’re building.</h2>
            <p>
              Share your application, preferred access path and integration
              needs. Contact us for pricing.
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
