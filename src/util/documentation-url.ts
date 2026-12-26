import type { HomeAssistant, HomeAssistantConfig } from "../types";

const DOCUMENTATION_DOMAIN = "home-assistant.io";

export const DOCUMENTATION_URL = `https://www.${DOCUMENTATION_DOMAIN}`;

export const SECURE_CONNECTION_DOCUMENTATION_PATH =
  "/docs/configuration/securing/#remote-access";

// IoB - accepts HomeAssistant or the migrated HomeAssistantConfig; both ignored except language.
export const documentationUrl = (
  hass: HomeAssistant | HomeAssistantConfig,
  _path: string
) => {
  // IoB Help Link:
  const language = (hass as HomeAssistant)?.language;
  return `https://www.iobroker.net/#${
    language ? language.split("-")[0] || "en" : "en"
  }/adapters/adapterref/iobroker.lovelace/README.md#`;
};

export const documentationUrlForVersion = (version: string, path: string) =>
  `https://${
    version.includes("b") ? "rc" : version.includes("dev") ? "next" : "www"
  }.${DOCUMENTATION_DOMAIN}${path}`;
