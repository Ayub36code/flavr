// src/screens/MenuScreen.tsx
import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  TextInput,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, MenuItem } from '@/types';
import { COLORS, CATEGORIES } from '@/constants/mockData';
import { useMenu } from '@/hooks';
import { MenuItemCard } from '@/components/cards/FoodCard';
import { SkeletonListItem } from '@/components/ui/Badge';

type Nav = StackNavigationProp<RootStackParamList>;

export const MenuScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const isDark = useColorScheme() === 'dark';
  const [activeCat, setActiveCat] = useState('c0');
  const [searchQuery, setSearchQuery] = useState('');
  const catScrollRef = useRef<ScrollView>(null);

  const { items, loading } = useMenu(activeCat === 'c0' ? undefined : activeCat);

  const bg = isDark ? COLORS.surfaceDark : COLORS.surface;
  const cardBg = isDark ? COLORS.cardDark : COLORS.card;
  const textColor = isDark ? COLORS.textDark : COLORS.text;

  const filtered = items.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  const goToProduct = (item: MenuItem) => navigation.navigate('ProductDetails', { item });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={['top']}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 }}>
        <Text style={{ fontSize: 28, fontWeight: '900', color: textColor, letterSpacing: -0.8, marginBottom: 14 }}>
          Our Menu
        </Text>
        {/* Search bar */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: cardBg,
            borderRadius: 16,
            paddingHorizontal: 14,
            height: 50,
            borderWidth: 1,
            borderColor: isDark ? COLORS.borderDark : COLORS.border,
            gap: 10,
          }}
        >
          <Ionicons name="search-outline" size={20} color={COLORS.muted} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search dishes..."
            placeholderTextColor={COLORS.muted}
            style={{ flex: 1, fontSize: 15, color: textColor }}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.muted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Category tabs - sticky */}
      <View style={{ borderBottomWidth: 1, borderBottomColor: isDark ? COLORS.borderDark : COLORS.border }}>
        <ScrollView
          ref={catScrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 12, gap: 8 }}
        >
          {CATEGORIES.map((cat, index) => {
            const isActive = activeCat === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => {
                  setActiveCat(cat.id);
                  catScrollRef.current?.scrollTo({ x: index * 100, animated: true });
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 100,
                  backgroundColor: isActive ? COLORS.primary : cardBg,
                  borderWidth: 1.5,
                  borderColor: isActive ? COLORS.primary : (isDark ? COLORS.borderDark : COLORS.border),
                }}
              >
                <Text style={{ fontSize: 14 }}>{cat.icon}</Text>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: '700',
                    color: isActive ? '#fff' : textColor,
                  }}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Items list */}
      <ScrollView
        contentContainerStyle={{ padding: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Results count */}
        {!loading && (
          <Text style={{ fontSize: 13, color: COLORS.muted, marginBottom: 14, fontWeight: '600' }}>
            {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
            {searchQuery ? ` for "${searchQuery}"` : ''}
          </Text>
        )}

        {loading ? (
          [1, 2, 3, 4, 5].map((i) => <SkeletonListItem key={i} />)
        ) : filtered.length === 0 ? (
          <View style={{ alignItems: 'center', paddingVertical: 60 }}>
            <Text style={{ fontSize: 48, marginBottom: 12 }}>🍽️</Text>
            <Text style={{ fontSize: 18, fontWeight: '700', color: textColor, marginBottom: 6 }}>
              Nothing found
            </Text>
            <Text style={{ fontSize: 14, color: COLORS.muted, textAlign: 'center' }}>
              Try a different search or browse another category
            </Text>
          </View>
        ) : (
          filtered.map((item) => (
            <MenuItemCard key={item.id} item={item} onPress={() => goToProduct(item)} />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
