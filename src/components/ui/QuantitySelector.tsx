// src/components/ui/QuantitySelector.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/mockData';

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  minQty?: number;
  size?: 'sm' | 'md';
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onIncrease,
  onDecrease,
  minQty = 0,
  size = 'md',
}) => {
  const btnSize = size === 'sm' ? 30 : 38;
  const fontSize = size === 'sm' ? 14 : 18;

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF0EB',
        borderRadius: 100,
        paddingHorizontal: 4,
      }}
    >
      <TouchableOpacity
        onPress={onDecrease}
        disabled={quantity <= minQty}
        style={{
          width: btnSize,
          height: btnSize,
          borderRadius: btnSize / 2,
          backgroundColor: quantity > minQty ? COLORS.primary : '#FFD4BC',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Ionicons name="remove" size={size === 'sm' ? 14 : 18} color="#fff" />
      </TouchableOpacity>

      <Text
        style={{
          fontSize,
          fontWeight: '700',
          color: COLORS.text,
          minWidth: size === 'sm' ? 28 : 36,
          textAlign: 'center',
        }}
      >
        {quantity}
      </Text>

      <TouchableOpacity
        onPress={onIncrease}
        style={{
          width: btnSize,
          height: btnSize,
          borderRadius: btnSize / 2,
          backgroundColor: COLORS.primary,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Ionicons name="add" size={size === 'sm' ? 14 : 18} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};
