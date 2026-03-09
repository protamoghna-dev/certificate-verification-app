
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { colors } from '../theme/colors';

import HomeScreen           from '../screens/HomeScreen';
import IssueScreen          from '../screens/IssueScreen';
import VerifyScreen         from '../screens/VerifyScreen';
import ScanScreen           from '../screens/ScanScreen';
import ResultScreen         from '../screens/ResultScreen';
import MyCertificatesScreen from '../screens/MyCertificatesScreen';

const Stack = createStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle:      { backgroundColor: colors.background },
        headerTintColor:  colors.primary,
        headerTitleStyle: { fontWeight: 'bold', color: colors.text },
        cardStyle:        { backgroundColor: colors.background },
      }}>
      <Stack.Screen name="Home"           component={HomeScreen}           options={{ headerShown: false }} />
      <Stack.Screen name="Issue"          component={IssueScreen}          options={{ title: 'Issue Certificate' }} />
      <Stack.Screen name="Verify"         component={VerifyScreen}         options={{ title: 'Verify Certificate' }} />
      <Stack.Screen name="Scan"           component={ScanScreen}           options={{ title: 'Scan QR Code' }} />
      <Stack.Screen name="Result"         component={ResultScreen}         options={{ title: 'Certificate Result' }} />
      <Stack.Screen name="MyCertificates" component={MyCertificatesScreen} options={{ title: 'My Certificates' }} />
    </Stack.Navigator>
  );
}