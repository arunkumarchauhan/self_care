import { Colors } from "@/constants/theme";
import { Lucide } from '@react-native-vector-icons/lucide';
import { Text, TextInput, View } from "react-native";
import { globalTextStyles } from "../themed-text";
export default function AppTextInput({label,hintText,isPassowrdVisible,setIsPasswordVisible,value,onChangeText}:{label:string,hintText:string,isPassowrdVisible?:boolean,setIsPasswordVisible?:React.Dispatch<React.SetStateAction<boolean>>,value?:string,onChangeText?:(text:string)=>void}) {

    return <View  >
        <Text style={{
            color: Colors.light.grayScale2,
            fontSize: 16,
            fontWeight: '500',
            fontFamily: 'Inter-Medium',
            marginBottom: 6,
        }}>
        {label}
        </Text>

        <View style={globalTextStyles.inputBoxStyle}>
        <TextInput
            placeholder={hintText}
            placeholderTextColor={Colors.light.grayScale2}
            style={globalTextStyles.textInput}
            secureTextEntry={setIsPasswordVisible != null && !isPassowrdVisible}
            value={value}
            onChangeText={onChangeText}
            />
           {
              setIsPasswordVisible&&(  <Lucide name={isPassowrdVisible ? "eye-closed" : "eye"} color={Colors.light.grayScale2} size={20} onPress={() => setIsPasswordVisible!(!isPassowrdVisible)} />)

            }
        </View>
    </View>
}