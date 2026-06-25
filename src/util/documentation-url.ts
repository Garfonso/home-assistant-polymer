import type { HomeAssistant, HomeAssistantConfig } from "../types";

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
