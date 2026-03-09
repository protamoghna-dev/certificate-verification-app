import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useContract } from '../hooks/useContract';
import { colors } from '../theme/colors';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'Verify'>;
  route:      RouteProp<RootStackParamList, 'Verify'>;
};

export default function VerifyScreen({ navigation, route }: Props) {
  const [hash,    setHash]    = useState(route.params?.hash ?? '');
  const [loading, setLoading] = useState(false);
  const { verifyCertificate } = useContract();

  const handleVerify = async () => {
    if (!hash.trim()) { Alert.alert('Error', 'Enter a certificate hash'); return; }
    setLoading(true);
    try {
      const result = await verifyCertificate(hash.trim());
      navigation.navigate('Result', { result, hash: hash.trim() });
    } catch {
      Alert.alert('Not Found', 'No certificate found for this hash.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Input
          label="Certificate Hash"
          placeholder="0x..."
          value={hash}
          onChangeText={setHash}
          multiline
          autoCapitalize="none"
        />
        <Button title="🔍 Verify Certificate" onPress={handleVerify} loading={loading} />
        <Button title="📷 Scan QR Code Instead" onPress={() => navigation.navigate('Scan')} variant="secondary" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:      { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: 24, justifyContent: 'center' },
});