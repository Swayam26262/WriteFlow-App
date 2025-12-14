import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View
} from 'react-native';
import { useMutation } from '@tanstack/react-query';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';

import * as postsApi from '@/api/posts';

export function WriteScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('published');
  const [error, setError] = useState<string | null>(null);

  const createMutation = useMutation({
    mutationFn: postsApi.createPost,
    onError: (e: any) => {
      setError(e?.response?.data?.error ?? 'Failed to create post');
    },
    onSuccess: () => {
      setTitle('');
      setContent('');
      setStatus('draft');
      setError(null);
    }
  });

  const onSubmit = () => {
    setError(null);
    createMutation.mutate({ title, content, status });
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <View className="flex-row justify-between items-center px-4 py-3 border-b border-slate-100">
          <Text className="font-bold text-lg text-slate-800">New Story</Text>
          <Pressable
            onPress={onSubmit}
            disabled={createMutation.isPending || !title}
            className={`px-4 py-2 rounded-full ${createMutation.isPending || !title ? 'bg-slate-200' : 'bg-indigo-600'}`}
          >
            {createMutation.isPending ? (
              <ActivityIndicator size="small" color="white" />
            ) : (
              <Text className={`font-semibold ${!title ? 'text-slate-400' : 'text-white'}`}>Publish</Text>
            )}
          </Pressable>
        </View>

        <ScrollView className="flex-1 px-5 pt-4">
          <TextInput
            className="text-2xl font-bold text-slate-900 mb-4"
            placeholder="Title"
            placeholderTextColor="#cbd5e1"
            multiline
            value={title}
            onChangeText={setTitle}
          />

          <TextInput
            className="text-lg text-slate-600 leading-7 min-h-[300px]"
            placeholder="Tell your story..."
            placeholderTextColor="#94a3b8"
            multiline
            textAlignVertical="top"
            value={content}
            onChangeText={setContent}
          />

          {!!error && <Text className="mt-3 text-red-600">{error}</Text>}
        </ScrollView>

        <View className="flex-row items-center px-4 py-3 border-t border-slate-100 bg-slate-50">
          <Pressable
            onPress={() => setStatus(status === 'published' ? 'draft' : 'published')}
            className="flex-row items-center bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-sm"
          >
            <View
              className={`w-2 h-2 rounded-full mr-2 ${status === 'published' ? 'bg-green-500' : 'bg-amber-500'}`}
            />
            <Text className="text-xs font-semibold text-slate-700 capitalize">{status}</Text>
            <Feather
              name="chevron-down"
              size={14}
              color="#64748b"
              style={{ marginLeft: 4 }}
            />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
