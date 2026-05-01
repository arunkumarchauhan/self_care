import { Colors } from "@/constants/theme";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { Image, Text, View } from "react-native";
import Feather from "react-native-vector-icons/Feather";

export default function DrIntroCard({ showMoney }: { showMoney: boolean }) {
  return (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: Colors.light.white,
        paddingHorizontal: 26,
        paddingBottom: 45,
        paddingTop: 16,
        borderBottomRightRadius: 30,
        borderBottomLeftRadius: 30,
        overflow: "hidden",
      }}
    >
      <View style={{ position: "relative" }}>
        <Image
          source={require("../../assets/images/dr_eleanor_pena.png")}
          style={{
            width: 120,
            height: 120,
            borderRadius: 10,
            position: "relative",
          }}
          resizeMode="cover"
        />
        <View
          style={{
            position: "absolute",
            backgroundColor: Colors.light.white,
            bottom: 10,
            left: 0,
            paddingHorizontal:10,
            paddingVertical:5,
            flexDirection:'row',
            alignItems:'center',
            gap:3,
          }}
        >
          <Text style={{fontWeight:'600', fontSize:14,fontFamily:'Inter'}}>4.8</Text>
          <FontAwesome name='star'/>
        </View>
      </View>

      <View
        style={{ marginLeft: 18, flex: 1, justifyContent: "space-between" }}
      >
        <View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontFamily: "Roboto",
                fontSize: 18,
                fontWeight: "600",
                flexShrink: 1,
              }}
              numberOfLines={1}
            >
              Dr. Elenor Pena
            </Text>

            {showMoney && (
              <Feather
                name="more-horizontal"
                size={26}
                color={Colors.dark.grayScale2}
              />
            )}
          </View>

          <Text
            style={{ fontFamily: "Inter", fontWeight: "500", fontSize: 14 }}
          >
            Paediatric
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            gap: 14,
            alignItems: "center",
            marginTop: 24,
          }}
        >
          <Ionicons
            name="chatbubble-ellipses-outline"
            size={25}
            color={Colors.light.white}
            style={{
              backgroundColor: Colors.light.accentPrimary,
              borderRadius: 12,
              padding: 8,
              height: 42,
            }}
          />
          <Feather
            name="phone"
            size={25}
            color={Colors.light.white}
            style={{
              backgroundColor: Colors.light.accentPrimary3,
              borderRadius: 12,
              padding: 8,
              height: 42,
            }}
          />
          {showMoney && (
            <Text
              style={{
                fontFamily: "Inter",
                fontWeight: "600",
                fontSize: 28,
                marginLeft: "auto",
              }}
            >
              $80
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}
