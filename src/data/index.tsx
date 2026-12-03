import React from "react";
import { AboutUsData, FaqData, HeroData, StakingData, SuccessStoriesData } from "./types";
import FantomIcon from "@/assets/staking/fantom.svg";
import SonicIcon from "@/assets/staking/sonic.svg";
import JoystreamIcon from "@/assets/staking/joystream.svg";
import SwisstronikIcon from "@/assets/staking/swisstronik.svg";
import HyperbridgeIcon from "@/assets/staking/hyperbridge.svg";
import AcurastIcon from "@/assets/staking/acurast.svg";
import BifrostIcon from "@/assets/staking/bifrost.svg";
import CentrifugeIcon from "@/assets/staking/centrifuge.svg";
import HydrationIcon from "@/assets/staking/hydration.svg";
import InterlayIcon from "@/assets/staking/interlay.svg";
import KusamaIcon from "@/assets/staking/kusama.svg";
import MoonbeamIcon from "@/assets/staking/moonbeam.svg";
import PolkadotIcon from "@/assets/logos/polkadot.png";
import ZeitgeistIcon from "@/assets/staking/zeitgeist.svg";
import EquitoIcon from "@/assets/staking/equito.png";
import KiltIcon from "@/assets/staking/kilt.png";
import AvailIcon from "@/assets/staking/avail.svg";
import VaraIcon from "@/assets/staking/vara.png";
import SoraIcon from "@/assets/staking/sora.png";
import ReefIcon from "@/assets/staking/reef.png";
import NeutaroIcon from "@/assets/staking/neutaro.png";
import CardanoIcon from "@/assets/staking/cardano.png";
import IkaIcon from "@/assets/staking/IKA.svg";
import EthereumIcon from "@/assets/staking/ethereum.png";
import BaseIcon from "@/assets/staking/base.png";
import ArbitrumIcon from "@/assets/staking/arbitrum.png";
import OptimismIcon from "@/assets/staking/optimism.png";
import EnergyWebIcon from "@/assets/logos/energy-web.png";
import PeaqIcon from "@/assets/staking/peaq.svg";
import WalrusIcon from "@/assets/staking/walrus.svg";
import FuelIcon from "@/assets/staking/fuel.png";
import SealIcon from "@/assets/staking/seal.svg";
import SomniaIcon from "@/assets/staking/somnia.svg";
import ZerogIcon from "@/assets/staking/zerog.png";
import zkVerifyIcon from "@/assets/staking/zkVerify.svg";
import BSCIcon from "@/assets/staking/BNB_chain.png";
import RootIcon from "@/assets/staking/Root_network.svg";
import HyperliquidIcon from "@/assets/staking/hyperliquid.svg";
import SolanaIcon from "@/assets/logos/solana.svg";
import BNBIcon from "@/assets/logos/bnb-chain.svg";
import SuiIcon from "@/assets/logos/sui.svg";
import CantonIcon from "@/assets/logos/canton.svg";
import EspressoIcon from "@/assets/logos/espresso.png";
import PharosIcon from "@/assets/logos/pharos.png";
import MonadIcon from "@/assets/logos/monad.svg";
import ZeroIcon from "@/assets/logos/zero.png";

const heroData = {
  title: (
    <span>
      Institutional-grade
      <br />
      blockchain infrastructure
    </span>
  ),
  description:
    "Dedicated validator, RPC and protocol infrastructure for financial institutions and blockchain networks. We operate our own high-performance hardware across multiple continents, backed by 24/7 monitoring and service-level commitments.",
  cta: {
    label: "Discuss your requirements",
    href: "mailto:peter@rubynodes.io?subject=Institutional%20infrastructure%20enquiry",
  },
} satisfies HeroData;

