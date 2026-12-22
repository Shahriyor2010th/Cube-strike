/**
 * CrazyGames SDK v3 (loaded by index.html). The engine reads `window.mixMuted`
 * on every sound, so the SDK's `muteAudio` setting overrides the in-game volume.
 * Outside CrazyGames (or if the SDK fails to load) the game runs normally.
 */
interface CrazySettings {
  muteAudio?: boolean;
}

interface CrazySdk {
  init(): Promise<void>;
  environment: "local" | "crazygames" | "disabled";
  game: {
    settings: CrazySettings;
    addSettingsChangeListener(listener: (settings: CrazySettings) => void): void;
  };
}

declare global {
  interface Window {
    CrazyGames?: { SDK: CrazySdk };
    mixMuted?: boolean;
  }
}

const applySettings = (settings: CrazySettings) => {
  window.mixMuted = !!settings.muteAudio;
};

async function setup(): Promise<void> {
  const sdk = window.CrazyGames?.SDK;
  if (!sdk) return;
  await sdk.init();
  if (sdk.environment === "disabled") return;
  applySettings(sdk.game.settings);
  sdk.game.addSettingsChangeListener(applySettings);
}

/** Connects to the SDK in the background, as soon as its script (index.html) has loaded. */
export function initCrazyGames(): void {
  const run = () => void setup().catch(() => undefined);
  if (window.CrazyGames) run();
  else document.getElementById("cg-sdk")?.addEventListener("load", run);
}
