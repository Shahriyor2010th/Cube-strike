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

/** Resolves once the SDK is ready, failed, or took longer than 5 s: never blocks the game. */
export function initCrazyGames(): Promise<void> {
  const timeout = new Promise<void>((resolve) => setTimeout(resolve, 5000));
  return Promise.race([setup().catch(() => undefined), timeout]);
}
