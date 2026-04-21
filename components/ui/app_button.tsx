import { Colors } from "@/constants/theme";
import { Pressable, Text } from "react-native";
export default function AppButton({ onPress, title }: { onPress: () => void, title: string }) {
    return (
        <Pressable
            onPress={onPress}
            style={{
                alignItems: 'center',

            }}
        >
            <Text

                style={{

                    backgroundColor: Colors.light.accentPrimary,
                    fontSize: 16,
                    color: Colors.light.white,
                    paddingHorizontal: 59,
                    paddingVertical: 15,
                    borderRadius: 18,
                    marginTop: 20,

                    alignSelf: 'center',
                }}
            >
                {title}
            </Text>
        </Pressable>);
}