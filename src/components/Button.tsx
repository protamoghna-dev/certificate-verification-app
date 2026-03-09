import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../theme/colors';

interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  style?: ViewStyle;
}

export const Button: React.FC<Props> = ({
  title, onPress, loading, variant = 'primary', style
}) => {
  const bgColor = {
    primary:   colors.primary,
    secondary: colors.card,
    danger:    colors.error,
  }[variant];

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: bgColor }, style]}
      onPress={onPress}
      disabled={loading}>
      {loading
        ? <ActivityIndicator color="#fff" />
        : <Text style={styles.text}>{title}</Text>
      }
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: { padding: 16, borderRadius: 12, alignItems: 'center', marginVertical: 8 },
  text:   { color: '#fff', fontSize: 16, fontWeight: '600' },
});