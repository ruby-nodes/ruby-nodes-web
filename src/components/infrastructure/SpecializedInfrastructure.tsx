import Link from "next/link";
import Container from "@/components/common/Container";

const services = [
  {
    name: "GenLayer Node as a Service",
    context: "Validators since Asimov",
    description:
      "Managed validators for investment funds and GEN holders, with automated deployment and our own LLM usage and cost analyzer.",
    href: "/genlayer-node-as-a-service",
    link: "Explore GenLayer validators",
  },
  {
    name: "Sui Consensus Observer",
    context: "Consensus access · Frankfurt",
    description:
      "Access consensus blocks that can arrive before execution through a relay or managed fullnode in Frankfurt.",
    href: "/sui-consensus-observer",
    link: "Explore Consensus Observer",
  },
  {
    name: "Sui Validator Transaction Stream",
    context: "Transaction data · Frankfurt",
    description:
      "Receive transactions, effects and events after validator execution through direct or relay access.",
    href: "/sui-validator-transaction-stream",
    link: "Explore transaction streaming",
  },
];

export default function SpecializedInfrastructure() {
  return (
    <section
      className="py-16"
      aria-labelledby="specialized-infrastructure-title"
    >
      <Container>
        <h2 id="specialized-infrastructure-title" className="text-xl font-bold">
          Specialized infrastructure
        </h2>
        <p className="mt-4 max-w-3xl leading-7 text-c-text-inactive">
          Network-specific services for validator owners and application teams.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.href}
              className="flex flex-col rounded-md border border-c-menu-border bg-c-container p-7 md:p-8"
            >
              <p className="mb-3 text-sm font-bold text-c-primary-text">
                {service.context}
              </p>
              <h3 className="text-lg font-bold">{service.name}</h3>
              <p className="mb-6 mt-4 leading-7 text-c-text-inactive">
                {service.description}
              </p>
              <Link
                className="mt-auto inline-flex min-h-11 items-center self-start font-bold text-c-primary-text underline underline-offset-4 hover:text-c-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                href={service.href}
              >
                {service.link}
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
