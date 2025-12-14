import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';

import { useAuth } from '@/auth/AuthProvider';

export function LoginScreen({ navigation }: { navigation: any }) {
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      await login({ email, password });
    } catch (e: any) {
      setError(e?.response?.data?.error ?? 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View className="flex-1 justify-center px-8">
          <View className="items-center mb-10">
            <View className="w-16 h-16 bg-indigo-600 rounded-2xl items-center justify-center mb-4 shadow-lg shadow-indigo-200">
              <Feather name="feather" size={32} color="white" />
            </View>
            <Text className="text-3xl font-bold text-slate-900 tracking-tight">WriteFlow</Text>
            <Text className="text-slate-500 mt-2 font-medium">Welcome back, author</Text>
          </View>

          <View className="gap-5">
            <View>
              <Text className="text-slate-600 font-medium mb-2 ml-1">Email</Text>
              <View className="flex-row items-center bg-slate-50 rounded-2xl px-4 py-3.5 border border-slate-100">
                <Feather name="mail" size={20} color="#64748b" />
                <TextInput
                  className="flex-1 ml-3 text-slate-900 font-medium text-base"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  placeholder="you@example.com"
                  placeholderTextColor="#94a3b8"
                />
              </View>
            </View>

            <View>
              <Text className="text-slate-600 font-medium mb-2 ml-1">Password</Text>
              <View className="flex-row items-center bg-slate-50 rounded-2xl px-4 py-3.5 border border-slate-100">
                <Feather name="lock" size={20} color="#64748b" />
                <TextInput
                  className="flex-1 ml-3 text-slate-900 font-medium text-base"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  placeholder="••••••••"
                  placeholderTextColor="#94a3b8"
                />
              </View>
            </View>

            {!!error && (
              <View className="bg-red-50 p-3 rounded-xl flex-row items-center">
                <Feather name="alert-circle" size={18} color="#ef4444" />
                <Text className="text-red-600 ml-2 font-medium flex-1">{error}</Text>
              </View>
            )}

            <Pressable
              className={`rounded-2xl py-4 items-center mt-2 shadow-lg ${submitting ? 'bg-indigo-400' : 'bg-indigo-600 shadow-indigo-200'}`}
              onPress={onSubmit}
              disabled={submitting}
            >
              {submitting ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text className="text-white font-bold text-lg">Sign In</Text>
              )}
            </Pressable>
          </View>

          <View className="flex-row justify-center mt-8">
            <Text className="text-slate-500">Don't have an account? </Text>
            <Pressable onPress={() => navigation.navigate('Register')}>
              <Text className="text-indigo-600 font-bold">Create one</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
