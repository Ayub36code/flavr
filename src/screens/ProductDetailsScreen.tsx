// src/screens/ProductDetailsScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Platform,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Toast from 'react-native-toast-message';
import { RootStackParamList } from '../types';
import { COLORS } from '../constants/mockData';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils';
import { Button } from '../components/ui/Button';
import { QuantitySelector } from '../components/ui/QuantitySelector';
import { Badge } from '../components/ui/Badge';

type Nav = StackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'ProductDetails'>;

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export const ProductDetailsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { item } = route.params;
  const isDark = useColorScheme() === 'dark';

  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const cartQty = useCartStore((s) => s.getItemQuantity(item.id));

  const bg = isDark ? COLORS.surfaceDark : COLORS.surface;
  const cardBg = isDark ? COLORS.cardDark : COLORS.card;
  const textColor = isDark ? COLORS.textDark : COLORS.text;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addItem(item);
    Toast.show({
      type: 'success',
      text1: 'Added to bag 🛍️',
      text2: `${quantity}× ${item.name}`,
      visibilityTime: 2000,
    });
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, backgroundColor: bg }}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero image */}
        <View style={{ position: 'relative' }}>
          <Image
            source={{ uri: item.image }}
            style={{ width: '100%', height: SCREEN_HEIGHT * 0.42 }}
            contentFit="cover"
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.45)', 'transparent', 'transparent']}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 120 }}
          />
          <SafeAreaView style={{ position: 'absolute', top: 0, left: 0, right: 0 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: Platform.OS === 'android' ? 40 : 0 }}>
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 14,
                  backgroundColor: 'rgba(0,0,0,0.35)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="arrow-back" size={20} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 14,
                  backgroundColor: 'rgba(0,0,0,0.35)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="heart-outline" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </View>

        {/* Content */}
        <View
          style={{
            backgroundColor: bg,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            marginTop: -24,
            padding: 24,
          }}
        >
          {/* Tags */}
          <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
            <Badge label={item.category} />
            {item.isPopular && <Badge label="🔥 Popular" />}
            {item.isTodaysSpecial && <Badge label="⭐ Today's Special" color="#F59E0B" bg="#FFFBEB" />}
          </View>

          {/* Name & rating */}
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
            <Text style={{ fontSize: 26, fontWeight: '900', color: textColor, letterSpacing: -0.5, flex: 1, marginRight: 12 }}>
              {item.name}
            </Text>
            {item.rating && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#FFFBEB', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 }}>
                <Ionicons name="star" size={14} color="#F59E0B" />
                <Text style={{ fontSize: 14, fontWeight: '800', color: '#92400E' }}>{item.rating}</Text>
              </View>
            )}
          </View>

          {/* Meta chips */}
          <View style={{ flexDirection: 'row', gap: 12, marginBottom: 18 }}>
            {item.prepTime && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                <Ionicons name="time-outline" size={15} color={COLORS.muted} />
                <Text style={{ color: COLORS.muted, fontSize: 13, fontWeight: '500' }}>{item.prepTime} min</Text>
              </View>
            )}
            {item.calories && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                <Ionicons name="flame-outline" size={15} color={COLORS.muted} />
                <Text style={{ color: COLORS.muted, fontSize: 13, fontWeight: '500' }}>{item.calories} cal</Text>
              </View>
            )}
          </View>

          {/* Description */}
          <Text style={{ fontSize: 15, color: COLORS.muted, lineHeight: 23, marginBottom: 28 }}>
            {item.description}
          </Text>

          {/* Divider */}
          <View style={{ height: 1, backgroundColor: isDark ? COLORS.borderDark : COLORS.border, marginBottom: 24 }} />

          {/* Quantity + Price */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
            <View>
              <Text style={{ fontSize: 13, color: COLORS.muted, fontWeight: '600', marginBottom: 2 }}>PRICE</Text>
              <Text style={{ fontSize: 28, fontWeight: '900', color: COLORS.primary }}>
                {formatPrice(item.price * quantity)}
              </Text>
              {quantity > 1 && (
                <Text style={{ fontSize: 12, color: COLORS.muted }}>
                  {formatPrice(item.price)} each
                </Text>
              )}
            </View>
            <QuantitySelector
              quantity={quantity}
              onIncrease={() => setQuantity((q) => q + 1)}
              onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
              minQty={1}
            />
          </View>

          {/* Cart status */}
          {cartQty > 0 && (
            <View
              style={{
                backgroundColor: isDark ? '#1A2E1A' : '#F0FDF4',
                borderRadius: 12,
                padding: 12,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
                marginBottom: 16,
              }}
            >
              <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
              <Text style={{ fontSize: 13, color: COLORS.success, fontWeight: '600' }}>
                {cartQty} already in your bag
              </Text>
            </View>
          )}

          <Button
            title={`Add ${quantity} to Bag · ${formatPrice(item.price * quantity)}`}
            onPress={handleAddToCart}
          />
        </View>
      </ScrollView>
    </View>
  );
};
