import React from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';

import { useAuth } from '@/auth/AuthProvider';
import * as profileApi from '@/api/profile';

const MenuOption = ({ icon, label, onPress, isDestructive = false }: any) => (
  <Pressable
    onPress={onPress}
    className="flex-row items-center bg-white p-4 border-b border-slate-50 active:bg-slate-50"
  >
    <View
      className={`w-9 h-9 rounded-full items-center justify-center ${isDestructive ? 'bg-red-50' : 'bg-slate-100'}`}
    >
      <Feather name={icon} size={18} color={isDestructive ? '#ef4444' : '#475569'} />
    </View>
    <Text
      className={`flex-1 ml-3 font-semibold text-base ${isDestructive ? 'text-red-600' : 'text-slate-700'}`}
    >
      {label}
    </Text>
    <Feather name="chevron-right" size={20} color="#cbd5e1" />
  </Pressable>
);

export function ProfileScreen({ navigation }: { navigation: any }) {
  const { logout } = useAuth();

  const { data } = useQuery({
    queryKey: ['profile'],
    queryFn: profileApi.getProfile
  });

  const initials = (data?.name ?? 'U').slice(0, 2).toUpperCase();

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
      <ScrollView>
        <View className="bg-white pb-6 pt-4 mb-4 border-b border-slate-100 items-center">
          <View className="relative mb-3">
            {data?.profile_picture ? (
              <Image
                source={{ uri: data.profile_picture }}
                className="w-24 h-24 rounded-full border-4 border-white shadow-sm"
              />
            ) : (
              <View className="w-24 h-24 rounded-full bg-indigo-100 items-center justify-center border-4 border-white shadow-sm">
                <Text className="text-3xl font-bold text-indigo-600">{initials}</Text>
              </View>
            )}
            <View className="absolute bottom-0 right-0 bg-green-500 w-6 h-6 rounded-full border-2 border-white" />
          </View>

          <Text className="text-xl font-bold text-slate-900">{data?.name}</Text>
          <Text className="text-slate-500 font-medium">{data?.email}</Text>

          {data?.bio && (
            <Text className="text-center text-slate-600 px-8 mt-3 leading-5">
              {data.bio}
            </Text>
          )}

          <View className="flex-row mt-4 gap-2">
            <View className="px-3 py-1 bg-slate-100 rounded-full">
              <Text className="text-xs font-bold text-slate-600 uppercase">
                {data?.role ?? 'Reader'}
              </Text>
            </View>
          </View>
        </View>

        <View className="bg-white border-y border-slate-100 mb-6">
          <Text className="px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-50">
            Account
          </Text>
          <MenuOption
            icon="user"
            label="Edit Profile"
            onPress={() => navigation.navigate('EditProfile')}
          />
          <MenuOption icon="bell" label="Notifications" onPress={() => {}} />
          <MenuOption icon="shield" label="Privacy & Security" onPress={() => {}} />
        </View>

        <View className="bg-white border-y border-slate-100">
          <MenuOption
            icon="log-out"
            label="Log Out"
            onPress={() => logout()}
            isDestructive
          />
        </View>

        <View className="p-6 items-center">
          <Text className="text-slate-400 text-xs">Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
