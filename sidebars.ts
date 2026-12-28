import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const category = (label: string, items: string[]) => ({
  type: "category" as const,
  label,
  collapsed: false,
  items,
});

const sidebars: SidebarsConfig = {
  docs: [
    category("Start", [
      "start/what-is-freshboot",
      "start/install",
      "start/first-test",
    ]),
    category("Install", [
      "install/docker",
      "install/https",
      "install/kvm",
      "install/updating",
      "install/extra-hosts",
    ]),
    category("Systems", [
      "systems/windows",
      "systems/linux",
      "systems/android",
      "systems/sizes",
      "systems/rebuild",
    ]),
    category("Use", [
      "use/apps",
      "use/installing",
      "use/wall",
      "use/network",
      "use/results",
      "use/sharing",
      "use/what-changed",
    ]),
    category("Automate", [
      "automate/api",
      "automate/command-line",
      "automate/github-action",
      "automate/other-ci",
      "automate/ai-agents",
    ]),
    category("Run it", [
      "run/people",
      "run/sso",
      "run/limits",
      "run/metrics",
      "run/security",
      "run/backup",
      "run/troubleshooting",
    ]),
    "develop",
  ],
};

export default sidebars;
