import AppButton from "@/components/ui/app_button";
import AppTextInput from "@/components/ui/app_text_input";
import { Colors } from "@/constants/theme";
import { DefaultTheme } from "@react-navigation/native";
import Checkbox from 'expo-checkbox';
import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView } from "react-native-safe-area-context";
import { globalTextStyles } from "../components/themed-text";

export default function SignUp() {
    const [isPassowrdVisible, setIsPasswordVisible] = React.useState(false);
    const [isChecked, setChecked] = React.useState(false);
     const router = useRouter();
    return <SafeAreaView style={{

        backgroundColor: DefaultTheme.colors.background,
        flex: 1,
    }}>

        <KeyboardAwareScrollView enableOnAndroid={true}
            keyboardShouldPersistTaps='handled' extraScrollHeight={50}

            contentContainerStyle={{
                flex: 1,
                alignItems: 'center',
                marginHorizontal: 26,
            }}
        >


            <Image source={require('../assets/images/logo_medicine.png')}
                style={{
                    height: 32,
                    width: 32,
                    marginTop: 16,
                    marginBottom: 60
                }}

            />
            <Text style={globalTextStyles.pageTitle}>
                Sign Up
            </Text>
            <View style={{
                marginTop: 35,
                width: '100%'
            }}>
                 <AppTextInput label="Full Name" hintText="Jan Kowalski" />
                 <View style={{ height: 16 }}/>
                <AppTextInput label="Email" hintText="patient@self.com" />
                <View style={{ height: 16 }}

                />
                <AppTextInput label="Password" hintText="Min 8 characters" isPassowrdVisible={isPassowrdVisible} setIsPasswordVisible={setIsPasswordVisible} />
            </View>
            <View style={{ height: 16 }}

            />
            <View style={{
                flexDirection: 'row',
                marginTop: 8,
                width: '100%',
                justifyContent: 'flex-start',
            }}>
                <Checkbox
                    value={isChecked}
                    onValueChange={setChecked}
                    color={Colors.light.accentPrimary}
                    style={{
                        marginRight: 8,
                        borderRadius: 4,
                        height: 22,
                        width: 22,
                    }}
                />
                <Text style={globalTextStyles.beforeLink}>
                    I agree with Terms and <Text style={globalTextStyles.link}>Privacy Policy</Text></Text>
            </View>
            <View style={{ marginTop: 'auto' }}>
                <AppButton onPress={function (): void {
                }} title={"Sign Up"} />
                <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginVertical: 14,
                }}>
                    <Text style={globalTextStyles.beforeLink}>
                        Already have account?{" "}
                    </Text>
                    <Pressable onPress={() => router.replace('/sign_in')}>
                        <Text style={globalTextStyles.link}>Sign In</Text>
                    </Pressable>
                </View>
                
            </View>
        </KeyboardAwareScrollView>
    </SafeAreaView>
}


