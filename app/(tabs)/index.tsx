import { globalTextStyles } from "@/components/themed-text";
import AppTextInput from "@/components/ui/app_text_input";
import { Colors } from "@/constants/theme";
import {
  EvilIcons,
  Feather,
  FontAwesome,
  FontAwesome5,
  Fontisto,
  Ionicons,
} from "@expo/vector-icons";
import { DefaultTheme } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ColorValue,
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const router = useRouter();
  const [isSeeAllEnabled, setSeeAll] = useState(false);
  const doctor=doctorList.at(-1);
  return (
    <ScrollView>
      <SafeAreaView
        style={{
          flex: 1,
          alignItems: "flex-start",
          backgroundColor: DefaultTheme.colors.background,
        }}
      >
        <View style={{ height: 26 }} />
        <View style={{ marginHorizontal: 26, alignSelf: "stretch" }}>
          <Text
            style={{
              ...DefaultTheme.fonts.bold,
              fontSize: 28,
            }}
          >
            Welcome Back, Mark!
          </Text>
          <View style={styles.locationRow}>
            <Text style={globalTextStyles.pageSubTitle}>
              <EvilIcons
                name="location"
                color={Colors.light.grayScale2}
                size={16}
              />{" "}
              Warsaw, Poland
            </Text>
          </View>
          <View style={{ marginTop: 26 }}>
            <AppTextInput
              hintText={'Example "heart"'}
              inputBoxStyle={globalTextStyles.inputBoxStyle2}
              prefixComponent={
                <EvilIcons
                  name="search"
                  size={20}
                  color={Colors.light.grayScale2}
                />
              }
            />

            <ScrollView
              horizontal={true}
              contentContainerStyle={{ columnGap: 8 }}
            >
              {["heart", "teeth", "Surgeon", "eyes", "mouth"].map((e) => (
                <Chip key={e} text={e} />
              ))}
            </ScrollView>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginTop: 8,
            }}
          >
            {!isSeeAllEnabled && (
              <Text style={globalTextStyles.subtitle}> Recent</Text>
            )}
            {!isSeeAllEnabled && (
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: "Roboto",
                  fontWeight: "600",
                }}
              >
                {" "}
                See all
              </Text>
            )}
          </View>
          <Pressable
            onPress={() => {
              router.push({
                pathname: "/visit_screen",
                params: {
                  ...doctorList.at(-1),
                  showCancelAppointment: "true",
                },
              });
            }}
          >
          
          { 
     
          <DoctorCard name={doctor!.name} image={doctor!.image} reviewCount={doctor!.reviewCount} rating={doctor!.rating} />}
          </Pressable>
          <BloodTestCard />

          <CategorySection />
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginTop: 8,
            }}
          >
            <Text style={globalTextStyles.subtitle}>
              {isSeeAllEnabled ? "All" : "Popular Doctors"}
            </Text>
            {!isSeeAllEnabled && (
              <Pressable
                onPress={() => {
                  setSeeAll(true);
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: "Roboto",
                    fontWeight: "600",
                  }}
                >
                  {" "}
                  See all
                </Text>
              </Pressable>
            )}
          </View>

          {(isSeeAllEnabled ? doctorList : doctorList.slice(0, 1)).map((e) => (
            <Pressable
            key={e.name+e.rating}
              onPress={() => {
             
                router.push({ pathname: "/visit_screen", params: e });
              }}
            >
              <DoctorListCard
       
                image={e.image}
                name={e.name}
                speciality={e.speciality}
                reviewCount={e.reviewCount}
                rating={e.rating}
              />
            </Pressable>
          ))}
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}
export const doctorList = [
  {
    name: "Dr. Floyd Miles",
    image: require("../../assets/images/dr_1.png"),
    speciality: "Pediatrics",
    reviewCount: 123,
    rating: 4.9,
    fees: 80,
  },
  {
    name: "Dr. Marvin McKinney",
    image: require("../../assets/images/dr_2.png"),
    speciality: "Nephrologyst",
    reviewCount: 347,
    rating: 4.6,
    fees: 85,
  },
  {
    name: "Dr. Guy Hawkins",
    image: require("../../assets/images/dr_3.png"),
    speciality: "Dentist",
    reviewCount: 85,
    rating: 4.9,
    fees: 86,
  },
  {
    name: "Dr. Savannah Nguyen",
    image: require("../../assets/images/dr_4.png"),
    speciality: "Urologyst",
    reviewCount: 168,
    rating: 4.8,
    fees: 88,
  },
  {
    name: "Dr. Eleanor Pena",
    image: require("../../assets/images/dr_eleanor_pena.png"),
    speciality: "Pediatrics",
    reviewCount: 228,
    rating: 4.8,
    fees: 88,
  },
];

