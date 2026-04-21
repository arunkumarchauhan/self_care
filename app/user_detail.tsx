import { globalTextStyles } from "@/components/themed-text";
import AppButton from "@/components/ui/app_button";
import { DefaultTheme } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Dropdown } from 'react-native-element-dropdown';
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView } from "react-native-safe-area-context";
import GenderCard from "../components/ui/gender_card";
import { Colors } from "../constants/theme";

export default function UserDetail() {
    const [day, setDay] = React.useState('23');
    const [month, setMonth] = React.useState('11');
    const [year, setYear] = React.useState('2000');
    const [gender, setGender] = React.useState(Gender.Male);
    const router=useRouter();
    return (
        <SafeAreaView style={{

            backgroundColor: DefaultTheme.colors.background,
            flex: 1,
        }}>
            <KeyboardAwareScrollView enableOnAndroid={true}
                keyboardShouldPersistTaps='handled' extraScrollHeight={50}>
                <View

                    style={{
                        alignItems: 'center',
                    }} >
                    <Image source={require('../assets/images/logo_medicine.png')}
                        style={{
                            height: 32,
                            width: 32,
                            marginTop: 10,
                            marginBottom: 60
                        }}

                    />
                    <Text style={globalTextStyles.pageTitle}>
                        A little about yourself
                    </Text>

                    <Text
                        style={userDetailStyles.subTitle}
                    >
                        Ed laoreet eros laoreet.
                    </Text>
                </View>

                <View style={{
                    marginHorizontal: 26,
                    marginBottom: 15,
                }}>
                    <Text style={userDetailStyles.sectionTitle}>
                        Your Gender
                    </Text>
                </View>

                <View
                    style={{
                        flexDirection: 'row',
                        marginHorizontal: 26,
                        gap: 16
                    }}
                >
                    <Pressable onPress={() => {
                        setGender(Gender.Male)
                    }}>
                        <GenderCard iconName={"male"} gender={"Male"} isSelected={gender == Gender.Male}></GenderCard>
                    </Pressable>
                    <Pressable
                        onPress={() => {
                            setGender(Gender.Female)
                        }}
                    >
                        <GenderCard iconName={"female"} gender={"Female"} isSelected={gender == Gender.Female}></GenderCard>

                    </Pressable>
                </View>
                <View
                    style={{
                        marginHorizontal: 26,
                        marginTop: 42,
                    }}>
                    <Text style={userDetailStyles.sectionTitle}>
                        Your birthday
                    </Text>

                    <View
                        style={{
                            flexDirection: 'row',
                            gap: 16,
                            marginTop: 15,
                            height: 79,

                        }} >

                        <BirthdayTitleValue title={"Day:"} value={day} setText={setDay} maxLength={2} />
                        <BirthdayTitleValue title={"Month:"} value={month} setText={setMonth} maxLength={2} />
                        <BirthdayTitleValue title={"Year:"} value={year} setText={setYear} maxLength={4} />

                    </View>
                </View>

                <View style={{
                    marginHorizontal: 26,
                    marginBottom: 15,
                    marginTop: 38,
                }}>
                    <Text style={userDetailStyles.sectionTitle}>
                        Your location
                    </Text>
                    <DropdownComponent/>
                    <AppButton onPress={function (): void {
             router.push('/sign_in')
            } } title={"Continue"}/>
                </View>
            </KeyboardAwareScrollView>

        </SafeAreaView>
    );
}

function BirthdayTitleValue({ title, value, maxLength, setText
}: { title: string, value: string, maxLength: number, setText: React.Dispatch<React.SetStateAction<string>> }) {
    return (
        <View
            style={{
                flex: 1,
            }}
        >

            <Text style={{
                ...DefaultTheme.fonts.medium,
                fontSize: 16,
                color: Colors.light.grayScale2,
                marginBottom: 8,
            }}>
                {title}
            </Text>
            <TextInput style={userDetailStyles.input} value={value} keyboardType="numeric" maxLength={maxLength}
                onChangeText={setText}
            />

         

        </View>
        
    );
}

const userDetailStyles = StyleSheet.create({

    subTitle: {
        ...DefaultTheme.fonts.medium,
        fontSize: 16,
        letterSpacing: 0,
        color: Colors.light.grayScale2,
        marginBottom: 64,

    },
    sectionTitle: {
        ...DefaultTheme.fonts.bold,
        fontSize: 18,
        color: Colors.light.black,
        marginBottom: 15,
    },
    input: {
        height: 40,
        borderWidth: 1,
        padding: 10,
        borderRadius: 8,
        flex: 1,
        borderColor: Colors.light.grayScale1,
        ...{
            ...DefaultTheme.fonts.medium,
            fontSize: 16,
            color: Colors.light.grayScale1,
        }
    },
    label: {
        position: 'absolute',
        backgroundColor: 'white',
        left: 22,
        top: 8,
        zIndex: 999,
        paddingHorizontal: 8,
        fontSize: 14,
    },
    dropdown: {
        height: 44,
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 12,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,

        elevation: 2,
    },
  
 
  
   

  
});

const Gender = {
    Male: 'male',
    Female: 'female'
}
const locationsData = [
    { label: 'Poland, Warsaw', value: 'Poland, Warsaw' },
    { label: 'West Pomerania', value: 'West Pomerania' },
    { label: 'Warmia-Masuria', value: 'Warmia-Masuria' },
    { label: 'Świętokrzyskie', value: 'Świętokrzyskie' },
    { label: 'Podkarpackie', value: 'Podkarpackie' },
    { label: 'Silesia', value: 'Silesia' },
    { label: 'Pomerania', value: 'Pomerania' },
    { label: 'Podlaskie', value: 'Podlaskie' },
];
const DropdownComponent = () => {
    const [value, setValue] = React.useState(locationsData[0].value);

    return <Dropdown
    style={userDetailStyles.dropdown}
    placeholder={locationsData[0].label}
    dropdownPosition='top'
    data={locationsData} onChange={function (item: any): void {
        setValue(item.value);
    }} labelField="label" valueField="value"
    value={value}

    />


};
