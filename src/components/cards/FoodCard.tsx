// src/components/cards/FoodCard.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  useColorScheme,
  StyleSheet,
  Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { MenuItem } from '../../types';
import { formatPrice } from '../../utils';
import { COLORS } from '../../constants/mockData';
import { useCartStore } from '../../store/cartStore';
import { Badge } from '../ui/Badge';

interface FoodCardProps {
  item: MenuItem;
  onPress: () => void;
  style?: any;
}

// Horizontal featured card
export const FeaturedCard: React.FC<FoodCardProps> = ({ item, onPress, style }) => {
  const isDark = useColorScheme() === 'dark';
  const addItem = useCartStore((s) => s.addItem);
  const qty = useCartStore((s) => s.getItemQuantity(item.id));

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[
        {
          width: 200,
          borderRadius: 20,
          backgroundColor: isDark ? COLORS.cardDark : COLORS.card,
          marginRight: 16,
          overflow: 'hidden',
          ...Platform.select({
            ios: {
              shadowColor: '#FF4D00',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.1,
              shadowRadius: 12,
            },
            android: { elevation: 4 },
          }),
        },
        style,
      ]}
    >
      <Image
        source={{ uri: item.image }}
        style={{ width: '100%', height: 140 }}
        contentFit="cover"
        transition={300}
      />
      <View style={{ padding: 12 }}>
        {item.isTodaysSpecial && (
          <Badge label="Today's Special" size="sm" style={{ marginBottom: 6 }} />
        )}
        <Text
          style={{
            fontSize: 15,
            fontWeight: '700',
            color: isDark ? COLORS.textDark : COLORS.text,
            marginBottom: 2,
          }}
          numberOfLines={1}
        >
          {item.name}
        </Text>
        <Text
          style={{ fontSize: 12, color: COLORS.muted, marginBottom: 8 }}
          numberOfLines={2}
        >
          {item.description}
        </Text>
        <View
          style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Text style={{ fontSize: 15, fontWeight: '800', color: COLORS.primary }}>
            {formatPrice(item.price)}
          </Text>
          <TouchableOpacity
            onPress={() => addItem(item)}
            style={{
              backgroundColor: COLORS.primary,
              width: 30,
              height: 30,
              borderRadius: 15,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {qty > 0 ? (
              <Text style={{ color: '#fff', fontSize: 11, fontWeight: '800' }}>{qty}</Text>
            ) : (
              <Ionicons name="add" size={16} color="#fff" />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// Vertical list card
export const MenuItemCard: React.FC<FoodCardProps> = ({ item, onPress }) => {
  const isDark = useColorScheme() === 'dark';
  const addItem = useCartStore((s) => s.addItem);
  const qty = useCartStore((s) => s.getItemQuantity(item.id));

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.88}
      style={{
        flexDirection: 'row',
        backgroundColor: isDark ? COLORS.cardDark : COLORS.card,
        borderRadius: 20,
        marginBottom: 12,
        overflow: 'hidden',
        ...Platform.select({
          ios: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: isDark ? 0.3 : 0.07,
            shadowRadius: 8,
          },
          android: { elevation: 2 },
        }),
      }}
    >
      <Image
        source={{ uri: item.image }}
        style={{ width: 100, height: 100 }}
        contentFit="cover"
        transition={300}
      />
      <View style={{ flex: 1, padding: 12, justifyContent: 'space-between' }}>
        <View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 2 }}>
            <Text
              style={{
                fontSize: 15,
                fontWeight: '700',
                color: isDark ? COLORS.textDark : COLORS.text,
                flex: 1,
              }}
              numberOfLines={1}
            >
              {item.name}
            </Text>
            {item.isPopular && <Badge label="🔥 Hot" size="sm" />}
          </View>
          <Text
            style={{ fontSize: 12, color: COLORS.muted, lineHeight: 17 }}
            numberOfLines={2}
          >
            {item.description}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontSize: 16, fontWeight: '800', color: COLORS.primary }}>
              {formatPrice(item.price)}
            </Text>
            {item.prepTime && (
              <Text style={{ fontSize: 11, color: COLORS.muted, marginTop: 1 }}>
                ⏱ {item.prepTime} min
              </Text>
            )}
          </View>
          <TouchableOpacity
            onPress={() => addItem(item)}
            style={{
              backgroundColor: qty > 0 ? COLORS.primary : '#FFF0EB',
              borderRadius: 12,
              paddingHorizontal: 14,
              paddingVertical: 8,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Ionicons name="add" size={14} color={qty > 0 ? '#fff' : COLORS.primary} />
            <Text
              style={{
                fontSize: 13,
                fontWeight: '700',
                color: qty > 0 ? '#fff' : COLORS.primary,
              }}
            >
              {qty > 0 ? `${qty} added` : 'Add'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};
