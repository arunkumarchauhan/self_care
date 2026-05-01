import MapView from "@/components/map-view";
import AppButton from "@/components/ui/app_button";
import DrIntroCard from "@/components/ui/dr_intro_card";
import { Colors } from "@/constants/theme";
import { DefaultTheme } from "@react-navigation/native";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LocationDetailRow } from "./visit_screen";

export default function ConfirmAppointment() {
  const doctor = useLocalSearchParams();
  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={{
        backgroundColor: DefaultTheme.colors.background,
        flex: 1,
      }}
    >
      <ScrollView>
        <DrIntroCard
          showMoney={false}
          name={doctor?.name.toString()}
          reviewCount={doctor?.reviewCount.toString()}
          reviews={doctor?.rating.toString()}
          image={doctor?.image}
          speciality={doctor!.speciality.toString()}
          fees={doctor!.fees.toString()}
        />
        <View style={{ height: 28 }} />

        <View
          style={{
            flexDirection: "row",
            flex: 1,
            justifyContent: "space-between",
            marginHorizontal: 28,
          }}
        >
          <View>
            <Text style={confirmStyleSheet.title}>Date:</Text>
            <Text style={confirmStyleSheet.value}>26 March, 2023</Text>
          </View>
          <View>
            <Text style={confirmStyleSheet.title}>Time:</Text>
            <Text style={confirmStyleSheet.value}>16:00</Text>
          </View>
        </View>
        <View style={{ height: 15 }} />
        <LocationDetailRow />
        <View style={{ marginHorizontal: 28, marginTop: 14 }}>
          <MapView />
          <View style={{ height: 36 }} />
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={confirmStyleSheet.title}>Fees</Text>
            <Text
              style={{ fontFamily: "Inter", fontSize: 28, fontWeight: "600" }}
            >
              $95
            </Text>
          </View>
          <View style={{ height: 16 }} />
          <AppButton
            onPress={function (): void {
              router.push("/payment_options_screen");
            }}
            title={"Go to payment"}
          />
          <View style={{ height: 28 }} />
          <View style={{ alignItems: "center" }}>
            <Pressable
              onPress={() => {
                console.log("Hello ");
              }}
            >
              <Text
                style={{
                  fontFamily: "Roboto",
                  fontSize: 16,
                  fontWeight: "600",
                  color: Colors.light.grayScale2,
                }}
              >
                Cancel reservation
              </Text>
            </Pressable>
          </View>
          <View style={{ height: 28 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const confirmStyleSheet = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: "600",
    fontFamily: "Roboto",
    color: Colors.dark.grayScale1,
  },
  value: {
    fontSize: 14,
    fontWeight: "500",
    fontFamily: "Inter",
    color: Colors.dark.grayScale2,
  },
});
