// src/screens/CheckoutScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  TextInput,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Toast from 'react-native-toast-message';
import { RootStackParamList, PaymentMethod, Address } from '@/types';
import { COLORS } from '@/constants/mockData';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useOrderStore } from '@/store/orderStore';
import { formatPrice } from '@/utils';
import { Button } from '@/components/ui/Button';

type Nav = StackNavigationProp<RootStackParamList>;

const PAYMENT_METHODS: { id: PaymentMethod; label: string; icon: string; description: string }[] = [
  { id: 'mobile_money', label: 'Mobile Money', icon: '📱', description: 'MTN, Airtel Money' },
  { id: 'cash_on_delivery', label: 'Cash on Delivery', icon: '💵', description: 'Pay when delivered' },
];

export const CheckoutScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const isDark = useColorScheme() === 'dark';
  const { user } = useAuthStore();
  const { items, clearCart } = useCartStore();
  const { placeOrder } = useOrderStore();

  const [street, setStreet] = useState(user?.addresses?.[0]?.street ?? '');
  const [city, setCity] = useState(user?.addresses?.[0]?.city ?? 'Kampala');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('mobile_money');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const subtotal = items.reduce((s, ci) => s + ci.item.price * ci.quantity, 0);
  const deliveryFee = 3500;
  const total = subtotal + deliveryFee;

  const bg = isDark ? COLORS.surfaceDark : COLORS.surface;
  const cardBg = isDark ? COLORS.cardDark : COLORS.card;
  const textColor = isDark ? COLORS.textDark : COLORS.text;
  const borderColor = isDark ? COLORS.borderDark : COLORS.border;

  const handlePlaceOrder = async () => {
    const errs: Record<string, string> = {};
    if (!street.trim()) errs.street = 'Delivery address is required';
    if (!city.trim()) errs.city = 'City is required';
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    const address: Address = {
      id: `a_${Date.now()}`,
      label: 'Delivery',
      street,
      city,
      isDefault: false,
    };

    try {
      const orderId = await placeOrder(items, address, paymentMethod);
      clearCart();
      Toast.show({ type: 'success', text1: 'Order placed! 🎉', text2: 'We\'re preparing your food' });
      navigation.replace('OrderTracking', { orderId });
    } catch (e) {
      Toast.show({ type: 'error', text1: 'Something went wrong', text2: 'Please try again' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={['top']}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, gap: 12 }}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: cardBg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor }}
        >
          <Ionicons name="arrow-back" size={20} color={textColor} />
        </TouchableOpacity>
        <Text style={{ fontSize: 22, fontWeight: '900', color: textColor, letterSpacing: -0.5 }}>Checkout</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }} showsVerticalScrollIndicator={false}>
        {/* Delivery address */}
        <Text style={{ fontSize: 16, fontWeight: '800', color: textColor, marginBottom: 14 }}>
          📍 Delivery Address
        </Text>
        <View style={{ backgroundColor: cardBg, borderRadius: 20, padding: 16, marginBottom: 24, borderWidth: 1, borderColor }}>
          <Text style={{ fontSize: 12, fontWeight: '600', color: COLORS.muted, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Street / Building
          </Text>
          <TextInput
            value={street}
            onChangeText={(t) => { setStreet(t); setErrors((e) => ({ ...e, street: '' })); }}
            placeholder="e.g. 14 Nakasero Hill Road"
            placeholderTextColor={COLORS.muted}
            style={{ fontSize: 15, color: textColor, borderBottomWidth: 1, borderBottomColor: errors.street ? COLORS.error : borderColor, paddingVertical: 8, marginBottom: 4 }}
          />
          {errors.street && <Text style={{ color: COLORS.error, fontSize: 12 }}>{errors.street}</Text>}
          <Text style={{ fontSize: 12, fontWeight: '600', color: COLORS.muted, marginTop: 14, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            City
          </Text>
          <TextInput
            value={city}
            onChangeText={(t) => { setCity(t); setErrors((e) => ({ ...e, city: '' })); }}
            placeholder="Kampala"
            placeholderTextColor={COLORS.muted}
            style={{ fontSize: 15, color: textColor, borderBottomWidth: 1, borderBottomColor: errors.city ? COLORS.error : borderColor, paddingVertical: 8 }}
          />
        </View>

        {/* Payment method */}
        <Text style={{ fontSize: 16, fontWeight: '800', color: textColor, marginBottom: 14 }}>
          💳 Payment Method
        </Text>
        <View style={{ gap: 10, marginBottom: 24 }}>
          {PAYMENT_METHODS.map((pm) => {
            const isSelected = paymentMethod === pm.id;
            return (
              <TouchableOpacity
                key={pm.id}
                onPress={() => setPaymentMethod(pm.id)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: cardBg,
                  borderRadius: 16,
                  padding: 16,
                  borderWidth: 2,
                  borderColor: isSelected ? COLORS.primary : borderColor,
                  gap: 14,
                }}
              >
                <Text style={{ fontSize: 28 }}>{pm.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 15, fontWeight: '700', color: textColor }}>{pm.label}</Text>
                  <Text style={{ fontSize: 13, color: COLORS.muted }}>{pm.description}</Text>
                </View>
                <View
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 11,
                    borderWidth: 2,
                    borderColor: isSelected ? COLORS.primary : borderColor,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {isSelected && (
                    <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.primary }} />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Order summary */}
        <Text style={{ fontSize: 16, fontWeight: '800', color: textColor, marginBottom: 14 }}>
          🧾 Order Summary
        </Text>
        <View style={{ backgroundColor: cardBg, borderRadius: 20, padding: 16, marginBottom: 24, borderWidth: 1, borderColor }}>
          {items.map((ci) => (
            <View key={ci.item.id} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
              <Text style={{ color: COLORS.muted, fontSize: 14, flex: 1 }} numberOfLines={1}>
                {ci.quantity}× {ci.item.name}
              </Text>
              <Text style={{ color: textColor, fontSize: 14, fontWeight: '600' }}>
                {formatPrice(ci.item.price * ci.quantity)}
              </Text>
            </View>
          ))}
          <View style={{ height: 1, backgroundColor: borderColor, marginVertical: 10 }} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
            <Text style={{ color: COLORS.muted, fontSize: 14 }}>Delivery fee</Text>
            <Text style={{ color: textColor, fontSize: 14, fontWeight: '600' }}>{formatPrice(deliveryFee)}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: textColor, fontSize: 17, fontWeight: '800' }}>Total</Text>
            <Text style={{ color: COLORS.primary, fontSize: 17, fontWeight: '900' }}>{formatPrice(total)}</Text>
          </View>
        </View>

        <Button
          title={`Place Order · ${formatPrice(total)}`}
          onPress={handlePlaceOrder}
          loading={loading}
        />
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
};
