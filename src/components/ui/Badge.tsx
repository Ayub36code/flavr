// src/components/ui/Badge.tsx
import React from 'react';
import { View, Text, useColorScheme } from 'react-native';
import { COLORS } from '../../constants/mockData';

interface BadgeProps {
  label: string;
  color?: string;
  bg?: string;
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  color = COLORS.primary,
  bg,
  size = 'md',
}) => {
  const isDark = useColorScheme() === 'dark';
  const backgroundColor = bg ?? (isDark ? '#3D1E0E' : '#FFF0EB');

  return (
    <View
      style={{
        backgroundColor,
        borderRadius: 100,
        paddingHorizontal: size === 'sm' ? 8 : 12,
        paddingVertical: size === 'sm' ? 3 : 5,
        alignSelf: 'flex-start',
      }}
    >
      <Text
        style={{
          color,
          fontSize: size === 'sm' ? 11 : 12,
          fontWeight: '700',
          letterSpacing: 0.3,
        }}
      >
        {label}
      </Text>
    </View>
  );
};

// src/components/ui/SkeletonLoader.tsx - inline below
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { useEffect } from 'react';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: any;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 16,
  borderRadius = 8,
  style,
}) => {
  const isDark = useColorScheme() === 'dark';
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    opacity.value = withRepeat(withTiming(1, { duration: 800 }), -1, true);
  }, []);

  const animStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      style={[
        {
          width: width as any,
          height,
          borderRadius,
          backgroundColor: isDark ? '#3D2E26' : '#F0E8E2',
        },
        animStyle,
        style,
      ]}
    />
  );
};

export const SkeletonCard: React.FC = () => (
  <View
    style={{
      borderRadius: 20,
      overflow: 'hidden',
      marginRight: 16,
      width: 180,
    }}
  >
    <Skeleton width={180} height={140} borderRadius={0} />
    <View style={{ padding: 12, gap: 8 }}>
      <Skeleton height={14} width={120} />
      <Skeleton height={12} width={80} />
      <Skeleton height={16} width={60} />
    </View>
  </View>
);

export const SkeletonListItem: React.FC = () => (
  <View
    style={{
      flexDirection: 'row',
      padding: 16,
      marginBottom: 12,
      borderRadius: 20,
      gap: 12,
    }}
  >
    <Skeleton width={90} height={90} borderRadius={16} />
    <View style={{ flex: 1, gap: 8, justifyContent: 'center' }}>
      <Skeleton height={14} width="70%" />
      <Skeleton height={12} width="90%" />
      <Skeleton height={16} width="40%" />
    </View>
  </View>
);
