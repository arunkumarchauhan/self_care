import { DefaultTheme } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import AppButton from "../components/ui/app_button";

export default function Onboarding() {
    const router = useRouter();
    return (
        <View style={
            {
                backgroundColor: DefaultTheme.colors.background,
                flex: 1,
                alignContent: 'center',

            }
        }>
            <Image
                source={require('../assets/images/onboardong_image.png')}
                style={{

                    height: '69%',
                    width: '100%',
                }}
            />
            <Text style={styles.subText}>Manage your health and happy future</Text>

            <AppButton onPress={function (): void {
                router.push('/user_detail')
            }} title={"Get started"} />

        </View>
    );
}



const styles = StyleSheet.create({


    subText: {
        ...DefaultTheme.fonts.bold,
        fontSize: 28,
        marginHorizontal: 26,
        marginTop: 35,
        textAlign: 'center',
    }
});