// src/screens/SignupScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '@/types';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { COLORS } from '@/constants/mockData';

type Nav = StackNavigationProp<AuthStackParamList, 'Signup'>;

const validate = (name: string, email: string, password: string, confirm: string) => {
  const errors: { name?: string; email?: string; password?: string; confirm?: string } = {};
  if (!name.trim() || name.trim().length < 2) errors.name = 'Enter your full name';
  if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = 'Enter a valid email address';
  if (!password || password.length < 6) errors.password = 'At least 6 characters';
  if (password !== confirm) errors.confirm = 'Passwords do not match';
  return errors;
};

export const SignupScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { signup, isLoading, error, clearError } = useAuthStore();
  const isDark = useColorScheme() === 'dark';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSignup = async () => {
    const errs = validate(name, email, password, confirm);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    clearError();
    await signup(name, email, password);
  };

  const bg = isDark ? COLORS.surfaceDark : COLORS.surface;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, padding: 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Back button */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              backgroundColor: isDark ? COLORS.cardDark : COLORS.card,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 24,
            }}
          >
            <Ionicons name="arrow-back" size={20} color={isDark ? COLORS.textDark : COLORS.text} />
          </TouchableOpacity>

          <Text
            style={{
              fontSize: 32,
              fontWeight: '900',
              color: isDark ? COLORS.textDark : COLORS.text,
              letterSpacing: -1,
              marginBottom: 8,
            }}
          >
            Create account
          </Text>
          <Text style={{ fontSize: 15, color: COLORS.muted, marginBottom: 32 }}>
            Join Flavr and start ordering
          </Text>

          {error && (
            <View
              style={{
                backgroundColor: '#FEF2F2',
                borderRadius: 12,
                padding: 12,
                marginBottom: 16,
              }}
            >
              <Text style={{ fontSize: 13, color: COLORS.error }}>⚠️ {error}</Text>
            </View>
          )}

          <Input
            label="Full Name"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            autoComplete="name"
            leftIcon="person-outline"
            error={errors.name}
            placeholder="Alex Mukasa"
          />
          <Input
            label="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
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
            placeholder="Min. 6 characters"
          />
          <Input
            label="Confirm Password"
            value={confirm}
            onChangeText={setConfirm}
            secureTextEntry
            leftIcon="shield-checkmark-outline"
            error={errors.confirm}
            placeholder="Repeat password"
          />

          <View style={{ marginTop: 8 }}>
            <Button title="Create Account" onPress={handleSignup} loading={isLoading} />
          </View>

          <View
            style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 28, gap: 4 }}
          >
            <Text style={{ color: COLORS.muted, fontSize: 15 }}>Already have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={{ color: COLORS.primary, fontWeight: '700', fontSize: 15 }}>
                Sign in
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
