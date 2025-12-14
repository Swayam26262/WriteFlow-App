import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  Text,
  TextInput,
  View,
  type PressableStateCallbackType
} from 'react-native';
import { type InfiniteData, useInfiniteQuery } from '@tanstack/react-query';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Feather } from '@expo/vector-icons';

import * as postsApi from '@/api/posts';
import type { Post } from '@/types/models';
import type { AppStackParamList } from '@/navigation/RootNavigator';
import type { TabParamList } from '@/navigation/Tabs';

const PAGE_SIZE = 10;

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Home'>,
  NativeStackScreenProps<AppStackParamList>
>;

const PostCard = React.memo(
  ({ item, onPress }: { item: Post; onPress: (id: number) => void }) => (
    <Pressable
      className="mb-5 mx-4 bg-white rounded-3xl p-5 shadow-sm border border-slate-100"
      onPress={() => onPress(item.id)}
      style={({ pressed }: PressableStateCallbackType) => ({
        opacity: pressed ? 0.9 : 1,
        transform: [{ scale: pressed ? 0.98 : 1 }]
      })}
    >
      <View className="flex-row justify-between items-start mb-3">
        <View className="bg-indigo-50 px-3 py-1 rounded-full">
          <Text className="text-indigo-600 text-xs font-bold uppercase tracking-wider">
            Article
          </Text>
        </View>
        <Text className="text-slate-400 text-xs">
          {item.created_at ? new Date(item.created_at as any).toLocaleDateString() : ''}
        </Text>
      </View>

      <Text className="text-xl font-bold text-slate-900 leading-7 mb-2" numberOfLines={2}>
        {item.title}
      </Text>
      {!!item.excerpt && (
        <Text className="text-slate-500 leading-5 mb-4" numberOfLines={3}>
          {item.excerpt}
        </Text>
      )}

      <View className="flex-row items-center border-t border-slate-50 pt-3 mt-1">
        <View className="flex-row items-center mr-5">
          <Feather name="eye" size={14} color="#94a3b8" />
          <Text className="ml-1.5 text-xs text-slate-500 font-medium">
            {item.view_count}
          </Text>
        </View>
        <View className="flex-row items-center">
          <Feather name="heart" size={14} color="#94a3b8" />
          <Text className="ml-1.5 text-xs text-slate-500 font-medium">
            {item.like_count}
          </Text>
        </View>
        <View className="flex-1" />
        <Text className="text-indigo-600 text-xs font-semibold">Read more →</Text>
      </View>
    </Pressable>
  )
);

export function HomeScreen({ navigation }: Props) {
  const [q, setQ] = useState('');

  const queryKey = useMemo(() => ['posts', { q }] as const, [q]);

  const {
    data,
    isLoading,
    isFetching,
    fetchNextPage,
    hasNextPage,
    refetch,
    isRefetching
  } = useInfiniteQuery<Post[], Error, InfiniteData<Post[]>, typeof queryKey, number>({
    queryKey,
    initialPageParam: 1,
    queryFn: ({ pageParam }: { pageParam: number }) =>
      postsApi.getPosts({ page: pageParam, limit: PAGE_SIZE, q: q || undefined }),
    getNextPageParam: (lastPage: Post[], allPages: Post[][]) => {
      if (!lastPage || lastPage.length < PAGE_SIZE) return undefined;
      return allPages.length + 1;
    }
  });

  const posts = (data?.pages.flat() ?? []).filter(
    (p: Post | undefined | null): p is Post => !!p && typeof (p as any).id === 'number'
  );

  const handlePressPost = useCallback(
    (id: number) => {
      navigation.navigate('PostDetails', { id });
    },
    [navigation]
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
      <View className="px-4 py-2 bg-white border-b border-slate-100 z-10">
        <View className="flex-row items-center bg-slate-100 rounded-xl px-3 py-2.5">
          <Feather name="search" size={18} color="#94a3b8" />
          <TextInput
            className="flex-1 ml-2 text-slate-900 font-medium"
            placeholder="Search stories..."
            placeholderTextColor="#94a3b8"
            value={q}
            onChangeText={setQ}
          />
        </View>
      </View>

      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color="#4f46e5" />
        </View>
      ) : (
        <FlatList<Post>
          contentContainerStyle={{ paddingTop: 16, paddingBottom: 20 }}
          data={posts}
          keyExtractor={(item: Post, index: number) =>
            item?.id != null ? String(item.id) : `post-${index}`
          }
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={refetch}
              tintColor="#4f46e5"
            />
          }
          onEndReached={() => {
            if (hasNextPage && !isFetching) fetchNextPage();
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetching && hasNextPage ? (
              <View className="py-4">
                <ActivityIndicator color="#4f46e5" />
              </View>
            ) : null
          }
          renderItem={({ item }: { item: Post }) => (
            <PostCard item={item} onPress={handlePressPost} />
          )}
        />
      )}
    </SafeAreaView>
  );
}
