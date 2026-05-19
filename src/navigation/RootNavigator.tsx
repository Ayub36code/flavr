// src/navigation/RootNavigator.tsx
import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useColorScheme } from 'react-native';
import { useAuthStore } from '@/store/authStore';
import { RootStackParamList } from '@/types';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';
import { SplashScreen } from '@/screens/SplashScreen';
import { ProductDetailsScreen } from '@/screens/ProductDetailsScreen';
import { OrderTrackingScreen } from '@/screens/OrderTrackingScreen';
import { CheckoutScreen } from '@/screens/CheckoutScreen';
import { COLORS } from '@/constants/mockData';

const Stack = createStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const scheme = useColorScheme();
  const { isAuthenticated, isGuest } = useAuthStore();
  const hasAccess = isAuthenticated || isGuest;

  const FlavrTheme = {
    ...(scheme === 'dark' ? DarkTheme : DefaultTheme),
    colors: {
      ...(scheme === 'dark' ? DarkTheme.colors : DefaultTheme.colors),
      primary: COLORS.primary,
      background: scheme === 'dark' ? COLORS.surfaceDark : COLORS.surface,
      card: scheme === 'dark' ? COLORS.cardDark : COLORS.card,
      text: scheme === 'dark' ? COLORS.textDark : COLORS.text,
      border: scheme === 'dark' ? COLORS.borderDark : COLORS.border,
    },
  };

  return (
    <NavigationContainer theme={FlavrTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!hasAccess ? (
          <>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Auth" component={AuthNavigator} />
          </>
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabNavigator} />
            <Stack.Screen
              name="ProductDetails"
              component={ProductDetailsScreen}
              options={{
                presentation: 'card',
                gestureEnabled: true,
              }}
            />
            <Stack.Screen
              name="Checkout"
              component={CheckoutScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen
              name="OrderTracking"
              component={OrderTrackingScreen}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
