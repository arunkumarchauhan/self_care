import { DefaultTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function HomeScreen() {
  const router = useRouter();

 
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
            require('../../assets/images/logo_medicine.png')
          } />
      </View>
      <Text style={{
        ...DefaultTheme.fonts.bold, fontSize: 18,
        color: '#CDCFCE',

      }} >Loading...</Text>
    </SafeAreaView>

  );
}
const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
