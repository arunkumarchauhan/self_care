/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

const tintColorLight = "#0a7ea4";
const tintColorDark = "#fff";

export const Colors = {
  light: {
    text: "#11181C",
    background: "#fff",
    tint: tintColorLight,
    icon: "#687076",
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,
    accentPrimary: "#66CA98",
    white: "#ffffff",
    black: "#000000",
    grayScale2: "#A7A6A5",
    dada: "#DADADAB0",
    grayScale3: "#EFF2F1",
    grayScale4: "#F4F6F5",
    grayScale1: "#1C1F1E",
    grayScale5: "#CDCFCE",
    accentPrimary2: "#F4A3EC",
    accentPrimary3: "#6295E2",
    accentPrimary4: "#FF6C52",
    accentSecondary3: "#E0EAF9",
    accentSecondary4: "#FFE2DC",
    color6295E233: "#6295E233",
    colorF6C25D: "#F6C25D",
    accentSecondary1: "#FFF7DC",
    color676A69: '#676A69',
    color9CDDBC: "#9CDDBC"
  },
  dark: {
    text: "#ECEDEE",
    background: "#151718",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
    accentPrimary: "#66CA98",
    white: "#fff",
    black: "#000",
    grayScale2: "#A7A6A5",
    dada: "#DADADAB0",
    grayScale3: "#EFF2F1",
    grayScale4: "#F4F6F5",
    grayScale1: "#1C1F1E",
    grayScale5: "#CDCFCE",
    accentPrimary2: "#F4A3EC",
    accentPrimary3: "#6295E2",
    accentPrimary4: "#FF6C52",
    accentSecondary3: "#E0EAF9",
    accentSecondary4: "#FFE2DC",
    color6295E233: "#6295E233",
    colorF6C25D: "#F6C25D",
    accentSecondary1: "#FFF7DC",
    color676A69: '#676A69',
    color9CDDBC: "#9CDDBC"
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
