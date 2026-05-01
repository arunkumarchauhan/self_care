import ActionButton from "@/components/ui/action_button";
import { Colors } from "@/constants/theme";
import { EvilIcons, FontAwesome } from "@expo/vector-icons";
import { DefaultTheme } from "@react-navigation/native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ColorValue, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/Ionicons";
import MapView from "../components/map-view";
import { globalTextStyles } from "../components/themed-text";
import DrIntroCard from "../components/ui/dr_intro_card";

export default function VisitScreen() {
  const [selectedDay, setSelectedDay] = useState(24);
  const [selectedTime, setTime] = useState(timings.filter((e)=>e.isAvaiable)[1].time);
  const router = useRouter();
  const {
    name,
    image,
    speciality,
    reviewCount,
    rating,
    fees,
    showCancelAppointment,
  } = useLocalSearchParams();
  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={{
        backgroundColor: DefaultTheme.colors.background,
        flex: 1,
      }}
    >
      <ScrollView>
        <DrIntroCard showMoney={true} name={name.toString()} reviewCount={(reviewCount.toString())} reviews={(reviewCount.toString())} image={image } speciality={speciality.toString()} fees={(fees.toString())} />

        <View
          style={{
            marginHorizontal: 28,
            marginTop: 14,
            marginBottom: 29,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <View style={{ flex: 1, marginRight: 10 }}>
            <TitleSubTitle title={"Patients"} subTitle={"+" + reviewCount} />
          </View>
          <View style={{ flex: 1, marginRight: 10 }}>
            <TitleSubTitle title={"Experiences"} subTitle={"+8 year"} />
          </View>
          <View style={{ flex: 1 }}>
            <TitleSubTitle
              title={"Ratings"}
              subTitle={rating.toString()}
              isStarRequired={true}
            />
          </View>
        </View>

        {showCancelAppointment == "true" && (
          <ActionButton
            text={"Сancel a visit"}
            backgroundColor={Colors.dark.black}
            arrowColorDull={Colors.light.color676A69}
            onPress={() => {
              console.log("Cancel visit");
            }}
          />
        )}
        <View style={{ marginHorizontal: 28 }}>
          <Text style={globalTextStyles.subtitle}> Schedule</Text>
          <View style={{ height: 12 }} />
          <ScrollView horizontal={true} contentContainerStyle={{ gap: 20 }}>
            <CalenderTile
              isSelected={selectedDay === 23}
              day={23}
              month={"March"}
              onPress={() => setSelectedDay(23)}
            />
            <CalenderTile
              isSelected={selectedDay === 24}
              day={24}
              month={"March"}
              onPress={() => setSelectedDay(24)}
            />
            <CalenderTile
              isSelected={selectedDay === 25}
              day={25}
              month={"March"}
              onPress={() => setSelectedDay(25)}
            />
            <CalenderTile
              isSelected={selectedDay === 26}
              day={26}
              month={"March"}
              onPress={() => setSelectedDay(26)}
            />
            <CalenderTile
              isSelected={selectedDay === 27}
              day={27}
              month={"March"}
              onPress={() => setSelectedDay(27)}
            />
          </ScrollView>
        </View>
        <View style={{ height: 28 }} />
        <View style={{ marginHorizontal: 28 }}>
          <Text style={globalTextStyles.subtitle}> Time</Text>
          <View style={{ height: 12 }} />
          <View style={{ gap: 10, flexDirection: "row", flexWrap: "wrap" }}>
            {timings.map((t) => (
              <TimeCard
                key={t.time}
                text={t.time}
                isAvailable={t.isAvaiable}
                isSelected={t.time === selectedTime}
                onPress={setTime}
              />
            ))}
          </View>
        </View>
        <View style={{ height: 28 }} />
        {showCancelAppointment != "true" && (
          <ActionButton
            text={"Make appointment"}
            backgroundColor={Colors.light.accentPrimary}
            arrowColorDull={Colors.light.color9CDDBC}
            onPress={() => {
              router.push({pathname:"/confirm_appointment",params:{
                name,
                image,
                speciality,
                reviewCount,
                rating,
                fees,
                showCancelAppointment,
              }});
            }}
          />
        )}
        <View style={{ marginHorizontal: 28 }}>
          <Text style={globalTextStyles.subtitle}> About a doctor</Text>
          <View style={{ height: 12 }} />
          <Text
            style={{
              fontFamily: "Inter",
              fontWeight: "500",
              fontSize: 14,
              color: Colors.dark.grayScale2,
            }}
          >
            Pellentesque placerat arcu in risus facilisis, sed laoreet eros
            laoreet...
          </Text>
          <View style={{ height: 29 }} />
          <Text style={globalTextStyles.subtitle}> Location</Text>
        </View>
        <View style={{ height: 12 }} />
        <LocationDetailRow />
        <View style={{ height: 14 }} />
        <View style={{ marginHorizontal: 28 }}>
          <MapView />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
function TimeCard({
  text,
  onPress,
  fontColor,
  isAvailable,
  isSelected,
}: {
  text: string;
  onPress?: (text: string) => void;
  fontColor?: ColorValue;
  isAvailable: boolean;
  isSelected: boolean;
}) {
  return (
    <Pressable onPress={isAvailable ? () => onPress!(text) : null}>
      <View
        style={{
          paddingHorizontal: 23,
          paddingVertical: 13,
          backgroundColor: !isAvailable
            ? Colors.light.grayScale4
            : isSelected
            ? Colors.light.accentPrimary
            : Colors.light.white,
          borderRadius: 7,
        }}
      >
        <Text
          style={{
            fontFamily: "Inter",
            fontSize: 14,
            fontWeight: "500",
            color: fontColor,
          }}
        >
          {text}
        </Text>
      </View>
    </Pressable>
  );
}

const timings = [
  {
    time: "9:00",
    isAvaiable: false,
  },
  {
    time: "12:00",
    isAvaiable: true,
  },
  {
    time: "13:00",
    isAvaiable: true,
  },
  {
    time: "14:00",
    isAvaiable: true,
  },
  {
    time: "16:00",
    isAvaiable: true,
  },
  {
    time: "18:00",
    isAvaiable: false,
  },
];

function CalenderTile({
  isSelected,
  day,
  month,
  onPress,
}: {
  isSelected: boolean;
  day: number;
  month: string;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress}>
      <View
        style={{
          gap: 2,
          alignItems: "center",
          paddingHorizontal: 20,
          paddingVertical: 17,
          backgroundColor: isSelected
            ? Colors.light.accentPrimary
            : Colors.light.white,
          borderRadius: 8,
        }}
      >
        <Text
          style={{
            fontFamily: "Inter",
            fontSize: 18,
            fontWeight: "600",
            color: isSelected ? Colors.light.grayScale4 : Colors.dark.black,
          }}
        >
          {day}
        </Text>
        <Text
          style={{
            fontFamily: "Roboto",
            fontSize: 12,
            fontWeight: "600",
            color: isSelected
              ? Colors.light.grayScale4
              : Colors.dark.grayScale5,
          }}
        >
          {month}
        </Text>
      </View>
    </Pressable>
  );
}

function TitleSubTitle({
  title,
  subTitle,
  isStarRequired: starRequired = false,
}: {
  title: string;
  subTitle: string;
  isStarRequired?: boolean;
}) {
  return (
    <View style={{ minWidth: 0 }}>
      <Text
        style={{
          fontFamily: "Inter",
          fontWeight: "500",
          fontSize: 14,
          textAlign: "center",
        }}
      >
        {title}
      </Text>
      <View
        style={{
          backgroundColor: Colors.light.white,
          width: "100%",
          height: 58,
          borderRadius: 8,
          paddingVertical: 12,
          justifyContent: "center",
          marginTop: 12,
          alignItems: "center",
          flexDirection: "row",
        }}
      >
        <Text
          style={{
            fontFamily: "Inter",
            fontSize: 18,
            fontWeight: "600",
            alignSelf: "center",
          }}
        >
          {subTitle}
        </Text>
        {starRequired && (
          <Icon
            name="star"
            style={{ marginLeft: 3 }}
            color={Colors.light.accentPrimary2}
          />
        )}
      </View>
    </View>
  );
}

export function LocationDetailRow() {
  return (
    <View style={{ flexDirection: "row", marginHorizontal: 28 }}>
      <View style={{ flex: 1, flexDirection: "row", minWidth: 0 }}>
        <EvilIcons name="location" size={24} />
        <Text
          style={{
            fontFamily: "Inter",
            fontWeight: "500",
            fontSize: 14,
            color: Colors.light.grayScale2,
            marginLeft: 6,
          }}
        >
          3891 Ranchview Dr. Richardson, San Francisco 62639
        </Text>
      </View>
      <View style={{ width: 30 }} />
      <View style={{ flex: 1, flexDirection: "row", minWidth: 0 }}>
        <FontAwesome name="hospital-o" size={24} />
        <Text
          style={{
            fontFamily: "Inter",
            fontWeight: "500",
            color: Colors.light.grayScale2,
            fontSize: 14,
            marginLeft: 6,
          }}
        >
          Jane Cooper Medical College
        </Text>
      </View>
    </View>
  );
}
