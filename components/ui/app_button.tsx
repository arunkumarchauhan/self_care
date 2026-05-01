import { Colors } from "@/constants/theme";
import { Pressable, Text, View } from "react-native";
export default function AppButton({ onPress, title, disabled }: { onPress: () => void, title: string, disabled?: boolean }) {
    return (
       <View style={{alignItems:'center'}}>
         <Pressable
            onPress={onPress}
            disabled={disabled}
            style={{
              
                opacity: disabled ? 0.6 : 1,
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
        </Pressable>
       </View>);
}