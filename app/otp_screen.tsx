import AppButton from "@/components/ui/app_button";
import { Colors } from "@/constants/theme";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { OtpInput } from "react-native-otp-entry";
import { SafeAreaView } from "react-native-safe-area-context";
import { globalTextStyles } from "../components/themed-text";
const INITIAL_SECONDS = 130;

export default function OTPScreen() {
    const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
    const [otp, setOtp] = useState('');
    const isExpired = secondsLeft === 0;
    const router = useRouter();

    useEffect(() => {
        if (isExpired) return;
        const timer = setInterval(() => {
            setSecondsLeft(s => s - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [isExpired]);

    const formatTime = (totalSeconds: number) => {
        const m = Math.floor(totalSeconds / 60);
        const s = totalSeconds % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    const handleResend = () => {
        setSecondsLeft(INITIAL_SECONDS);
    };

    return <SafeAreaView style={{
        backgroundColor: 'white',
        flex: 1,
    }}>
        <KeyboardAwareScrollView enableOnAndroid={true}
            keyboardShouldPersistTaps='handled' extraScrollHeight={50}
            contentContainerStyle={{
                flexGrow: 1,
                alignItems: 'center',
                marginHorizontal: 26,
            }}>
            <Image source={require('../assets/images/logo_medicine.png')}
                style={{
                    height: 32,
                    width: 32,
                    marginTop: 16,
                    marginBottom: 60
                }}
            />
            <Text style={globalTextStyles.pageTitle}>
                Your Code
            </Text>
            <Text
                style={{
                    marginTop: 13, ...globalTextStyles.pageSubTitle, marginBottom: 64,
                }}>
                Code send to yor Email
            </Text>
            <OtpInput numberOfDigits={4}
                type="numeric"
                focusColor={Colors.light.accentPrimary}
                onTextChange={(text) => setOtp(text)}

                theme={{
                    containerStyle: otpStyles.container,
                    pinCodeContainerStyle: otpStyles.pinInputContainerStyle,
                    focusedPinCodeContainerStyle: otpStyles.pinInputContainerStyle,
                    filledPinCodeContainerStyle: otpStyles.pinInputContainerStyle,
                }}

            />

            <View style={{ height: 16 }} />
            <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'flex-start' }}>
                <Text style={{
                    fontSize: 14,
                    fontFamily: 'Inter',
                    fontWeight: '500',
                    color: Colors.dark.black,
                }}>
                    {!isExpired && `(${formatTime(secondsLeft)})`}
                    <Text style={globalTextStyles.beforeLink}>
                        {' '} Resend Code? {' '}
                    </Text>
                    <Text
                        style={isExpired ? globalTextStyles.link : globalTextStyles.beforeLink}
                        onPress={isExpired ? handleResend : undefined}
                    >
                        Click here
                    </Text>
                </Text>
            </View>

            <View style={{ marginTop: "auto" }}>
                <AppButton onPress={function (): void {
                       router.dismissAll(); 
                    router.replace('/(tabs)');
                }} title={"Verify"} disabled={otp.length < 4} />
            </View>
        </KeyboardAwareScrollView>
    </SafeAreaView>
}

const otpStyles = StyleSheet.create({
    container: {
        width: '100%',
        gap: 16,
    },
    pinInputContainerStyle: {
        flex: 1,
        aspectRatio: 1,
        backgroundColor: Colors.light.grayScale3,
        borderColor: Colors.light.grayScale3,
        borderRadius: 10,
        overflow: 'hidden',
    },
});

