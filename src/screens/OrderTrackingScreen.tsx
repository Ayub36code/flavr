// src/screens/OrderTrackingScreen.tsx
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Animated,
  Easing,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, OrderStatus } from '../types';
import { COLORS } from '../constants/mockData';
import { useOrderStore } from '../store/orderStore';
import { formatPrice, formatDate, formatTime } from '../utils';
import { Button } from '../components/ui/Button';

type Nav = StackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'OrderTracking'>;

const STEPS: { key: OrderStatus; label: string; icon: string; description: string }[] = [
  { key: 'pending', label: 'Order Placed', icon: '📋', description: 'Your order has been received' },
  { key: 'confirmed', label: 'Confirmed', icon: '✅', description: 'Restaurant accepted your order' },
  { key: 'preparing', label: 'Preparing', icon: '👨‍🍳', description: 'Chef is cooking your food' },
  { key: 'out_for_delivery', label: 'On the Way', icon: '🛵', description: 'Rider is heading to you' },
  { key: 'delivered', label: 'Delivered', icon: '🎉', description: 'Enjoy your meal!' },
];

const PulseAnim: React.FC = () => {
  const scale = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.3, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    ).start();
  }, []);
  return (
    <Animated.View
      style={{
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: COLORS.primary,
        transform: [{ scale }],
        opacity: 0.6,
      }}
    />
  );
};