function DoctorListCard({
  image,
  name,
  speciality,
  reviewCount,
  rating,
}: {
  image: ImageSourcePropType;
  name: string;
  speciality: string;
  reviewCount: number;
  rating: number;
}) {
  return (
    <View
      style={{
        padding: 16,
        borderRadius: 14,
        overflow: "hidden",
        backgroundColor: Colors.light.grayScale4,
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 8,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "flex-start", flex: 1 }}>
        <Image
          source={image}
          style={{ height: 36, width: 36 }}
          resizeMode="contain"
        />
        <View style={{ marginHorizontal: 8, flexShrink: 1 }}>
          <Text
            style={{
              fontFamily: "Roboto",
              fontSize: 16,
              fontWeight: "600",
              color: Colors.dark.grayScale1,
            }}
          >
            {name}
          </Text>
          <Text
            style={{
              fontSize: 14,
              fontFamily: "Inter",
              fontWeight: "500",
              color: Colors.light.grayScale2,
            }}
          >
            {speciality}
          </Text>
        </View>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Text
          style={{
            fontFamily: "Inter",
            fontWeight: "500",
            fontSize: 12,
            color: Colors.light.grayScale2,
            marginLeft: 4,
          }}
        >
          ({reviewCount} reviews)
        </Text>
        <FontAwesome
          style={{ paddingHorizontal: 4 }}
          color={Colors.light.accentPrimary2}
          name="star"
        />
        <Text
          style={{
            color: Colors.light.grayScale1,
            fontSize: 14,
            fontWeight: "600",
          }}
        >
          {rating}{" "}
        </Text>
      </View>
    </View>
  );
}
function CategorySection() {
  return (
    <View>
      <Text style={{ ...globalTextStyles.subtitle, marginTop: 31 }}>
        Categories
      </Text>
      <ScrollView
        style={{ direction: "ltr", marginTop: 12 }}
        horizontal={true}
        contentContainerStyle={{ gap: 8 }}
      >
        <CategoryCard
          iconBackGroundColor={Colors.dark.accentSecondary4}
          icon={
            <FontAwesome
              name="heartbeat"
              color={Colors.dark.accentPrimary4}
              size={22}
            />
          }
          labelText={"Cardiologist"}
        />
        <CategoryCard
          iconBackGroundColor={Colors.dark.color6295E233}
          icon={
            <Ionicons
              name="eye-sharp"
              color={Colors.dark.accentPrimary3}
              size={27}
            />
          }
          labelText={"Ophthalmologyst"}
        />

        <CategoryCard
          iconBackGroundColor={Colors.dark.accentSecondary1}
          icon={
            <FontAwesome5
              name="teeth"
              color={Colors.dark.colorF6C25D}
              size={20}
            />
          }
          labelText={"Dentist"}
        />
      </ScrollView>
    </View>
  );
}
function CategoryCard({
  iconBackGroundColor,
  icon,
  labelText,
}: {
  iconBackGroundColor: ColorValue | undefined;
  icon: React.ReactNode;
  labelText: string;
}) {
  return (
    <View
      style={{
        borderRadius: 14,
        overflow: "hidden",
        paddingHorizontal: 20,
        paddingVertical: 15,
        alignItems: "center",
        backgroundColor: Colors.light.grayScale4,
        gap: 8,
      }}
    >
      <View
        style={{
          borderRadius: 6,
          overflow: "hidden",
          height: 43,
          width: 43,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: iconBackGroundColor,
        }}
      >
        {icon}
      </View>
      <Text style={{ fontFamily: "Roboto", fontWeight: "600", fontSize: 12 }}>
        {labelText}
      </Text>
    </View>
  );
}
function BloodTestCard() {
  return (
    <View
      style={{
        ...styles.recentCardStyle,
        backgroundColor: Colors.dark.accentPrimary4,
        overflow: "hidden",
      }}
    >
      <View>
        <View style={{ flexDirection: "row", marginBottom: 2 }}>
          <Text numberOfLines={2} style={styles.recentCardTitle1}>
            Blood test
          </Text>
        </View>
        <Text style={styles.recentCardSubTitle1}>
          Duis hendrerit ex nibh, non
        </Text>
        <View style={{ flexDirection: "row", marginTop: 14 }}>
          <Feather size={16} color={Colors.light.grayScale4} name="calendar" />
          <Text style={styles.iconTitle}>23 Mar</Text>
        </View>
      </View>
      <Image
        source={require("../../assets/images/group_blood_test.png")}
        style={{
          width: 420,
          objectFit: "contain",
          position: "absolute",
          maxHeight: 150,
          right: -10,
          bottom: -10,
          top: -30,
        }}
      />
    </View>
  );
}

