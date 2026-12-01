import type { Metadata } from "next";
import JsonLd from "@/components/common/JsonLd";
import GenLayerService from "@/components/genlayer/GenLayerService";
import { organizationId, pageMetadata, siteUrl } from "@/lib/seo";

const description =
  "GenLayer validator operations for investment funds and GEN holders. Validators since Asimov, automated deployment and proprietary LLM configuration analysis.";

export const metadata: Metadata = pageMetadata(
  "/genlayer-node-as-a-service",
  "GenLayer Node as a Service | Ruby Nodes",
  description,
);

export default function GenLayerServicePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": siteUrl("/genlayer-node-as-a-service#service"),
          name: "GenLayer Node as a Service",
          description,
          url: siteUrl("/genlayer-node-as-a-service"),
          provider: { "@id": organizationId },
          serviceType: "Managed GenLayer validator operations",
        }}
      />
      <GenLayerService />
    </>
  );
}
