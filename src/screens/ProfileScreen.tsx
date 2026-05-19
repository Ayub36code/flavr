// src/screens/ProfileScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, Order } from '../types';
import { COLORS } from '../constants/mockData';
import { useAuthStore } from '../store/authStore';
import { useOrderStore } from '../store/orderStore';
import { useCartStore } from '../store/cartStore';
import { formatPrice, formatDate, getStatusLabel } from '../utils';
import { Badge } from '../components/ui/Badge';

type Nav = StackNavigationProp<RootStackParamList>;

const MenuItem: React.FC<{
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  subtitle?: string;
  onPress: () => void;
  isDanger?: boolean;
  isDark: boolean;
  textColor: string;
  borderColor: string;
  cardBg: string;
}> = ({ icon, label, subtitle, onPress, isDanger, isDark, textColor, borderColor, cardBg }) => (
  <TouchableOpacity
    onPress={onPress}
    style={{
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: cardBg,
      borderRadius: 16,
      padding: 16,
      marginBottom: 10,
      borderWidth: 1,
      borderColor,
      gap: 14,
    }}
    activeOpacity={0.75}
  >
    <View
      style={{
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: isDanger ? '#FEF2F2' : (isDark ? '#3D2E26' : '#FFF0EB'),
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Ionicons name={icon} size={20} color={isDanger ? COLORS.error : COLORS.primary} />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 15, fontWeight: '700', color: isDanger ? COLORS.error : textColor }}>
        {label}
      </Text>
      {subtitle && <Text style={{ fontSize: 12, color: COLORS.muted, marginTop: 1 }}>{subtitle}</Text>}
    </View>
    <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
  </TouchableOpacity>
);

