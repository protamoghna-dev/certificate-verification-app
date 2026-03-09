import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import { RootStackParamList } from '../types';

type Props = { navigation: StackNavigationProp<RootStackParamList, 'Home'> };

export default function HomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.logo}>🎓</Text>
        <Text style={styles.title}>CertVerify</Text>
        <Text style={styles.subtitle}>Blockchain Certificate Verification</Text>

        <View style={styles.buttonGroup}>
          <Button title="🏛️  Issue Certificate"   onPress={() => navigation.navigate('Issue')} />
          <Button title="🔍  Verify Certificate"  onPress={() => navigation.navigate('Verify', {})} variant="secondary" />
          <Button title="📜  My Certificates"     onPress={() => navigation.navigate('MyCertificates', { address: '' })} variant="secondary" />
          <Button title="📷  Scan QR Code"        onPress={() => navigation.navigate('Scan')} variant="secondary" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: colors.background },
  container:   { flex: 1, justifyContent: 'center', padding: 28 },
  logo:        { fontSize: 64, textAlign: 'center', marginBottom: 12 },
  title:       { fontSize: 36, fontWeight: 'bold', color: colors.primary, textAlign: 'center' },
  subtitle:    { fontSize: 14, color: colors.textMuted, textAlign: 'center', marginBottom: 48 },
  buttonGroup: { gap: 4 },
});