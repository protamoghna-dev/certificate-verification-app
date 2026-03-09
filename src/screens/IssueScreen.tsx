import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView, Alert, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useContract } from '../hooks/useContract';
import { generateCertHash } from '../utils/hashHelper';
import { colors } from '../theme/colors';
import { MY_PRIVATE_KEY, RECIPIENT_ADDRESS, RECIPIENT_PRIVATE_KEY } from '../contracts/contractConfig';
import { ethers } from 'ethers';

export default function IssueScreen() {
  const [recipientAddress, setRecipientAddress] = useState(RECIPIENT_ADDRESS);
  const [recipientName,    setRecipientName]    = useState('');
  const [courseName,       setCourseName]       = useState('');
  const [privateKey,       setPrivateKey]       = useState(MY_PRIVATE_KEY);
  const [loading,          setLoading]          = useState(false);
  const [issuedHash,       setIssuedHash]       = useState('');

  const { issueCertificate } = useContract();

  const handleIssue = async () => {
    if (!ethers.isAddress(recipientAddress)) {
    Alert.alert('Invalid Address', 'Please enter a valid 0x wallet address.');
    return;
  }

 
    if (!recipientAddress || !recipientName || !courseName || !privateKey) {
      Alert.alert('Error', 'All fields are required.');
      return;
    }
    setLoading(true);
    try {
      const certHash = generateCertHash(recipientAddress, recipientName, courseName);
      await issueCertificate(recipientAddress, recipientName, courseName, certHash, privateKey);

      // Save locally for reference
      const stored = await AsyncStorage.getItem('issued_certs');
      const list   = stored ? JSON.parse(stored) : [];
      list.push({ certHash, recipientName, courseName, issuedAt: Date.now() });
      await AsyncStorage.setItem('issued_certs', JSON.stringify(list));

      setIssuedHash(certHash);
      Alert.alert('Success ✅', 'Certificate issued on-chain!');
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Transaction failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Input label="Recipient Wallet Address" placeholder="0x..." value={recipientAddress} onChangeText={setRecipientAddress} autoCapitalize="none" />
        <Input label="Recipient Name"           placeholder="e.g. Tom Sharma"              value={recipientName}    onChangeText={setRecipientName} />
        <Input label="Course Name"              placeholder="e.g. Solidity Fundamentals"   value={courseName}       onChangeText={setCourseName} />
        <Input label="Your Private Key (Issuer)" placeholder="0x..."                       value={privateKey}       onChangeText={setPrivateKey} secureTextEntry autoCapitalize="none" />

        <Button title="Issue Certificate on Blockchain" onPress={handleIssue} loading={loading} />

        {issuedHash ? (
          <View style={styles.hashBox}>
            <Text style={styles.hashLabel}>Certificate Hash:</Text>
            <Text style={styles.hash}>{issuedHash}</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:      { flex: 1, backgroundColor: colors.background },
  container: { padding: 24 },
  hashBox:   { backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginTop: 16 },
  hashLabel: { color: colors.textMuted, fontSize: 12 },
  hash:      { color: colors.primary, fontSize: 11, marginTop: 4, fontFamily: 'monospace' },
});