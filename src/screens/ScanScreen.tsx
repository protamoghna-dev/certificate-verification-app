
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { Camera, useCameraDevices, useCodeScanner } from 'react-native-vision-camera';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { colors } from '../theme/colors';

type Props = { navigation: StackNavigationProp<RootStackParamList, 'Scan'> };

export default function ScanScreen({ navigation }: Props) {
  const [hasPermission, setHasPermission] = useState(false);
  const devices = useCameraDevices();
  const device  = devices.find(d => d.position === 'back');

  useEffect(() => {
    Camera.requestCameraPermission().then(status => {
      setHasPermission(status === 'granted');
    });
  }, []);

  const codeScanner = useCodeScanner({
    codeTypes: ['qr'],
    onCodeScanned: codes => {
      if (codes.length > 0 && codes[0].value) {
        navigation.navigate('Verify', { hash: codes[0].value });
      }
    },
  });

  if (!hasPermission) return (
    <View style={styles.center}>
      <Text style={styles.text}>Camera permission required</Text>
    </View>
  );

  if (!device) return (
    <View style={styles.center}>
      <Text style={styles.text}>Loading camera...</Text>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        codeScanner={codeScanner}
      />
      <View style={styles.overlay}>
        <View style={styles.scanBox} />
        <Text style={styles.hint}>Point at a certificate QR code</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center:  { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  text:    { color: colors.text },
  overlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' },
  scanBox: { width: 220, height: 220, borderWidth: 2, borderColor: colors.primary, borderRadius: 12 },
  hint:    { color: '#fff', marginTop: 20, fontSize: 14 },
});