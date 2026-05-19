// src/components/ui/Button.tsx
import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { COLORS } from '../../constants/mockData';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
  textStyle,
  fullWidth = true,
}) => {
  const isDark = useColorScheme() === 'dark';

  const getContainerStyle = (): ViewStyle => {
    const base: ViewStyle = {
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    };
    const sizes: Record<string, ViewStyle> = {
      sm: { paddingVertical: 10, paddingHorizontal: 20 },
      md: { paddingVertical: 16, paddingHorizontal: 28 },
      lg: { paddingVertical: 20, paddingHorizontal: 32 },
    };
    const variants: Record<string, ViewStyle> = {
      primary: { backgroundColor: disabled ? '#FFA07A' : COLORS.primary },
      secondary: {
        backgroundColor: isDark ? COLORS.cardDark : '#FFF0EB',
        borderWidth: 1.5,
        borderColor: COLORS.primary,
      },
      ghost: { backgroundColor: 'transparent' },
      danger: { backgroundColor: COLORS.error },
    };
    return {
      ...base,
      ...sizes[size],
      ...variants[variant],
      ...(fullWidth && { width: '100%' }),
    };
  };

  const getTextStyle = (): TextStyle => {
    const sizes: Record<string, TextStyle> = {
      sm: { fontSize: 14 },
      md: { fontSize: 16 },
      lg: { fontSize: 18 },
    };
    const variants: Record<string, TextStyle> = {
      primary: { color: '#FFFFFF' },
      secondary: { color: COLORS.primary },
      ghost: { color: isDark ? COLORS.textDark : COLORS.text },
      danger: { color: '#FFFFFF' },
    };
    return {
      fontWeight: '700',
      letterSpacing: 0.3,
      ...sizes[size],
      ...variants[variant],
    };
  };

  return (
    <TouchableOpacity
      style={[getContainerStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.82}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#fff' : COLORS.primary} />
      ) : (
        <Text style={[getTextStyle(), textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};
