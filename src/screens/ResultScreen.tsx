
import React from 'react';
import { ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { CertificateCard } from '../components/CertificateCard';
import { colors } from '../theme/colors';
import { RootStackParamList } from '../types';

type Props = { route: RouteProp<RootStackParamList, 'Result'> };

export default function ResultScreen({ route }: Props) {
  const { result, hash } = route.params;
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <CertificateCard result={result} hash={hash} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:      { flex: 1, backgroundColor: colors.background },
  container: { padding: 20 },
});