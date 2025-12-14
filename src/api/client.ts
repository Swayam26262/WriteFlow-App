import axios from 'axios';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

import { getAuthToken } from '@/auth/tokenStorage';

type ExpoExtra = {
  apiBaseUrl?: string;
};

const extra = (Constants.expoConfig?.extra ?? {}) as ExpoExtra;

const localhost = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';
const resolvedBaseUrl = extra.apiBaseUrl ?? localhost;

export const apiBaseUrl = resolvedBaseUrl;

export const apiClient = axios.create({
  baseURL: resolvedBaseUrl,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

apiClient.interceptors.request.use(async (config: import('axios').InternalAxiosRequestConfig) => {
  const token = await getAuthToken();
  if (token) {
    const existingCookie =
      (config.headers as any)?.Cookie ?? (config.headers as any)?.cookie;

    const nextCookie = existingCookie
      ? `${existingCookie}; auth-token=${token}`
      : `auth-token=${token}`;

    (config.headers as any).Cookie = nextCookie;
  }
  return config;
});