export const OrderTrackingScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { orderId } = route.params;
  const isDark = useColorScheme() === 'dark';

  const order = useOrderStore((s) => s.getOrder(orderId));
  const simulateStatusUpdate = useOrderStore((s) => s.simulateStatusUpdate);

  const bg = isDark ? COLORS.surfaceDark : COLORS.surface;
  const cardBg = isDark ? COLORS.cardDark : COLORS.card;
  const textColor = isDark ? COLORS.textDark : COLORS.text;
  const borderColor = isDark ? COLORS.borderDark : COLORS.border;

  // Auto-simulate order progression (demo)
  useEffect(() => {
    if (!order || order.status === 'delivered') return;
    const timer = setInterval(() => {
      simulateStatusUpdate(orderId);
    }, 6000);
    return () => clearInterval(timer);
  }, [order?.status]);

  if (!order) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: COLORS.muted }}>Order not found</Text>
      </SafeAreaView>
    );
  }

  const currentStepIndex = STEPS.findIndex((s) => s.key === order.status);
  const isDelivered = order.status === 'delivered';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={['top']}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, gap: 12 }}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Main', { screen: 'Home' } as any)}
          style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: cardBg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor }}
        >
          <Ionicons name="arrow-back" size={20} color={textColor} />
        </TouchableOpacity>
        <View>
          <Text style={{ fontSize: 20, fontWeight: '900', color: textColor, letterSpacing: -0.4 }}>Track Order</Text>
          <Text style={{ fontSize: 12, color: COLORS.muted }}>#{order.id}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }} showsVerticalScrollIndicator={false}>
        {/* Status hero card */}
        <LinearGradient
          colors={isDelivered ? ['#16A34A', '#4ADE80'] : ['#FF4D00', '#FF8C42']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ borderRadius: 24, padding: 24, marginBottom: 20 }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <Text style={{ fontSize: 52 }}>{STEPS[currentStepIndex]?.icon ?? '📦'}</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 }}>
                Current Status
              </Text>
              <Text style={{ fontSize: 22, fontWeight: '900', color: '#fff', letterSpacing: -0.4, marginTop: 2 }}>
                {STEPS[currentStepIndex]?.label}
              </Text>
              <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>
                {STEPS[currentStepIndex]?.description}
              </Text>
            </View>
            {!isDelivered && (
              <View style={{ alignItems: 'center' }}>
                <PulseAnim />
                <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', marginTop: 4, fontWeight: '600' }}>LIVE</Text>
              </View>
            )}
          </View>

          {order.estimatedDelivery && !isDelivered && (
            <View style={{ backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 12, padding: 12, marginTop: 16, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="time-outline" size={16} color="rgba(255,255,255,0.9)" />
              <Text style={{ color: '#fff', fontSize: 14, fontWeight: '600' }}>
                Est. delivery by {formatTime(order.estimatedDelivery)}
              </Text>
            </View>
          )}
        </LinearGradient>

        {/* Timeline */}
        <View style={{ backgroundColor: cardBg, borderRadius: 20, padding: 20, marginBottom: 16, borderWidth: 1, borderColor }}>
          <Text style={{ fontSize: 16, fontWeight: '800', color: textColor, marginBottom: 20 }}>Order Timeline</Text>
          {STEPS.map((step, idx) => {
            const done = idx <= currentStepIndex;
            const isCurrent = idx === currentStepIndex;
            const isLast = idx === STEPS.length - 1;

            return (
              <View key={step.key} style={{ flexDirection: 'row', gap: 14 }}>
                {/* Line + dot */}
                <View style={{ alignItems: 'center', width: 24 }}>
                  <View
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 12,
                      backgroundColor: done ? COLORS.primary : (isDark ? '#3D2E26' : COLORS.border),
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderWidth: isCurrent ? 3 : 0,
                      borderColor: 'rgba(255,77,0,0.3)',
                    }}
                  >
                    {done && (
                      <Ionicons name={isCurrent && !isDelivered ? 'ellipse' : 'checkmark'} size={12} color="#fff" />
                    )}
                  </View>
                  {!isLast && (
                    <View style={{ width: 2, flex: 1, marginVertical: 4, backgroundColor: idx < currentStepIndex ? COLORS.primary : (isDark ? '#3D2E26' : COLORS.border), minHeight: 30 }} />
                  )}
                </View>
                {/* Content */}
                <View style={{ flex: 1, paddingBottom: isLast ? 0 : 20 }}>
                  <Text style={{ fontSize: 14, fontWeight: done ? '700' : '500', color: done ? textColor : COLORS.muted }}>
                    {step.label}
                  </Text>
                  <Text style={{ fontSize: 12, color: COLORS.muted, marginTop: 2 }}>
                    {step.description}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Map placeholder */}
        {!isDelivered && (
          <View
            style={{
              backgroundColor: cardBg,
              borderRadius: 20,
              height: 160,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
              borderWidth: 1,
              borderColor,
              overflow: 'hidden',
            }}
          >
            <View style={{ position: 'absolute', inset: 0, opacity: 0.06 }}>
              {/* Grid overlay */}
              {[...Array(8)].map((_, i) => (
                <View key={i} style={{ height: 1, backgroundColor: COLORS.primary, marginTop: 20 }} />
              ))}
            </View>
            <Text style={{ fontSize: 32, marginBottom: 8 }}>🗺️</Text>
            <Text style={{ fontSize: 14, fontWeight: '700', color: textColor }}>Live Map</Text>
            <Text style={{ fontSize: 12, color: COLORS.muted }}>Rider tracking coming soon</Text>
          </View>
        )}

        {/* Rider info */}
        {order.rider && !isDelivered && (
          <View style={{ backgroundColor: cardBg, borderRadius: 20, padding: 16, marginBottom: 16, borderWidth: 1, borderColor, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.primary + '20', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 22 }}>🛵</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, fontWeight: '700', color: textColor }}>{order.rider.name}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 }}>
                <Ionicons name="star" size={12} color="#F59E0B" />
                <Text style={{ fontSize: 12, color: COLORS.muted }}>{order.rider.rating} rating</Text>
              </View>
            </View>
            <TouchableOpacity
              style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' }}
            >
              <Ionicons name="call-outline" size={18} color="#fff" />
            </TouchableOpacity>
          </View>
        )}

        {/* Order items */}
        <View style={{ backgroundColor: cardBg, borderRadius: 20, padding: 16, marginBottom: 24, borderWidth: 1, borderColor }}>
          <Text style={{ fontSize: 15, fontWeight: '800', color: textColor, marginBottom: 12 }}>Items Ordered</Text>
          {order.items.map((ci) => (
            <View key={ci.item.id} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ color: COLORS.muted, fontSize: 14 }}>{ci.quantity}× {ci.item.name}</Text>
              <Text style={{ color: textColor, fontSize: 14, fontWeight: '600' }}>{formatPrice(ci.item.price * ci.quantity)}</Text>
            </View>
          ))}
          <View style={{ height: 1, backgroundColor: borderColor, marginVertical: 10 }} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: textColor, fontWeight: '800', fontSize: 15 }}>Total Paid</Text>
            <Text style={{ color: COLORS.primary, fontWeight: '900', fontSize: 15 }}>{formatPrice(order.total)}</Text>
          </View>
        </View>

        {isDelivered && (
          <Button
            title="Order Again"
            onPress={() => navigation.navigate('Main', { screen: 'Menu' } as any)}
          />
        )}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
};
