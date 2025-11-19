import '@/global.css';

import { NAV_THEME } from '@/lib/theme';
import { ThemeProvider } from '@react-navigation/native';
import { PortalHost } from '@rn-primitives/portal';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { useUniwind } from 'uniwind';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Text } from '@/components/ui/text';
import { HeaderRightView } from '@/components/header-right-view';
import { Platform } from 'react-native';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export default function RootLayout() {
  const { theme } = useUniwind();

  return (
    <ThemeProvider value={NAV_THEME[theme ?? 'light']}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <GestureHandlerRootView
        style={{ flex: 1, backgroundColor: NAV_THEME[theme].colors.background }}>
        <KeyboardProvider>
          <Stack
            screenOptions={{
              headerBackTitle: 'Back',
              headerTitle(props) {
                return (
                  <Text className="ios:font-medium android:mt-1.5 text-xl">
                    {toOptions(props.children.split('/').pop())}
                  </Text>
                );
              },
              headerRight: () => <HeaderRightView />,
            }}>
            <Stack.Screen
              name="index"
              options={{
                headerLargeTitle: true,
                headerTitle: 'Showcase',
                headerLargeTitleShadowVisible: false,
                headerTransparent: Platform.OS === 'ios',
                headerShadowVisible: false,
              }}
            />
          </Stack>
          <PortalHost />
        </KeyboardProvider>
      </GestureHandlerRootView>
    </ThemeProvider>
  );
}

function toOptions(name: string | undefined) {
  if (!name) return '';
  const title = name
    .split('-')
    .map(function (str: string) {
      return str.replace(/\b\w/g, function (char) {
        return char.toUpperCase();
      });
    })
    .join(' ');
  return title;
}
