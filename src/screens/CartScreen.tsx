// src/screens/CartScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Toast from 'react-native-toast-message';
import { RootStackParamList } from '../types';
import { COLORS, MIN_ORDER } from '../constants/mockData';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils';
import { Button } from '../components/ui/Button';
import { QuantitySelector } from '../components/ui/QuantitySelector';

type Nav = StackNavigationProp<RootStackParamList>;

export const CartScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const isDark = useColorScheme() === 'dark';
  const { items, updateQuantity, removeItem, clearCart } = useCartStore();

  const subtotal = items.reduce((s, ci) => s + ci.item.price * ci.quantity, 0);
  const deliveryFee = items.length > 0 ? 3500 : 0;
  const total = subtotal + deliveryFee;

  const bg = isDark ? COLORS.surfaceDark : COLORS.surface;
  const cardBg = isDark ? COLORS.cardDark : COLORS.card;
  const textColor = isDark ? COLORS.textDark : COLORS.text;
  const borderColor = isDark ? COLORS.borderDark : COLORS.border;

  const handleCheckout = () => {
    if (total < MIN_ORDER) {
      Toast.show({
        type: 'error',
        text1: `Minimum order is ${formatPrice(MIN_ORDER)}`,
        text2: `Add ${formatPrice(MIN_ORDER - subtotal)} more to continue`,
      });
      return;
    }
    navigation.navigate('Checkout');
  };

  if (items.length === 0) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 }}>
          <Text style={{ fontSize: 80, marginBottom: 20 }}>🛍️</Text>
          <Text style={{ fontSize: 24, fontWeight: '900', color: textColor, marginBottom: 10, textAlign: 'center', letterSpacing: -0.5 }}>
            Your bag is empty
          </Text>
          <Text style={{ fontSize: 15, color: COLORS.muted, textAlign: 'center', lineHeight: 22, marginBottom: 32 }}>
            Browse our menu and add something delicious to get started
          </Text>
          <Button
            title="Explore Menu"
            onPress={() => navigation.navigate('Main', { screen: 'Menu' } as any)}
            fullWidth={false}
            style={{ paddingHorizontal: 40 }}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={['top']}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16 }}>
        <Text style={{ fontSize: 28, fontWeight: '900', color: textColor, letterSpacing: -0.8 }}>My Bag</Text>
        <TouchableOpacity
          onPress={() => {
            clearCart();
            Toast.show({ type: 'info', text1: 'Bag cleared' });
          }}
          style={{ paddingHorizontal: 14, paddingVertical: 7, borderRadius: 10, borderWidth: 1.5, borderColor }}
        >
          <Text style={{ color: COLORS.muted, fontWeight: '600', fontSize: 13 }}>Clear all</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }} showsVerticalScrollIndicator={false}>
        {/* Cart items */}
        {items.map((ci) => (
          <View
            key={ci.item.id}
            style={{
              flexDirection: 'row',
              backgroundColor: cardBg,
              borderRadius: 20,
              marginBottom: 12,
              padding: 12,
              alignItems: 'center',
              gap: 12,
              ...Platform.select({
                ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: isDark ? 0.2 : 0.06, shadowRadius: 8 },
                android: { elevation: 2 },
              }),
            }}
          >
            <Image source={{ uri: ci.item.image }} style={{ width: 80, height: 80, borderRadius: 14 }} contentFit="cover" />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 15, fontWeight: '700', color: textColor, marginBottom: 3 }} numberOfLines={1}>
                {ci.item.name}
              </Text>
              <Text style={{ fontSize: 15, fontWeight: '800', color: COLORS.primary, marginBottom: 10 }}>
                {formatPrice(ci.item.price * ci.quantity)}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <QuantitySelector
                  quantity={ci.quantity}
                  onIncrease={() => updateQuantity(ci.item.id, ci.quantity + 1)}
                  onDecrease={() => updateQuantity(ci.item.id, ci.quantity - 1)}
                  size="sm"
                />
                <TouchableOpacity
                  onPress={() => removeItem(ci.item.id)}
                  style={{ padding: 6 }}
                >
                  <Ionicons name="trash-outline" size={18} color={COLORS.error} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        {/* Order summary */}
        <View
          style={{
            backgroundColor: cardBg,
            borderRadius: 20,
            padding: 20,
            marginTop: 8,
            ...Platform.select({
              ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: isDark ? 0.2 : 0.06, shadowRadius: 8 },
              android: { elevation: 2 },
            }),
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: '800', color: textColor, marginBottom: 16 }}>
            Order Summary
          </Text>
          <View style={{ gap: 10 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: COLORS.muted, fontSize: 15 }}>Subtotal</Text>
              <Text style={{ color: textColor, fontSize: 15, fontWeight: '600' }}>{formatPrice(subtotal)}</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: COLORS.muted, fontSize: 15 }}>Delivery fee</Text>
              <Text style={{ color: textColor, fontSize: 15, fontWeight: '600' }}>{formatPrice(deliveryFee)}</Text>
            </View>
            <View style={{ height: 1, backgroundColor: borderColor }} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: textColor, fontSize: 17, fontWeight: '800' }}>Total</Text>
              <Text style={{ color: COLORS.primary, fontSize: 17, fontWeight: '900' }}>{formatPrice(total)}</Text>
            </View>
          </View>
        </View>

        {/* Min order warning */}
        {subtotal > 0 && subtotal < MIN_ORDER && (
          <View style={{ backgroundColor: '#FFFBEB', borderRadius: 12, padding: 12, marginTop: 12, flexDirection: 'row', gap: 8 }}>
            <Ionicons name="information-circle-outline" size={18} color="#D97706" />
            <Text style={{ fontSize: 13, color: '#92400E', flex: 1 }}>
              Add {formatPrice(MIN_ORDER - subtotal)} more to meet the minimum order.
            </Text>
          </View>
        )}

        <View style={{ marginTop: 20, marginBottom: 12 }}>
          <Button
            title={`Proceed to Checkout · ${formatPrice(total)}`}
            onPress={handleCheckout}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
