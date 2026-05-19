// src/components/ui/Input.tsx
import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/mockData';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  containerStyle?: ViewStyle;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  secureTextEntry,
  ...props
}) => {
  const isDark = useColorScheme() === 'dark';
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = secureTextEntry;
  const shouldHide = isPassword && !showPassword;

  const bg = isDark ? COLORS.cardDark : '#FFFFFF';
  const border = error
    ? COLORS.error
    : focused
    ? COLORS.primary
    : isDark
    ? COLORS.borderDark
    : COLORS.border;

  return (
    <View style={[{ marginBottom: 16 }, containerStyle]}>
      {label && (
        <Text
          style={{
            fontSize: 13,
            fontWeight: '600',
            color: isDark ? COLORS.mutedDark : COLORS.muted,
            marginBottom: 6,
            letterSpacing: 0.4,
            textTransform: 'uppercase',
          }}
        >
          {label}
        </Text>
      )}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: bg,
          borderRadius: 14,
          borderWidth: 1.5,
          borderColor: border,
          paddingHorizontal: 14,
          minHeight: 52,
        }}
      >
        {leftIcon && (
          <Ionicons
            name={leftIcon}
            size={20}
            color={focused ? COLORS.primary : COLORS.muted}
            style={{ marginRight: 10 }}
          />
        )}
        <TextInput
          {...props}
          secureTextEntry={shouldHide}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          style={{
            flex: 1,
            fontSize: 16,
            color: isDark ? COLORS.textDark : COLORS.text,
            paddingVertical: 14,
          }}
          placeholderTextColor={isDark ? COLORS.mutedDark : COLORS.muted}
        />
        {isPassword && (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={COLORS.muted}
            />
          </TouchableOpacity>
        )}
        {rightIcon && !isPassword && (
          <TouchableOpacity onPress={onRightIconPress}>
            <Ionicons name={rightIcon} size={20} color={COLORS.muted} />
          </TouchableOpacity>
        )}
      </View>
      {error && (
        <Text style={{ color: COLORS.error, fontSize: 12, marginTop: 4, marginLeft: 4 }}>
          {error}
        </Text>
      )}
    </View>
  );
};
