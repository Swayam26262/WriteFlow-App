import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View
} from 'react-native';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import * as profileApi from '@/api/profile';

export function EditProfileScreen({ navigation }: { navigation: any }) {
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ['profile'],
    queryFn: profileApi.getProfile
  });

  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (data) {
      setName(data.name ?? '');
      setBio(data.bio ?? '');
    }
  }, [data]);

  const mutation = useMutation({
    mutationFn: profileApi.updateProfile,
    onError: (e: any) => {
      setError(e?.response?.data?.error ?? 'Failed to update profile');
    },
    onSuccess: async () => {
      setError(null);
      await queryClient.invalidateQueries({ queryKey: ['profile'] });
      navigation.goBack();
    }
  });

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View className="flex-1 bg-white p-4">
        <Text className="text-2xl font-semibold text-slate-900">Edit profile</Text>

        <View className="mt-4 gap-2">
          <Text className="text-slate-700">Name</Text>
          <TextInput
            className="border border-slate-200 rounded-xl px-4 py-3 text-slate-900"
            value={name}
            onChangeText={setName}
            placeholder="Your name"
          />
        </View>

        <View className="mt-4 gap-2">
          <Text className="text-slate-700">Bio</Text>
          <TextInput
            className="border border-slate-200 rounded-xl px-4 py-3 text-slate-900"
            value={bio}
            onChangeText={setBio}
            placeholder="Tell people about yourself"
            multiline
            textAlignVertical="top"
            style={{ minHeight: 140 }}
          />
        </View>

        {!!error && <Text className="mt-3 text-red-600">{error}</Text>}

        <Pressable
          className={`mt-4 rounded-xl px-4 py-3 items-center ${mutation.isPending ? 'bg-slate-300' : 'bg-slate-900'}`}
          onPress={() => mutation.mutate({ name, bio })}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text className="text-white font-semibold">Save</Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
