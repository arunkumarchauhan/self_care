import AppButton from "@/components/ui/app_button";
import AppTextInput from "@/components/ui/app_text_input";
import { Colors } from "@/constants/theme";
import { DefaultTheme } from "@react-navigation/native";
import { useRouter } from 'expo-router';
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Image, Pressable, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView } from "react-native-safe-area-context";
import { globalTextStyles } from "../components/themed-text";

type SignInFormData = {
    email: string;
    password: string;
};

export default function SignIn() {
    const [isPassowrdVisible, setIsPasswordVisible] = React.useState(false);
    const router = useRouter();
    const { control, handleSubmit, formState: { errors } } = useForm<SignInFormData>();
    const onSubmit = (data: SignInFormData) => {
        console.log(data);
        router.push('/otp_screen');
    };
      
    return <GestureHandlerRootView>
        <SafeAreaView style={{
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
                    Sign In
                </Text>
                <View style={{ marginTop: 35, width: '100%' }}>
                    <Controller
                        control={control}
                        name="email"
                        rules={{
                            required: 'Email is required',
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: 'Enter a valid email address',
                            },
                        }}
                        render={({ field: { value, onChange } }) => (
                            <View>
                                <AppTextInput
                                    label="Email"
                                    hintText="patient@self.com"
                                    value={value}
                                    onChangeText={onChange} inputBoxStyle={undefined}                                />
                                {errors.email && (
                                    <Text style={globalTextStyles.textInputErrorStyle}>{errors.email.message}</Text>
                                )}
                            </View>
                        )}
                    />
                    <View style={{ height: 16 }} />
                    <Controller
                        control={control}
                        name="password"
                        rules={{
                            required: 'Password is required',
                            minLength: {
                                value: 8,
                                message: 'Password must be at least 8 characters',
                            },
                            pattern: {
                                value: /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).+$/,
                                message: 'Password must contain at least 1 letter, 1 digit, and 1 special character',
                            },
                        }}
                        render={({ field: { value, onChange } }) => (
                            <View>
                                <AppTextInput
                                    label="Password"
                                    hintText="Min 8 characters"
                                    isPassowrdVisible={isPassowrdVisible}
                                    setIsPasswordVisible={setIsPasswordVisible}
                                    value={value}
                                    onChangeText={onChange} inputBoxStyle={undefined}                                />
                                {errors.password && (
                                    <Text style={globalTextStyles.textInputErrorStyle}>{errors.password.message}</Text>
                                )}
                            </View>
                        )}
                    />
                </View>

                <View style={{
                    flexDirection: 'row',
                    width: '100%',
                    justifyContent: 'flex-end',
                    marginTop: 16,
                }}>
                    <Text style={{
                        color: Colors.light.accentPrimary,
                        fontSize: 14,
                        fontWeight: '500',
                        fontFamily: 'Inter',
                    }}>
                        Forgot your password?
                    </Text>
                </View>

                <View style={{ marginTop: 'auto' }}>
                    <AppButton onPress={handleSubmit(onSubmit)} title={"Sign In"} />
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginVertical: 14,
                    }}>
                        <Text style={globalTextStyles.beforeLink}>
                            Don't have an account?  </Text>
                        <Pressable onPress={() => router.replace('/sign_up')}>
                            <Text style={globalTextStyles.link}>Sign Up </Text>
                        </Pressable>
                    </View>
                </View>
            </KeyboardAwareScrollView>
        </SafeAreaView>
    </GestureHandlerRootView>
}