// src/screens/HomeScreen.tsx
import React, { useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  useColorScheme,
  Platform,
  RefreshControl,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, MenuItem } from '../types';
import { RESTAURANT, COLORS } from '../constants/mockData';
import { useAuthStore } from '../store/authStore';
import {
  useFeaturedItems,
  usePopularItems,
  useCategories,
  useTodaysSpecials,
} from '../hooks/index';
import { FeaturedCard, MenuItemCard } from '../components/cards/FoodCard';
import { SkeletonCard, SkeletonListItem } from '../components/ui/Badge';
import { Badge } from '../components/ui/Badge';
import { formatPrice } from '../utils';

type Nav = StackNavigationProp<RootStackParamList>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { user } = useAuthStore();
  const isDark = useColorScheme() === 'dark';
  const [refreshing, setRefreshing] = React.useState(false);

  const { items: featured, loading: featLoading } = useFeaturedItems();
  const { items: popular, loading: popLoading } = usePopularItems();
  const { items: specials } = useTodaysSpecials();
  const { categories } = useCategories();

  const bg = isDark ? COLORS.surfaceDark : COLORS.surface;
  const cardBg = isDark ? COLORS.cardDark : COLORS.card;
  const textColor = isDark ? COLORS.textDark : COLORS.text;

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  }, []);

  const goToProduct = (item: MenuItem) => navigation.navigate('ProductDetails', { item });

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={['top']}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
      >
        {/* Header */}
        <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontSize: 13, color: COLORS.muted, fontWeight: '500' }}>
              {greeting()}, {user?.name?.split(' ')[0] ?? 'foodie'} 👋
            </Text>
            <Text style={{ fontSize: 22, fontWeight: '900', color: textColor, letterSpacing: -0.5, marginTop: 2 }}>
              What are you{'\n'}craving today?
            </Text>
          </View>
          <TouchableOpacity
            style={{
              width: 46,
              height: 46,
              borderRadius: 23,
              backgroundColor: cardBg,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: isDark ? COLORS.borderDark : COLORS.border,
            }}
          >
            <Ionicons name="notifications-outline" size={22} color={textColor} />
            <View style={{ position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary, borderWidth: 1.5, borderColor: cardBg }} />
          </TouchableOpacity>
        </View>

        {/* Restaurant Banner */}
        <View style={{ marginHorizontal: 20, borderRadius: 24, overflow: 'hidden', marginBottom: 24 }}>
          <Image source={{ uri: RESTAURANT.banner }} style={{ width: '100%', height: 180 }} contentFit="cover" />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.78)']}
            style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <Badge
                label={RESTAURANT.isOpen ? '● Open Now' : '● Closed'}
                color={RESTAURANT.isOpen ? '#22C55E' : '#EF4444'}
                bg={RESTAURANT.isOpen ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}
              />
              <Badge label={RESTAURANT.openingHours} color="rgba(255,255,255,0.7)" bg="rgba(255,255,255,0.1)" />
            </View>
            <Text style={{ fontSize: 22, fontWeight: '900', color: '#fff', letterSpacing: -0.5 }}>
              {RESTAURANT.name}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 4 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Ionicons name="star" size={13} color="#FBBF24" />
                <Text style={{ color: '#fff', fontSize: 13, fontWeight: '600' }}>{RESTAURANT.rating}</Text>
                <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>({RESTAURANT.reviewCount})</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Ionicons name="time-outline" size={13} color="rgba(255,255,255,0.7)" />
                <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13 }}>{RESTAURANT.deliveryTime}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Ionicons name="bicycle-outline" size={14} color="rgba(255,255,255,0.7)" />
                <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13 }}>{formatPrice(RESTAURANT.deliveryFee)}</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Categories */}
        <View style={{ marginBottom: 24 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 14 }}>
            <Text style={{ fontSize: 18, fontWeight: '800', color: textColor, letterSpacing: -0.3 }}>
              Categories
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Main', { screen: 'Menu' } as any)}>
              <Text style={{ color: COLORS.primary, fontWeight: '600', fontSize: 14 }}>See all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={{
                  alignItems: 'center',
                  gap: 6,
                  backgroundColor: cardBg,
                  borderRadius: 16,
                  paddingHorizontal: 16,
                  paddingVertical: 10,
                  borderWidth: 1,
                  borderColor: isDark ? COLORS.borderDark : COLORS.border,
                  minWidth: 70,
                }}
              >
                <Text style={{ fontSize: 22 }}>{cat.icon}</Text>
                <Text style={{ fontSize: 12, fontWeight: '600', color: textColor }}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Today's Special */}
        {specials.length > 0 && (
          <View style={{ marginHorizontal: 20, marginBottom: 24, borderRadius: 20, overflow: 'hidden' }}>
            <LinearGradient colors={['#FF4D00', '#FF8C42']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
              <View style={{ flexDirection: 'row', padding: 16, alignItems: 'center' }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 11, fontWeight: '800', color: 'rgba(255,255,255,0.75)', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 4 }}>
                    Today's Special
                  </Text>
                  <Text style={{ fontSize: 19, fontWeight: '900', color: '#fff', letterSpacing: -0.3, marginBottom: 4 }}>
                    {specials[0].name}
                  </Text>
                  <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', marginBottom: 10 }} numberOfLines={2}>
                    {specials[0].description}
                  </Text>
                  <TouchableOpacity
                    onPress={() => goToProduct(specials[0])}
                    style={{ backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 8, alignSelf: 'flex-start' }}
                  >
                    <Text style={{ color: '#fff', fontWeight: '700', fontSize: 13 }}>
                      Order — {formatPrice(specials[0].price)}
                    </Text>
                  </TouchableOpacity>
                </View>
                <Image source={{ uri: specials[0].image }} style={{ width: 110, height: 110, borderRadius: 16 }} contentFit="cover" />
              </View>
            </LinearGradient>
          </View>
        )}

        {/* Featured */}
        <View style={{ marginBottom: 24 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 14 }}>
            <Text style={{ fontSize: 18, fontWeight: '800', color: textColor, letterSpacing: -0.3 }}>
              Featured
            </Text>
          </View>
          {featLoading ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 0 }}>
              {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
            </ScrollView>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20 }}>
              {featured.map((item) => (
                <FeaturedCard key={item.id} item={item} onPress={() => goToProduct(item)} />
              ))}
            </ScrollView>
          )}
        </View>

        {/* Popular */}
        <View style={{ paddingHorizontal: 20, marginBottom: 32 }}>
          <Text style={{ fontSize: 18, fontWeight: '800', color: textColor, letterSpacing: -0.3, marginBottom: 14 }}>
            🔥 Popular Right Now
          </Text>
          {popLoading ? (
            [1, 2, 3].map((i) => <SkeletonListItem key={i} />)
          ) : (
            popular.map((item) => (
              <MenuItemCard key={item.id} item={item} onPress={() => goToProduct(item)} />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