function DoctorCard({name,image,reviewCount,rating}:{name:string,image:ImageSourcePropType,reviewCount:number,rating:number}) {
  return (
    <View
      style={{
        ...styles.recentCardStyle,
        backgroundColor: Colors.dark.accentPrimary3,
      }}
    >
      <View style={{ flexDirection: "row" }}>
        <Image
          source={image}
          style={{ height: 50, width: 50 }}
        />
        <View style={{ marginHorizontal: 8, flex: 1 }}>
          <View style={{ flexDirection: "row", alignItems: "baseline" }}>
            <Text numberOfLines={2} style={styles.recentCardTitle1}>
              {name}
            </Text>
            <View
              style={{
                flexDirection: "row",
                marginRight: 2,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter",
                  fontWeight: "500",
                  fontSize: 12,
                  color: Colors.light.accentSecondary3,
                  marginLeft: 4,
                }}
              >
                ({reviewCount} reviews)
              </Text>
              <FontAwesome
                style={{ paddingHorizontal: 4 }}
                color={Colors.light.accentPrimary2}
                name="star"
              />
              <Text
                style={{
                  color: Colors.light.grayScale4,
                  fontSize: 14,
                  fontWeight: "600",
                }}
              >
               {rating}
              </Text>
            </View>
          </View>

          <Text style={styles.recentCardSubTitle1}>Pediatrics</Text>
        </View>
      </View>
      <View
        style={{ flexDirection: "row", alignItems: "center", marginTop: 14 }}
      >
        <Feather size={16} color={Colors.light.grayScale4} name="calendar" />
        <Text style={styles.iconTitle}>23 Mar</Text>
        <Fontisto name="clock" size={16} color={Colors.light.grayScale4} />
        <Text style={styles.iconTitle}>16:00</Text>
        <Text
          style={{
            fontFamily: "Inter",
            fontWeight: "500",
            fontSize: 14,
            color: Colors.dark.grayScale4,
            marginLeft: "auto",
            marginRight: 22,
            marginHorizontal: 4,
          }}
        >
          $80
        </Text>
      </View>
    </View>
  );
}
function Chip({ text }: { text: string }) {
  return (
    <View
      style={{
        paddingHorizontal: 18,
        paddingVertical: 6,
        backgroundColor: Colors.light.grayScale4,
        borderRadius: 8,
        marginTop: 9,
      }}
    >
      <Text
        style={{
          fontSize: 12,
          fontWeight: "500",
          fontFamily: "Inter",
          color: Colors.light.grayScale2,
        }}
      >
        #{text}
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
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
    position: "absolute",
  },
  locationRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
  },
  iconTitle: {
    fontFamily: "Inter",
    fontWeight: "500",
    fontSize: 14,
    color: Colors.dark.grayScale4,
    marginLeft: 5,
    marginRight: 22,
    marginHorizontal: 4,
  },
  recentCardStyle: {
    backgroundColor: Colors.dark.accentPrimary3,
    borderRadius: 14,
    paddingHorizontal: 13,
    paddingVertical: 13,
    marginTop: 12,
    marginBottom: 6,
  },
  recentCardTitle1: {
    fontSize: 18,
    fontFamily: "Roboto",
    fontWeight: "600",
    color: Colors.light.grayScale4,
    flex: 1,
    flexShrink: 1,
  },
  recentCardSubTitle1: {
    fontSize: 12,
    fontFamily: "Inter",
    fontWeight: "500",
    color: Colors.light.accentSecondary3,
  },
});
