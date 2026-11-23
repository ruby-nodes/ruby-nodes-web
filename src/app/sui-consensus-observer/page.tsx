import JsonLd from "@/components/common/JsonLd";
import { organizationId, pageMetadata, siteUrl } from "@/lib/seo";
import type { Metadata } from "next";
import SuiConsensusObserver from "@/components/suiConsensusObserver/SuiConsensusObserver";

export const metadata: Metadata = pageMetadata(
  "/sui-consensus-observer",
  "Sui Consensus Observer Access & Managed Fullnodes | Ruby Nodes",
  "Lowest-latency Sui consensus access from OVH Frankfurt. Relay access is $800/month; managed fullnodes are $1,650/month including relay access. Direct peering coming soon.",
);

export default function SuiConsensusObserverPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": siteUrl("/sui-consensus-observer#service"),
          name: "Sui Consensus Observer Access & Managed Fullnodes",
          description:
            "Lowest-latency Sui consensus access from OVH Frankfurt. Relay access is $800/month; managed fullnodes are $1,650/month including relay access. Direct peering coming soon.",
          url: siteUrl("/sui-consensus-observer"),
          provider: { "@id": organizationId },
          offers: [
            {
              "@type": "Offer",
              name: "Relay access",
              price: "800",
              priceCurrency: "USD",
              url: siteUrl("/sui-consensus-observer#pricing"),
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: "800",
                priceCurrency: "USD",
                unitText: "month",
              },
            },
            {
              "@type": "Offer",
              name: "Managed fullnode including relay access",
              price: "1650",
              priceCurrency: "USD",
              url: siteUrl("/sui-consensus-observer#pricing"),
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: "1650",
                priceCurrency: "USD",
                unitText: "month",
              },
            },
          ],
        }}
      />
      <SuiConsensusObserver />
    </>
  );
}
