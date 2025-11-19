import { Button } from '@/components/ui/button';
import * as Haptics from 'expo-haptics';
import { Image, type ImageStyle } from 'react-native';
import { Uniwind, useUniwind } from 'uniwind';

const THEME_TOGGLE_IMAGES = {
  light: require('@/assets/images/theme-toggle-light.png'),
  dark: require('@/assets/images/theme-toggle-dark.png'),
};

const IMAGE_STYLE: ImageStyle = {
  height: 22,
  width: 22,
};

export function ThemeToggle() {
  const { theme } = useUniwind();

  function toggleColorScheme() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    Uniwind.setTheme(newTheme);
  }

  return (
    <Button
      onPress={toggleColorScheme}
      variant="ghost"
      size="icon"
      className="web:mr-5 size-9 rounded-full">
      <Image source={THEME_TOGGLE_IMAGES[theme]} style={IMAGE_STYLE} />
    </Button>
  );
}
