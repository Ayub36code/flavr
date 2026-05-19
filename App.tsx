// App.tsx
import 'react-native-gesture-handler';
import React, { useEffect, useCallback } from 'react';
import { StatusBar, LogBox, useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import * as SplashScreenNative from 'expo-splash-screen';
import { RootNavigator } from '@/navigation/RootNavigator';

// Keep splash visible while loading
SplashScreenNative.preventAutoHideAsync();

// Suppress common RN warnings in dev
LogBox.ignoreLogs([
  'Non-serializable values were found in the navigation state',
  'Sending `onAnimatedValueUpdate`',
]);

export default function App() {
  const isDark = useColorScheme() === 'dark';

  const onLayoutRootView = useCallback(async () => {
    await SplashScreenNative.hideAsync();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <SafeAreaProvider>
        <StatusBar
          barStyle={isDark ? 'light-content' : 'dark-content'}
          backgroundColor="transparent"
          translucent
        />
        <RootNavigator />
        <Toast />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
