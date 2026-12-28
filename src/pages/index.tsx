import type { ReactNode } from "react";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import useBaseUrl from "@docusaurus/useBaseUrl";
import CodeBlock from "@theme/CodeBlock";
import Layout from "@theme/Layout";
import ThemedImage from "@theme/ThemedImage";

import styles from "./index.module.css";

// Short lines, so it fits a phone without scrolling sideways.
const INSTALL = `docker run -d --name freshboot \\
  --restart unless-stopped \\
  --device /dev/kvm \\
  -p 8400:8400 \\
  -v freshboot-data:/data \\
  ghcr.io/freshboot/freshboot:latest`;

const sections = [
  {
    title: "Open a machine in a second",
    text: "Windows 11, Debian, Ubuntu, Fedora and Android phones and tablets. Each system is built once on your server, then saved while it runs. A new copy starts from that saved state, so you don't wait for a boot. A phone takes some seconds when none is kept ready.",
    link: { to: "/systems/linux/", label: "Systems" },
  },
  {
    title: "Install and see what happened",
    text: "Give it a file, a link, a GitHub release or a web address. It opens clean machines side by side, installs your app and opens it. Screenshots, video, logs and what the installer changed stay after the machines are gone.",
    link: { to: "/use/installing/", label: "Installing apps" },
  },
  {
    title: "Share it",
    text: "Send a link so someone else can watch a machine or take control of it, or look at the results of a test.",
    link: { to: "/use/sharing/", label: "Sharing" },
  },
  {
    title: "For CI and AI agents",
    text: "There is an HTTP API, a command line tool, a GitHub Action for pull requests and an MCP server, so scripts and AI agents can open the same machines you do.",
    link: { to: "/automate/api/", label: "Automate" },
  },
  {
    title: "Runs on your server",
    text: "One Docker container on a Linux server with KVM. No cloud part, no telemetry and no paid tier. Machines can't reach your server or private network unless an admin allows it. Windows runs without activation, and its license is up to you.",
    link: { to: "/install/kvm/", label: "What you need" },
  },
];

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      description={`${siteConfig.tagline}. Free, open source and self hosted.`}
    >
      {/* The home page lives on the main host, not the docs host. */}
      <Head>
        <title>Freshboot</title>
        <link rel="canonical" href="https://freshboot.site/" />
        <meta property="og:url" content="https://freshboot.site/" />
      </Head>
      <main className={styles.page}>
        <header className={styles.top}>
          <img
            className={styles.logo}
            src={useBaseUrl("/img/logo.svg")}
            alt=""
            width={96}
            height={96}
          />
          <h1 className={styles.title}>Freshboot</h1>
          <p className={styles.goal}>{siteConfig.tagline}</p>
          <p className={styles.dim}>Free, open source and self hosted.</p>
          <div className={styles.links}>
            <Link className={styles.main} to="/start/install/">
              Install
            </Link>
            <Link className={styles.button} to="/intro/">
              Docs
            </Link>
            <Link
              className={styles.button}
              href="https://github.com/Freshboot/Freshboot"
            >
              GitHub
            </Link>
          </div>
        </header>

        <ThemedImage
          className={styles.shot}
          alt="A test with Windows 11, Ubuntu 26.04 and an Android phone side by side, the same app open on all three"
          width={1440}
          height={500}
          sources={{
            light: useBaseUrl("/img/shots/wall-light.webp"),
            dark: useBaseUrl("/img/shots/wall-dark.webp"),
          }}
        />

        <section className={styles.install} aria-labelledby="film">
          <h2 id="film">From a file to running machines</h2>
          <p>
            Recorded on a virtual server with 8 cores, at real speed. There is
            no sound.
          </p>
          <video
            className={styles.shot}
            controls
            muted
            playsInline
            preload="none"
            width={1280}
            height={720}
            poster={useBaseUrl("/img/shots/film.webp")}
            src={useBaseUrl("/img/shots/film.mp4")}
          />
        </section>

        <section className={styles.install} aria-labelledby="install">
          <h2 id="install">Install</h2>
          <CodeBlock language="bash">{INSTALL}</CodeBlock>
          <p>
            Then open <code>http://your-server:8400</code> and make the first
            account.
          </p>
        </section>

        <div className={styles.sections}>
          {sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
              <Link to={section.link.to}>{section.link.label}</Link>
            </section>
          ))}
        </div>
      </main>
    </Layout>
  );
}
