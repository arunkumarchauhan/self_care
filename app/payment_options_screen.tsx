import { globalTextStyles } from "@/components/themed-text";
import AppButton from "@/components/ui/app_button";
import { Colors } from "@/constants/theme";
import { Octicons } from "@expo/vector-icons";
import { DefaultTheme } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function PaymentOptionsScreen() {
  const [isUpiSelected, setUpiSelected] = useState(false);
  const router=useRouter();
  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={{
        backgroundColor: DefaultTheme.colors.background,
        flex: 1,
      }}
    >
      <View
        style={{
          marginHorizontal: 34,
          justifyContent: "space-between",
          flex: 1,
        }}
      >
        <View>
          <Text style={[globalTextStyles.pageTitle]}>Payment Options</Text>
          <View style={{ height: 28 }} />
          <RadioButton
            isSelected={!isUpiSelected}
            text={"Pay on a visit"}
            onPress={() => setUpiSelected(false)}
          />
          <View style={{ height: 18 }} />
          <RadioButton
            isSelected={isUpiSelected}
            text={"UPI"}
            onPress={() => setUpiSelected(true)}
          />
        </View>
        <View>
          <AppButton
            onPress={function (): void {
              router.push('/thank_you_screen');
            }}
            title={"Pay"}
          />
          <View style={{ height: 51 }} />
        </View>
      </View>
    </SafeAreaView>
  );
}

function RadioButton({
  isSelected,
  text,
  onPress,
}: {
  isSelected: boolean;
  text: string;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress}>
      <View
        style={{
          paddingHorizontal: 28,
          paddingVertical: 28,
          backgroundColor: Colors.light.white,
          borderRadius: 18,
          flexDirection: "row",
          gap: 12,
        }}
      >
        <Octicons
          name={isSelected ? "check-circle-fill" : "circle"}
          size={18}
          color={Colors.light.accentPrimary}
        />
        <Text style={{ fontFamily: "Roboto", fontSize: 18, fontWeight: "600" }}>
          {text}
        </Text>
      </View>
    </Pressable>
  );
}
