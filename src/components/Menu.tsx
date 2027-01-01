import { memo } from "react";
import { MainScreen } from "../screens/MainScreen";
import { MultiplayerScreen } from "../screens/MultiplayerScreen";
import { BotsScreen, KindScreen } from "../screens/HostScreens";
import { SideScreen, StartScreen } from "../screens/StartScreen";
import { SettingsScreen } from "../screens/SettingsScreen";
import { EndScreen, PauseScreen, ShopScreen } from "../screens/OtherScreens";

/**
 * All menu screens. The engine shows/hides them by toggling `display` and sets the class
 * of #menu (m-land / m-pause / m-win ...) to recolor it, so React must never re-render this tree
 * (it is memoized; only small parts such as the settings tabs and the rank keep a state of their own).
 */
function MenuBase() {
  return (
    <div id="menu" className="m-land">
      <MainScreen />
      <MultiplayerScreen />
      <KindScreen />
      <StartScreen />
      <SideScreen />
      <BotsScreen />
      <SettingsScreen />
      <ShopScreen />
      <PauseScreen />
      <EndScreen />
    </div>
  );
}

export const Menu = memo(MenuBase);
