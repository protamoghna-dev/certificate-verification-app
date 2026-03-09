import React from 'react';
import { TextInput, Text, View, StyleSheet, TextInputProps } from 'react-native';
import { colors } from '../theme/colors';

interface Props extends TextInputProps {
  label: string;
}

export const Input: React.FC<Props> = ({ label, ...props }) => (
  <View style={styles.wrapper}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={styles.input}
      placeholderTextColor={colors.textMuted}
      {...props}
    />
  </View>
);

const styles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  label:   { color: colors.textMuted, fontSize: 13, marginBottom: 6 },
  input: {
    backgroundColor: colors.surface,
    color:           colors.text,
    borderRadius:    10,
    padding:         14,
    borderWidth:     1,
    borderColor:     colors.border,
    fontSize:        15,
  },
});