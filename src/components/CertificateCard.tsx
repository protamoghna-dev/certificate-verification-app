
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import Clipboard from '@react-native-clipboard/clipboard';
import { colors } from '../theme/colors';
import { formatAddress, formatDate } from '../utils/hashHelper';
import { VerifyResult } from '../types';

interface Props {
  result: VerifyResult;
  hash: string;
}

export const CertificateCard: React.FC<Props> = ({ result, hash }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    Clipboard.setString(hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <View style={styles.card}>
      <Text style={result.isValid ? styles.validStatus : styles.invalidStatus}>
        {result.isValid ? '✅ VALID CERTIFICATE' : '❌ INVALID / REVOKED'}
      </Text>

      {/* QR Code */}
      <View style={styles.qrWrapper}>
        <QRCode value={hash} size={140} backgroundColor="transparent" color="#fff" />
      </View>

      {/* Details */}
      <View style={styles.row}>
        <Text style={styles.label}>Student</Text>
        <Text style={styles.value}>{result.recipientName}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Course</Text>
        <Text style={styles.value}>{result.courseName}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Issued On</Text>
        <Text style={styles.value}>{formatDate(result.issuedAt)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Issuer</Text>
        <Text style={styles.value}>{formatAddress(result.issuer)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Recipient</Text>
        <Text style={styles.value}>{formatAddress(result.recipient)}</Text>
      </View>

      {/* Copyable Hash */}
      <Text style={styles.hashLabel}>Certificate Hash</Text>
      <TouchableOpacity
        style={styles.hashBox}
        onPress={handleCopy}
        activeOpacity={0.7}>
        <Text style={styles.hash} numberOfLines={2}>{hash}</Text>
        <Text style={styles.copyBtn}>{copied ? '✅ Copied!' : '📋 Tap to Copy'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  validStatus: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.success,
    textAlign: 'center',
    marginBottom: 20,
  },
  invalidStatus: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.error,
    textAlign: 'center',
    marginBottom: 20,
  },
  qrWrapper:  { alignItems: 'center', marginBottom: 20 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  label: { color: colors.textMuted, fontSize: 13 },
  value: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    maxWidth: '65%',
    textAlign: 'right',
  },
  hashLabel: { color: colors.textMuted, fontSize: 11, marginTop: 16 },
  hashBox: {
    backgroundColor: colors.card,
    borderRadius: 8,
    padding: 12,
    marginTop: 6,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  hash: {
    color: colors.primary,
    fontSize: 11,
    fontFamily: 'monospace',
    marginBottom: 6,
  },
  copyBtn: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: 'right',
  },
});