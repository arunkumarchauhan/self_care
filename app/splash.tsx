import { DefaultTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      router.replace('/onboarding');
   
    }, 2000);

    return () => clearTimeout(timeout);
  });
  return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'space-between', backgroundColor: DefaultTheme.colors.background }} >
     <View/>
      <View >
        <Text style={
          {
            ...DefaultTheme.fonts.bold,
            fontSize: 28,
          }
        }>Self Care</Text>

        <Image
          style={{ marginTop: 32 }}
          source={
            require('../assets/images/logo_medicine.png')
          } />
      </View>
      <Text style={{
        ...DefaultTheme.fonts.bold, fontSize: 18,
        color: '#CDCFCE',

      }} >Loading...</Text>
    </SafeAreaView>

  );
}
