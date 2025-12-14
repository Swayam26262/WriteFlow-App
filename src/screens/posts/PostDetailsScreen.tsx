import React, { useEffect } from 'react';
import { ActivityIndicator, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import RenderHTML from 'react-native-render-html';
import { useQuery } from '@tanstack/react-query';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import * as postsApi from '@/api/posts';
import type { AppStackParamList } from '@/navigation/RootNavigator';

type Props = NativeStackScreenProps<AppStackParamList, 'PostDetails'>;

export function PostDetailsScreen({ route }: Props) {
  const id = Number(route.params.id);
  const { width } = useWindowDimensions();

  const tagsStyles = {
    p: { marginBottom: 10, lineHeight: 24, fontSize: 16, color: '#334155' },
    img: { borderRadius: 8, marginVertical: 10 },
    h1: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
    a: { color: '#2563eb', textDecorationLine: 'underline' }
  };

  const { data, isLoading } = useQuery({
    queryKey: ['post', id],
    queryFn: () => postsApi.getPostById(id),
    enabled: Number.isFinite(id)
  });

  useEffect(() => {
    if (!Number.isFinite(id)) return;
    postsApi.incrementPostView(id).catch(() => undefined);
  }, [id]);

  if (isLoading || !data) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-white" contentContainerClassName="p-4">
      <Text className="text-2xl font-semibold text-slate-900">{data.title}</Text>
      <Text className="mt-1 text-slate-600">
        By {data.author?.name ?? `Author #${data.author_id}`}
      </Text>
      <Text className="mt-2 text-xs text-slate-500">Likes: {data.like_count}</Text>

      <View className="mt-4">
        <RenderHTML
          contentWidth={width - 32}
          source={{ html: data.content ?? '' }}
          baseStyle={{ color: '#0f172a', fontSize: 16, lineHeight: 24 }}
          tagsStyles={tagsStyles as any}
        />
      </View>
    </ScrollView>
  );
}
