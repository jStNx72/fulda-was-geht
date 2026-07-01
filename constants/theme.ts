/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#1B7D4E';
const tintColorDark = '#4ADE80';

export const Colors = {
  light: {
    text: '#1C1917',
    background: '#F7F6F3',
    tint: tintColorLight,
    icon: '#78716C',
    tabIconDefault: '#A8A29E',
    tabIconSelected: tintColorLight,
    card: '#FFFFFF',
    border: '#E7E5E4',
    muted: '#78716C',
    featured: '#D97706',
  },
  dark: {
    text: '#F5F5F4',
    background: '#0C0A09',
    tint: tintColorDark,
    icon: '#A8A29E',
    tabIconDefault: '#78716C',
    tabIconSelected: tintColorDark,
    card: '#1C1917',
    border: '#292524',
    muted: '#A8A29E',
    featured: '#FBBF24',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
