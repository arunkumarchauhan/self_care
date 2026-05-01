import { globalTextStyles } from "@/components/themed-text";
import { Colors } from "@/constants/theme";
import { Octicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";

export default function ThankYouScreen() {
    const router=useRouter();
  return (
    <View
      style={{
        backgroundColor: Colors.dark.accentPrimary,
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 28,
      }}
    >
      <View style={{ flexDirection: "row", gap: 11 }}>
        <Image
          source={require("../assets/images/logo_medicine_1.png")}
          style={{ height: 32, width: 32 }}
        />
        <Text
          style={{
            fontFamily: "Roboto",
            fontSize: 16,
            fontWeight: "600",
            color: Colors.dark.grayScale4,
          }}
        >
          Self Care
        </Text>
      </View>

      <View style={{ height: 44 }} />
      <Text
        style={[globalTextStyles.pageTitle, { color: Colors.light.grayScale4 }]}
      >
        Thank you!
      </Text>
      <View style={{ height: 29 }} />

      <Octicons name="check-circle" size={58} color={Colors.light.grayScale4} />
      <Text
        style={{
          fontSize: 18,
          fontFamily: "Roboto",
          fontWeight: "600",
          color: Colors.light.grayScale4,
          textAlign: "center",
        }}
      >
        Your visit has been successfully reserved, please pay for it to get an
        appointment with the selected doctor
      </Text>
      <View style={{ height: 94 }} />
      <Pressable onPress={()=>{router.dismissTo('/(tabs)')}}>
        <Text
          style={{
            textDecorationLine: "underline",
            color: Colors.light.grayScale4,
            fontSize: 18,
            fontWeight: "600",
            fontFamily: "Roboto",
          }}
        >
          Go to Home
        </Text>
      </Pressable>
    </View>
  );
}
