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

import { useAuth } from '@/auth/AuthProvider';

export function RegisterScreen() {
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      await register({ name, email, password });
    } catch (e: any) {
      setError(e?.response?.data?.error ?? 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View className="flex-1 justify-center px-5 gap-3 bg-white">
        <Text className="text-3xl font-semibold text-slate-900">Create account</Text>

        <View className="gap-2">
          <Text className="text-slate-700">Name</Text>
          <TextInput
            className="border border-slate-200 rounded-xl px-4 py-3 text-slate-900"
            value={name}
            onChangeText={setName}
            placeholder="Your name"
          />
        </View>

        <View className="gap-2">
          <Text className="text-slate-700">Email</Text>
          <TextInput
            className="border border-slate-200 rounded-xl px-4 py-3 text-slate-900"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="you@example.com"
          />
        </View>

        <View className="gap-2">
          <Text className="text-slate-700">Password</Text>
          <TextInput
            className="border border-slate-200 rounded-xl px-4 py-3 text-slate-900"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="••••••••"
          />
        </View>

        {!!error && <Text className="text-red-600">{error}</Text>}

        <Pressable
          className={`rounded-xl px-4 py-3 items-center ${submitting ? 'bg-slate-300' : 'bg-slate-900'}`}
          onPress={onSubmit}
          disabled={submitting}
        >
          {submitting ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text className="text-white font-semibold">Register</Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
