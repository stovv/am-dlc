import type React from 'react';
import { Platform, StyleSheet, TextInput, View } from 'react-native';
import { SearchIcon } from './icons';

export const SearchInput = ({ placeholder = 'Куда отправимся?', ...rest }) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <SearchIcon />
      </View>

      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#9BA0A6"
        style={[styles.input]}
        autoCorrect={false}
        autoCapitalize="none"
        {...rest}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F5F7',
    borderRadius: 999,
    paddingHorizontal: 16,
    height: 52,
  },
  iconContainer: {
    width: 24,
    height: 24,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#22252A',
    paddingVertical: Platform.select({ ios: 10, android: 8 }),
  },
});

export default SearchInput;