const StatusChip: React.FC<{ status: string }> = ({ status }) => {
  const colors: Record<string, { color: string; bg: string }> = {
    delivered: { color: '#16A34A', bg: '#F0FDF4' },
    out_for_delivery: { color: COLORS.primary, bg: '#FFF0EB' },
    preparing: { color: '#D97706', bg: '#FFFBEB' },
    confirmed: { color: '#2563EB', bg: '#EFF6FF' },
    pending: { color: COLORS.muted, bg: '#F5F5F5' },
    cancelled: { color: COLORS.error, bg: '#FEF2F2' },
  };
  const c = colors[status] ?? colors.pending;
  return <Badge label={getStatusLabel(status)} color={c.color} bg={c.bg} size="sm" />;
};

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const isDark = useColorScheme() === 'dark';
  const { user, isGuest, logout } = useAuthStore();
  const orders = useOrderStore((s) => s.orders);
  const addItemsToCart = useCartStore((s) => s.addItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const bg = isDark ? COLORS.surfaceDark : COLORS.surface;
  const cardBg = isDark ? COLORS.cardDark : COLORS.card;
  const textColor = isDark ? COLORS.textDark : COLORS.text;
  const borderColor = isDark ? COLORS.borderDark : COLORS.border;

  const handleLogout = () => {
    Alert.alert('Sign out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: logout },
    ]);
  };

  const handleReorder = (order: Order) => {
    clearCart();
    order.items.forEach((ci) => {
      for (let i = 0; i < ci.quantity; i++) addItemsToCart(ci.item);
    });
    navigation.navigate('Main', { screen: 'Cart' } as any);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 20 }} showsVerticalScrollIndicator={false}>
        {/* Avatar / Profile header */}
        <LinearGradient
          colors={['#FF4D00', '#FF8C42']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ borderRadius: 24, padding: 24, marginBottom: 24, flexDirection: 'row', alignItems: 'center', gap: 16 }}
        >
          <View
            style={{
              width: 68,
              height: 68,
              borderRadius: 34,
              backgroundColor: 'rgba(255,255,255,0.25)',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 3,
              borderColor: 'rgba(255,255,255,0.4)',
            }}
          >
            <Text style={{ fontSize: 28 }}>
              {isGuest ? '👤' : user?.name?.charAt(0).toUpperCase() ?? '?'}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 20, fontWeight: '900', color: '#fff', letterSpacing: -0.3 }}>
              {isGuest ? 'Guest User' : user?.name ?? 'Foodie'}
            </Text>
            <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 2 }}>
              {isGuest ? 'Sign in for full access' : user?.email}
            </Text>
            {user?.phone && (
              <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>
                {user.phone}
              </Text>
            )}
          </View>
          {!isGuest && (
            <TouchableOpacity
              style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' }}
            >
              <Ionicons name="pencil" size={16} color="#fff" />
            </TouchableOpacity>
          )}
        </LinearGradient>

        {/* Order history */}
        {orders.length > 0 && (
          <>
            <Text style={{ fontSize: 18, fontWeight: '800', color: textColor, marginBottom: 14, letterSpacing: -0.3 }}>
              Order History
            </Text>
            {orders.slice(0, 3).map((order) => (
              <View
                key={order.id}
                style={{
                  backgroundColor: cardBg,
                  borderRadius: 20,
                  padding: 16,
                  marginBottom: 12,
                  borderWidth: 1,
                  borderColor,
                  ...Platform.select({
                    ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: isDark ? 0.2 : 0.05, shadowRadius: 8 },
                    android: { elevation: 2 },
                  }),
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <View>
                    <Text style={{ fontSize: 13, fontWeight: '700', color: textColor }}>#{order.id}</Text>
                    <Text style={{ fontSize: 12, color: COLORS.muted, marginTop: 1 }}>{formatDate(order.createdAt)}</Text>
                  </View>
                  <StatusChip status={order.status} />
                </View>

                <Text style={{ fontSize: 13, color: COLORS.muted, marginBottom: 10 }} numberOfLines={1}>
                  {order.items.map((ci) => `${ci.quantity}× ${ci.item.name}`).join(', ')}
                </Text>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ fontSize: 16, fontWeight: '800', color: COLORS.primary }}>
                    {formatPrice(order.total)}
                  </Text>
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    {(order.status === 'out_for_delivery' || order.status === 'preparing' || order.status === 'confirmed') && (
                      <TouchableOpacity
                        onPress={() => navigation.navigate('OrderTracking', { orderId: order.id })}
                        style={{ paddingHorizontal: 14, paddingVertical: 7, borderRadius: 10, backgroundColor: COLORS.primary + '15', borderWidth: 1, borderColor: COLORS.primary + '40' }}
                      >
                        <Text style={{ color: COLORS.primary, fontSize: 12, fontWeight: '700' }}>Track</Text>
                      </TouchableOpacity>
                    )}
                    {order.status === 'delivered' && (
                      <TouchableOpacity
                        onPress={() => handleReorder(order)}
                        style={{ paddingHorizontal: 14, paddingVertical: 7, borderRadius: 10, backgroundColor: COLORS.primary, }}
                      >
                        <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>Reorder</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              </View>
            ))}
          </>
        )}

        {/* Settings */}
        <Text style={{ fontSize: 18, fontWeight: '800', color: textColor, marginBottom: 14, marginTop: 8, letterSpacing: -0.3 }}>
          Account
        </Text>
        <MenuItem
          icon="location-outline"
          label="Saved Addresses"
          subtitle={user?.addresses?.length ? `${user.addresses.length} address${user.addresses.length > 1 ? 'es' : ''}` : 'No addresses saved'}
          onPress={() => {}}
          isDark={isDark}
          textColor={textColor}
          borderColor={borderColor}
          cardBg={cardBg}
        />
        <MenuItem
          icon="notifications-outline"
          label="Notifications"
          subtitle="Order updates, promotions"
          onPress={() => {}}
          isDark={isDark}
          textColor={textColor}
          borderColor={borderColor}
          cardBg={cardBg}
        />
        <MenuItem
          icon="shield-checkmark-outline"
          label="Privacy & Security"
          onPress={() => {}}
          isDark={isDark}
          textColor={textColor}
          borderColor={borderColor}
          cardBg={cardBg}
        />
        <MenuItem
          icon="help-circle-outline"
          label="Help & Support"
          subtitle="Chat, FAQ, contact us"
          onPress={() => {}}
          isDark={isDark}
          textColor={textColor}
          borderColor={borderColor}
          cardBg={cardBg}
        />
        <MenuItem
          icon="log-out-outline"
          label={isGuest ? 'Sign In' : 'Sign Out'}
          onPress={handleLogout}
          isDanger={!isGuest}
          isDark={isDark}
          textColor={textColor}
          borderColor={borderColor}
          cardBg={cardBg}
        />

        <Text style={{ textAlign: 'center', color: COLORS.muted, fontSize: 12, marginTop: 20, marginBottom: 8 }}>
          Flavr v1.0.0 · Made with ❤️
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};
