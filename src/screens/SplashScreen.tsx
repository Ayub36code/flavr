// src/screens/SplashScreen.tsx
import React, { useEffect } from 'react';
import { View, Text, useColorScheme, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  runOnJS,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { COLORS } from '../constants/mockData';

type Nav = StackNavigationProp<RootStackParamList, 'Splash'>;

export const SplashScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.7);
  const taglineOpacity = useSharedValue(0);
  const taglineY = useSharedValue(20);

  const navigate = () => navigation.replace('Auth');

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 700 });
    scale.value = withTiming(1, { duration: 700 });
    taglineOpacity.value = withDelay(500, withTiming(1, { duration: 600 }));
    taglineY.value = withDelay(500, withTiming(0, { duration: 600 }));

    const timer = setTimeout(() => {
      opacity.value = withDelay(200, withTiming(0, { duration: 500 }, (done) => {
        if (done) runOnJS(navigate)();
      }));
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const taglineStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
    transform: [{ translateY: taglineY.value }],
  }));

  return (
    <LinearGradient
      colors={['#FF4D00', '#FF7440', '#FFB380']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Animated.View style={[styles.logoContainer, logoStyle]}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoEmoji}>🍽️</Text>
        </View>
        <Text style={styles.logoText}>flavr</Text>
      </Animated.View>
      <Animated.Text style={[styles.tagline, taglineStyle]}>
        Bold flavours. Real ingredients.
      </Animated.Text>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  logoContainer: {
    alignItems: 'center',
    gap: 16,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  logoEmoji: {
    fontSize: 48,
  },
  logoText: {
    fontSize: 52,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -2,
  },
  tagline: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.85)',
    letterSpacing: 0.5,
    fontWeight: '500',
    marginTop: 4,
  },
});
