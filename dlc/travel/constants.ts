import { Platform } from 'react-native';

export const CDN_URL = Platform.OS === 'android' ? 'http://10.0.2.2' : 'http://127.0.0.1';