const aboutUsData = {
  title: "An accountable infrastructure partner",
  description: `
  Ruby Nodes has operated blockchain infrastructure since 2020. Led by founders Pavel and Petr, our team combines deep protocol knowledge with backend and infrastructure engineering. We progressed from cloud deployments to globally distributed, high-efficiency bare-metal systems and now support networks from validators and RPCs to sequencers, bootnodes and bridge relayers.
  `,
  cta: {
    label: "Contact the team",
    href: "mailto:peter@rubynodes.io?subject=Infrastructure%20enquiry",
  },
} satisfies AboutUsData;

const stakingData = {
  title: "Staking",
  tabFilter: {
    label: "Projects:",
  },
  items: {
    "Non-EVM": [
      {
        project: {
          img: {
            src: SuiIcon,
            alt: "Sui",
          },
          href: "https://sui.io/",
        },
        description:
          "Sui is a next-generation smart contract platform with high throughput, low latency, and an asset-oriented programming model powered by Move. It offers horizontal scaling and sub-second finality, making it ideal for on-chain use cases like DeFi, gaming, and real-world asset tokenization.",
        button: {
          label: "Learn more",
          href: "https://sui.io/",
        },
      },
      {
        project: {
          img: {
            src: WalrusIcon,
            alt: "Walrus",
          },
          href: "https://wal.app/",
        },
        description:
          "Walrus is a high-performance decentralized storage network built on Sui, designed for fast reads, instant writes, and onchain verification. It enables AI, DeFi, and gaming applications to store and access data efficiently, outperforming traditional Web2 and Web3 storage solutions.",
        button: {
          label: "Learn more",
          href: "https://wal.app/",
        },
      },
      {
        project: {
          img: {
            src: IkaIcon,
            alt: "IKA",
          },
          href: "https://ika.xyz/",
        },
        description:
          "Ika is a sub-second multi-party computation network that enables secure, zero-trust cross-chain coordination on Sui. By leveraging breakthrough 2PC-MPC cryptography, Ika powers native asset control, decentralized custody, and instant interoperability across Bitcoin, Ethereum, and modern blockchains.",
        button: {
          label: "Learn more",
          href: "https://ika.xyz/",
        },
      },
      {
        project: {
          img: {
            src: SealIcon,
            alt: "Seal",
          },
          href: "https://seal.mystenlabs.com/",
        },
        description:
          "Seal is a decentralized secrets management and privacy protocol for Sui. Using on-chain policy-enforced threshold encryption, Seal enables secure storage, flexible access control, and privacy-preserving data sharing—empowering next-gen Web3 applications with true programmable privacy.",
        button: {
          label: "Learn more",
          href: "https://seal.mystenlabs.com/",
        },
      },
        {
          project: {
            img: {
              src: CardanoIcon,
              alt: "Cardano",
            },
            href: "https://cardano.org/",
          },
          description:
            "Cardano is a proof-of-stake blockchain platform that utilizes the UTXO model for secure and scalable transactions, aiming to power a range of decentralized applications.",
          button: {
            label: "Learn more",
            href: "https://cardano.org/",
          },
      },
    ],
    EVM: [
      {
        project: {
          img: {
            src: EthereumIcon,
            alt: "Ethereum",
          },
          href: "https://ethereum.org/",
        },
        description:
          "Ethereum is the most popular decentralized open-source blockchain platform with smart contract functionality.",
        button: {
          label: "Learn more",
          href: "https://ethereum.org/",
        },
      },
      {
        project: {
          img: {
            src: PharosIcon,
            alt: "Pharos",
          },
          href: "https://www.pharos.xyz/",
        },
        description:
          "Pharos is the fastest EVM-compatible L1 optimized for real-world assets (RWAs) and cross-chain liquidity, unifying Web2 and Web3 at scale.",
        button: {
          label: "Learn more",
          href: "https://www.pharos.xyz/",
        },
      },
      {
        project: {
          img: {
            src: MonadIcon,
            alt: "Monad",
          },
          href: "https://monad.xyz/",
        },
        description:
          "Monad is a high-performance Layer-1 blockchain that is fully EVM-compatible, delivering 10,000 TPS with 1-second block times through parallel execution and deferred execution techniques.",
        button: {
          label: "Learn more",
          href: "https://monad.xyz/",
        },
      },
      {
        project: {
          img: {
            src: SonicIcon,
            alt: "Sonic",
          },
          href: "https://soniclabs.com/",
        },
        description:
          "Sonic, previously Fantom, is a highest-performing EVM L1 blockchain platform with low transaction costs. It offers DeFi, NFTs, and GameFi applications.",
        button: {
          label: "Learn more",
          href: "https://soniclabs.com/",
        },
      },
            {
        project: {
          img: {
            src: FuelIcon,
            alt: "Fuel",
          },
          href: "https://fuel.network/",
        },
        description:
          "Fuel Ignition is a high-performance Ethereum layer-2 rollup, designed for maximum speed and flexible throughput via its FuelVM, enabling home verification and scalable dApps.",
        button: {
          label: "Learn more",
          href: "https://fuel.network/",
        },
      },
            {
        project: {
          img: {
            src: ZerogIcon,
            alt: "0g",
          },
          href: "https://0g.ai/",
        },
        description:
          "0G, the largest AI L1 chain, is an infinitely scalable, fully composable, and purpose-built modular blockchain for decentralized AI applications, recently solidified by the launch of the Aristotle Mainnet, the world's first Decentralized AI Operating System (dAIOS).",
        button: {
          label: "Learn more",
          href: "https://0g.ai/",
        },
      },
      {
        project: {
          img: {
            src: SuiIcon,
            alt: "Sui",
          },
          href: "https://sui.io/",
        },
        description:
          "Sui is a next-generation smart contract platform with high throughput, low latency, and an asset-oriented programming model powered by Move. It offers horizontal scaling and sub-second finality, making it ideal for on-chain use cases like DeFi, gaming, and real-world asset tokenization.",
        button: {
          label: "Learn more",
          href: "https://sui.io/",
        },
      },
      ],
    Others: [
      {
        project: {
          img: {
            src: ZeroIcon,
            alt: "Zero",
          },
          href: "https://layerzero.network/zero",
        },
        description:
          "Zero is LayerZero's Layer 1 blockchain, separating execution from verification to support specialized Zones and the ATLAS trading engine. Ruby Nodes contributes as a genesis operator and tooling developer.",
        button: {
          label: "Our participation",
          href: "/news/article/1/zero-atlas-mainnet",
        },
      },
      {
        project: {
          img: {
            src: CantonIcon,
            alt: "Canton Network",
          },
          href: "https://canton.network/",
        },
        description: "Canton Network is the first privacy-enabled open blockchain network for secure, limitless cross-chain connections that preserve data privacy.",
        button: {
          label: "Our offering",
          href: "/canton-validator",
        },
      },
      {
        project: {
          img: {
            src: EspressoIcon,
            alt: "Espresso",
          },
          href: "https://www.espressosys.com/",
        },
        description: "Espresso builds shared sequencing infrastructure to enable cross-chain composability and seamless multi-chain experiences.",
        button: {
          label: "Learn more",
          href: "https://www.espressosys.com/",
        },
      },
    ],
    Polkadot: [
      {
        project: {
          img: {
            src: PolkadotIcon,
            alt: "Polkadot",
          },
          href: "https://polkadot.com/",
        },
        description:
          "Polkadot is the first layer-0 (L0) blockchain that provides shared security and secure interoperability to layer-1 (L1) blockchains. Those L1 blockchain attached to Polkadot are also called parachains as their transactions are processed in parallel by Polkadot.",
        button: {
          label: "Learn more",
          href: "https://polkadot.com/",
        },
      },
      {
        project: {
          img: {
            src: KusamaIcon,
            alt: "Kusama",
          },
          href: "https://kusama.network/",
        },
        description:
          "Kusama is a scalable network of specialized blockchains built using Substrate and nearly the same codebase as Polkadot. The network is an experimental development environment for teams who want to move fast and innovate on Kusama, or prepare for deployment on Polkadot.",
        button: {
          label: "Learn more",
          href: "https://kusama.network/",
        },
      },
            {
        project: {
          img: {
            src: HydrationIcon,
            alt: "Hydration",
          },
          href: "https://hydration.net/",
        },
        description:
          "Hydration is a cross-chain liquidity protocol and money market built on Substrate. Hydration unites swaps, lending and the Hollar stablecoin under the roof of a scalable appchain.",
        button: {
          label: "Learn more",
          href: "https://hydration.net/",
        },
      },
      {
        project: {
          img: {
            src: BifrostIcon,
            alt: "Bifrost",
          },
          href: "https://bifrost.app/",
        },
        description:
          "Bifrost is a liquid staking derivatives protocol that provides decentralized cross-chain liquidity for staked assets. By leveraging on the cross-consensus message (XCM) it can provide cross-chain liquid staking services for multiple chains.",
        button: {
          label: "Learn more",
          href: "https://bifrost.app/",
        },
      },
      {
        project: {
          img: {
            src: KiltIcon,
            alt: "Kilt",
          },
          href: "https://kilt.io/",
        },
        description:
          "KILT is a protocol for self-sovereign data and interoperability built on top of the permissionless KILT blockchain. The core component of KILT is a digital identity protocol for 1. generating and managing decentralized identifiers (DIDs), and 2. issuing and presenting digital verifiable credentials (VCs).",
        button: {
          label: "Learn more",
          href: "https://kilt.io/",
        },
      },
      {
        project: {
          img: {
            src: MoonbeamIcon,
            alt: "Kusama",
          },
          href: "https://moonbeam.network/",
        },
        description:
          "Moonbeam is a new Polkadot smart contract platform that makes it easy to build natively interoperable blockchain applications.",
        button: {
          label: "Learn more",
          href: "https://moonbeam.network/",
        },
      },
      {
        project: {
          img: {
            src: InterlayIcon,
            alt: "Interlay",
          },
          href: "https://interlay.io/",
        },
        description:
          "Interlay is a bridge between Bitcoin and other blockchains, allowing you to use your Bitcoin in DeFi applications without giving up control.",
        button: {
          label: "Learn more",
          href: "https://interlay.io/",
        },
      },
      {
        project: {
          img: {
            src: HyperbridgeIcon,
            alt: "Hyperbridge",
          },
          href: "https://hyperbridge.network/",
        },
        description:
          "Hyperbridge is a cryptographically secure cross-chain interoperability tool secured by Polkadot and powered by zero-knowledge cryptography.",
        button: {
          label: "Learn more",
          href: "https://hyperbridge.network/",
        },
      },
      {
        project: {
          img: {
            src: AcurastIcon,
            alt: "Acurast",
          },
          href: "https://acurast.com/",
        },
        description:
          "Acurast is a permissionless, decentralized blockchain that acts as a serverless cloud for developers, enabling secure and scalable computations.",
        button: {
          label: "Learn more",
          href: "https://acurast.com/",
        },
      },

      {
        project: {
          img: {
            src: ZeitgeistIcon,
            alt: "Zeitgeist",
          },
          href: "https://zeitgeist.pm/",
        },
        description:
          "Zeitgeist is a blockchain designed for prediction markets, allowing users to bet on the outcomes of events and potentially profit from their foresight.",
        button: {
          label: "Learn more",
          href: "https://zeitgeist.pm/",
        },
      },
 {
        project: {
          img: {
            src: EnergyWebIcon,
            alt: "Energy Web",
          },
          href: "https://energyweb.org/",
        },
        description: "Energy Web builds the decentralised digital trust layer for the energy transition. This enables enterprise-grade solutions for energy and sustainability markets.",
        button: {
          label: "Learn more",
          href: "https://energyweb.org/",
        },
      },
      {
        project: {
          img: {
            src: PeaqIcon,
            alt: "Peaq",
          },
          href: "https://peaq.network/",
        },
        description:
          "Peaq Network is a layer-1 blockchain specifically built to support Decentralized Physical Infrastructure Networks (DePINs) and the broader Economy of Things (EoT).",
        button: {
          label: "Learn more",
          href: "https://peaq.network/",
        },
      },
    ],
    Substrate: [
      {
        project: {
          img: {
            src: AvailIcon,
            alt: "Avail"
          },
          href: "https://www.availproject.org/"
        },
        description: "Avail is a blockchain project that offers a data availability (DA) solution, allowing secure and scalable verification for other blockchains.",
        button: {
          label: "Learn more",
          href: "https://www.availproject.org/"
        }
      },
      {
        project: {
          img: {
            src: VaraIcon,
            alt: "Vara",
          },
          href: "https://www.vara.network/",
        },
        description:
          "Vara is a blockchain built on Gear Protocol, enabling developers to create and deploy fast and scalable dApps.",
        button: {
          label: "Learn more",
          href: "https://www.vara.network/",
        },
      },
      {
        project: {
          img: {
            src: JoystreamIcon,
            alt: "Joystream",
          },
          href: "https://www.joystream.org/",
        },
        description:
          "Joystream is a video platform that uses blockchain technology to empower creators to earn money through NFTs and creator tokens.",
        button: {
          label: "Learn more",
          href: "https://www.joystream.org/",
        },
      },
      {
        project: {
          img: {
            src: SoraIcon,
            alt: "Sora",
          },
          href: "https://www.sora.org/",
        },
        description:
          "Sora is an adaptive, non-debt based monetary framework designed to enable economic monetary stability for financially vulnerable countries with a focus on DeFi.",
        button: {
          label: "Learn more",
          href: "https://www.sora.org/",
        },
      },
      {
        project: {
          img: {
            src: ReefIcon,
            alt: "Reef",
          },
          href: "https://www.reef.io/",
        },
        description:
          "Reef is a fast, scalable blockchain for DeFi built with EVM compatibility, allowing easy porting of existing DeFi applications.",
        button: {
          label: "Learn more",
          href: "https://www.reef.io/",
        },
      },
      {
        project: {
          img: {
            src: zkVerifyIcon,
            alt: "zkVerify",
          },
          href: "https://zkverify.io/",
        },
        description:
          "zkVerify is the universal and ultra-fast verification layer designed to efficiently verify any zero-knowledge proofs at scale across all ecosystems with minimal latency and dramatically reduced cost.",
        button: {
          label: "Learn more",
          href: "https://zkverify.io/",
        },
      },
      {
project: {
img: {
src: RootIcon,
alt: "Root network",
},
href: "https://www.therootnetwork.com/",
},
description:
"Root Network is a core blockchain infrastructure designed for the open metaverse, prioritizing user-friendly onboarding and interoperability through a unified NFT runtime and an efficient multi-token economy.",
button: {
label: "Learn more",
href: "https://www.therootnetwork.com/",
},
},
    ],
    Cosmos: [
      {
        project: {
          img: {
            src: SwisstronikIcon,
            alt: "Swisstronik",
          },
          href: "https://swisstronik.com/",
        },
        description:
          "Swisstronik is a blockchain ecosystem for building compliant and privacy-focused decentralized applications.",
        button: {
          label: "Learn more",
          href: "https://swisstronik.com/",
        },
      },
      {
        project: {
          img: {
            src: NeutaroIcon,
            alt: "Neutaro"
          },
          href: "https://neutaro.com/",
        },
        description:
          "Neutaro aims to be a leader in ethical Web3 by crafting a comprehensive set of standards for blockchain technology.",
        button: {
          label: "Learn more",
          href: "https://neutaro.com/",
        },
      },
    ],
    Bridges: [
      {
        project: {
          img: {
            src: HyperbridgeIcon,
            alt: "Hyperbridge",
          },
          href: "https://hyperbridge.network/",
        },
        description:
          "Hyperbridge is a cryptographically secure cross-chain interoperability tool secured by Polkadot and powered by zero-knowledge cryptography.",
        button: {
          label: "Learn more",
          href: "https://hyperbridge.network/",
        },
      },
      {
        project: {
          img: {
            src: EquitoIcon,
            alt: "Equito",
          },
          href: "https://equito.network/",
        },
        description:
          "Equito is a cross-chain messaging protocol for institutions and Web3 ecosystems to interoperate approaching real-time.",
        button: {
          label: "Learn more",
          href: "https://equito.network/",
        },
      },
    ],
    RPCs: [
      {
        project: {
          img: {
            src: EthereumIcon,
            alt: "Ethereum",
          },
          href: "https://ethereum.org/",
        },
        description:
          "Ethereum is the most popular decentralized open-source blockchain platform with smart contract functionality.",
        button: {
          label: "Learn more",
          href: "https://ethereum.org/",
        },
      },
      {
        project: {
          img: {
            src: SolanaIcon,
            alt: "Solana",
          },
          href: "https://solana.com/",
        },
        description:
          "Solana is a high-performance blockchain supporting builders around the world creating crypto apps that scale.",
        button: {
          label: "Learn more",
          href: "https://solana.com/",
        },
      },
      {
        project: {
          img: {
            src: BSCIcon,
            alt: "BNB Chain",
          },
          href: "https://www.bnbchain.org/",
        },
        description:
          "BNB Chain is a blockchain platform for building decentralized applications with high throughput and low transaction costs.",
        button: {
          label: "Learn more",
          href: "https://www.bnbchain.org/",
        },
      },
      {
        project: {
          img: {
            src: HyperliquidIcon,
            alt: "Hyperliquid",
          },
          href: "https://hyperliquid.xyz/",
        },
        description:
          "Hyperliquid is a high-performance L1 blockchain built from the ground up, designed for decentralized perpetual trading with an on-chain order book and native matching engine.",
        button: {
          label: "Learn more",
          href: "https://hyperliquid.xyz/",
        },
      },
      {
        project: {
          img: {
            src: BaseIcon,
            alt: "Base",
          },
          href: "https://base.org/",
        },
        description:
          "Base is an Ethereum L2 blockchain built for speed and affordability, focusing on Coinbase products and an open developer ecosystem.",
        button: {
          label: "Learn more",
          href: "https://base.org/",
        },
      },
      {
        project: {
          img: {
            src: BSCIcon,
            alt: "BSC chain",
          },
          href: "https://www.bnbchain.org/",
        },
        description:
          "BNB Chain is a high-performance ecosystem for dApps, DeFi, and Web3, developed by Binance for faster, lower-cost transactions.",
        button: {
          label: "Learn more",
          href: "https://www.bnbchain.org/",
        },
      },
      {
        project: {
          img: {
            src: FuelIcon,
            alt: "Fuel",
          },
          href: "https://fuel.network/",
        },
        description:
          "Fuel is a high-performance blockchain operating system designed for Ethereum rollups.",
        button: {
          label: "Learn more",
          href: "https://fuel.network/",
        },
      },
      {
        project: {
          img: {
            src: ArbitrumIcon,
            alt: "Arbitrum",
          },
          href: "https://arbitrum.foundation/",
        },
        description:
          "Arbitrum is a L2 scaling solution for Ethereum, aiming to boost transaction speed and cut costs while maintaining Ethereum's security.",
        button: {
          label: "Learn more",
          href: "https://arbitrum.foundation/",
        },
      },
      {
        project: {
          img: {
            src: OptimismIcon,
            alt: "Optimism",
          },
          href: "https://optimism.io/",
        },
        description:
          "Optimism is an Ethereum L2 scaling solution using optimistic rollups for faster and cheaper transactions.",
        button: {
          label: "Learn more",
          href: "https://optimism.io/",
        },
      },
      {
        project: {
          img: {
            src: PolkadotIcon,
            alt: "Polkadot",
          },
          href: "https://polkadot.network/",
        },
        description:
          "Polkadot and its system chains such as AssetHub, BridgeHub or Collectives.",
        button: {
          label: "Learn more",
          href: "https://polkadot.network/",
        },
      },
      {
        project: {
          img: {
            src: PeaqIcon,
            alt: "Peaq",
          },
          href: "https://peaq.network/",
        },
        description:
          "Peaq Network is a layer-1 blockchain specifically built to support Decentralized Physical Infrastructure Networks (DePINs) and the broader Economy of Things (EoT).",
        button: {
          label: "Learn more",
          href: "/peaq-rpc",
        },
      },
      {
        project: {
          img: {
            src: ZerogIcon,
            alt: "0g",
          },
          href: "https://0g.ai/",
        },
        description:
          "0G, the largest AI L1 chain, is an infinitely scalable, fully composable, and purpose-built modular blockchain for decentralized AI applications.",
        button: {
          label: "Learn more",
          href: "/0g-rpc",
        },
      },
    ]
  },
} satisfies StakingData;

