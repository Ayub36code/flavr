// src/screens/LoginScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  useColorScheme,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList, RootStackParamList } from '../types';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { COLORS } from '../constants/mockData';

type Nav = StackNavigationProp<AuthStackParamList, 'Login'>;

const validate = (email: string, password: string) => {
  const errors: { email?: string; password?: string } = {};
  if (!email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email';
  if (!password) errors.password = 'Password is required';
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters';
  return errors;
};

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { login, continueAsGuest, isLoading, error, clearError } = useAuthStore();
  const isDark = useColorScheme() === 'dark';

  const [email, setEmail] = useState('demo@flavr.app');
  const [password, setPassword] = useState('password');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleLogin = async () => {
    const errs = validate(email, password);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    clearError();
    await login(email, password);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? COLORS.surfaceDark : COLORS.surface }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, padding: 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={{ alignItems: 'center', marginTop: 24, marginBottom: 40 }}>
            <LinearGradient
              colors={['#FF4D00', '#FF8C42']}
              style={{
                width: 72,
                height: 72,
                borderRadius: 22,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 20,
              }}
            >
              <Text style={{ fontSize: 36 }}>🍽️</Text>
            </LinearGradient>
            <Text
              style={{
                fontSize: 32,
                fontWeight: '900',
                color: isDark ? COLORS.textDark : COLORS.text,
                letterSpacing: -1,
              }}
            >
              Welcome back
            </Text>
            <Text style={{ fontSize: 15, color: COLORS.muted, marginTop: 6 }}>
              Sign in to continue ordering
            </Text>
          </View>

          {/* Demo hint */}
          <View
            style={{
              backgroundColor: isDark ? '#2A1F17' : '#FFF7F3',
              borderRadius: 12,
              padding: 12,
              marginBottom: 20,
              borderLeftWidth: 3,
              borderLeftColor: COLORS.primary,
            }}
          >
            <Text style={{ fontSize: 12, color: COLORS.muted, fontWeight: '600' }}>
              🧪 Demo credentials pre-filled — just tap Sign In
            </Text>
          </View>

          {/* API error */}
          {error && (
            <View
              style={{
                backgroundColor: '#FEF2F2',
                borderRadius: 12,
                padding: 12,
                marginBottom: 16,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Text style={{ fontSize: 13, color: COLORS.error, flex: 1 }}>⚠️ {error}</Text>
            </View>
          )}

          {/* Form */}
          <Input
            label="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            leftIcon="mail-outline"
            error={errors.email}
            placeholder="you@example.com"
          />
          <Input
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            leftIcon="lock-closed-outline"
            error={errors.password}
            placeholder="••••••••"
          />

          <TouchableOpacity style={{ alignSelf: 'flex-end', marginBottom: 28, marginTop: -8 }}>
            <Text style={{ color: COLORS.primary, fontWeight: '600', fontSize: 14 }}>
              Forgot password?
            </Text>
          </TouchableOpacity>

          <Button title="Sign In" onPress={handleLogin} loading={isLoading} />

          <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 24 }}>
            <View style={{ flex: 1, height: 1, backgroundColor: isDark ? COLORS.borderDark : COLORS.border }} />
            <Text style={{ marginHorizontal: 12, color: COLORS.muted, fontSize: 13 }}>or</Text>
            <View style={{ flex: 1, height: 1, backgroundColor: isDark ? COLORS.borderDark : COLORS.border }} />
          </View>

          <Button
            title="Continue as Guest"
            onPress={continueAsGuest}
            variant="secondary"
          />

          <View
            style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 32, gap: 4 }}
          >
            <Text style={{ color: COLORS.muted, fontSize: 15 }}>Don't have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
              <Text style={{ color: COLORS.primary, fontWeight: '700', fontSize: 15 }}>
                Sign up
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
