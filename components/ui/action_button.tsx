import { Colors } from "@/constants/theme";
import { MaterialIcons } from "@expo/vector-icons";
import { ColorValue, Pressable, Text, View } from "react-native";
export default function ActionButton({
  text,
  backgroundColor,
  arrowColorDull,
  onPress,
}: {
  text: string;
  backgroundColor: ColorValue;
  arrowColorDull: ColorValue;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress}>
      <View
        style={{
          borderRadius: 10,
          backgroundColor: backgroundColor,
          padding: 18,
          marginHorizontal: 28,
          marginTop: 14,
          marginBottom: 22,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            height: 8,
            width: 8,
            borderRadius: 4,
            backgroundColor: Colors.light.white,
            marginRight: 5,
          }}
        />
        <Text
          style={{
            color: Colors.light.white,
            fontWeight: "600",
            fontFamily: "Roboto",
          }}
        >
          {text}
        </Text>
        <MaterialIcons
          name="arrow-forward-ios"
          color={arrowColorDull}
          size={12}
          style={{ marginLeft: "auto" }}
        />
        <MaterialIcons
          name="arrow-forward-ios"
          color={Colors.light.white}
          size={12}
        />
      </View>
    </Pressable>
  );
}
