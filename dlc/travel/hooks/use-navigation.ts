import { useNavigation as useBaseNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootParamList } from '../types';

export const useNavigation = useBaseNavigation<NavigationProp<RootParamList>>;