const faqData = {
  title: "FAQ",
  items: [
    {
      question: "Does Ruby Nodes take custody of client or delegated assets?",
      answer:
        "Delegators retain control of their assets, and Ruby Nodes cannot transfer delegated funds. For managed-validator deployments, signing-key ownership, access, operational authority and slashing responsibilities are defined for each engagement.",
    },
    {
      question: "Can infrastructure be dedicated to one client?",
      answer:
        "Yes. We design private RPC, validator, archive-node, indexer and related deployments around each client's capacity, location, resilience and access requirements.",
    },
    {
      question: "How is service availability maintained?",
      answer:
        "Production services use continuous monitoring and alerting, high-performance dedicated hardware, and redundancy or automated failover where the protocol and deployment permit it. Service scope and commitments are agreed for each engagement.",
    },
    {
      question: "Where can infrastructure be deployed?",
      answer:
        "We operate across multiple continents and can design deployments for geographic diversity, regional latency and resilience. Exact locations and data-residency needs are confirmed during architecture review.",
    },
    {
      question: "What support is available?",
      answer:
        "We provide continuous operational monitoring and agree escalation contacts, response expectations and reporting with each managed-service engagement.",
    },
    {
      question: "How does an engagement begin?",
      answer:
        "We start with a technical and risk-requirements review, propose an architecture and service scope, and agree deployment, acceptance and support arrangements before production launch.",
    },
  ],
} satisfies FaqData;

