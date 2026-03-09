import React, { useState } from 'react';
import {
  View, Text, FlatList, StyleSheet,
  SafeAreaView, ActivityIndicator,
} from 'react-native';
import { useContract } from '../hooks/useContract';
import { VerifyResult, RootStackParamList } from '../types';
import { colors } from '../theme/colors';
import { formatDate, formatAddress } from '../utils/hashHelper';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RECIPIENT_ADDRESS } from '../contracts/contractConfig';

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'MyCertificates'>;
  route: RouteProp<RootStackParamList, 'MyCertificates'>;
};

export default function MyCertificatesScreen({ navigation }: Props) {
  const [address, setAddress]   = useState(RECIPIENT_ADDRESS);
  const [certs, setCerts]       = useState<{ hash: string; data: VerifyResult }[]>([]);
  const [loading, setLoading]   = useState(false);
  const [searched, setSearched] = useState(false);

  const { getCertificatesByRecipient, verifyCertificate } = useContract();

  const fetchCerts = async () => {
    if (!address.trim()) {
      return;
    }
    setLoading(true);
    setSearched(false);
    try {
      const hashes = await getCertificatesByRecipient(address.trim());
      const details = await Promise.all(
        hashes.map(async (hash: string) => ({
          hash,
          data: await verifyCertificate(hash),
        }))
      );
      setCerts(details);
    } catch (e) {
      console.error(e);
      setCerts([]);
    } finally {
      setLoading(false);
      setSearched(true);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        {/* Address Input */}
        <Input
          label="Recipient Wallet Address"
          placeholder="0x..."
          value={address}
          onChangeText={setAddress}
          autoCapitalize="none"
        />
        <Button
          title="🔍 Fetch Certificates"
          onPress={fetchCerts}
          loading={loading}
        />

        {/* Results */}
        {loading ? (
          <ActivityIndicator
            color={colors.primary}
            size="large"
            style={{ marginTop: 32 }}
          />
        ) : (
          <FlatList
            data={certs}
            keyExtractor={item => item.hash}
            style={{ marginTop: 16 }}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Text style={styles.course}>{item.data.courseName}</Text>
                <Text style={styles.meta}>
                  Student: {item.data.recipientName}
                </Text>
                <Text style={styles.meta}>
                  Issued: {formatDate(item.data.issuedAt)}
                </Text>
                <Text style={styles.meta}>
                  Issuer: {formatAddress(item.data.issuer)}
                </Text>
                <Text style={item.data.isValid ? styles.valid : styles.invalid}>
                  {item.data.isValid ? '✅ Valid' : '❌ Revoked'}
                </Text>
                <Button
                  title="View Full Certificate"
                  onPress={() =>
                    navigation.navigate('Result', {
                      result: item.data,
                      hash: item.hash,
                    })
                  }
                  variant="secondary"
                  style={{ marginTop: 8 }}
                />
              </View>
            )}
            ListEmptyComponent={
              searched ? (
                <Text style={styles.empty}>
                  No certificates found for this address.
                </Text>
              ) : null
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:      { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: 20 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  course:  { color: colors.text, fontSize: 16, fontWeight: '700', marginBottom: 6 },
  meta:    { color: colors.textMuted, fontSize: 12, marginBottom: 2 },
  valid:   { color: colors.success, fontWeight: '600', marginTop: 4 },
  invalid: { color: colors.error, fontWeight: '600', marginTop: 4 },
  empty:   { color: colors.textMuted, textAlign: 'center', marginTop: 40, fontSize: 15 },
});