const successStoriesData = [
  {
    eyebrow: "Mysten Labs ecosystem",
    title: "Infrastructure across the Sui stack",
    description: "Ruby Nodes supports multiple infrastructure layers in the Sui ecosystem, spanning decentralized storage, secrets management and networking.",
    facts: ["Walrus launch partner", "Seal first cohort", "Supporting Sui Hypernet"],
  },
  {
    eyebrow: "0G",
    title: "From testnet participation to mainnet operations",
    description: "Following our testnet work with the 0G team, Ruby Nodes was onboarded as an early mainnet operator and expanded its role across additional infrastructure services.",
    facts: ["Mainnet validator", "Storage nodes", "Public RPC infrastructure"],
  },
  {
    eyebrow: "Polkadot IBP · Oceania",
    title: "Regional RPC and bootnode infrastructure",
    description: "For Polkadot's Infrastructure Builders Programme, we operate two bare-metal systems in New Zealand on AMD EPYC 9554 processors with 512 GB RAM and four 3.84 TB NVMe drives.",
    facts: ["34 load-balanced RPC nodes", "17 bootnodes", "2 bare-metal systems"],
  },
  {
    eyebrow: "Zero · LayerZero",
    title: "From testnet to Zero genesis",
    description: "Ruby Nodes worked with the Zero team through testnet participation and tooling development, continuing into mainnet as a genesis operator for the network behind ATLAS.",
    facts: ["Testnet participant", "Genesis operator", "Tooling development"],
  },
] satisfies SuccessStoriesData;

const indexData = {
  staking: stakingData,
  faq: faqData,
  hero: heroData,
  aboutUs: aboutUsData,
  successStories: successStoriesData,
};

export default indexData;
