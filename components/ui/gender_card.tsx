import { Colors } from "@/constants/theme";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { DefaultTheme } from "@react-navigation/native";
import { Text, View } from "react-native";

 
type GenderCardProps = {
    iconName: React.ComponentProps<typeof FontAwesome>['name'];
    gender: string;
    isSelected: boolean;
};

const GenderCard = ({ iconName, gender, isSelected}: GenderCardProps) => {
const iconBackgroundColor = isSelected ? Colors.light.accentPrimary : Colors.light.grayScale4;
const iconColor = isSelected ? Colors.light.white : Colors.light.black;  
const textColor = isSelected ? Colors.light.accentPrimary : Colors.light.black;  
return <View
        style={{
            borderRadius: 16,
            borderColor:Colors.dark.black,
         
            elevation: 10,
            paddingHorizontal: 12,
            paddingVertical: 18,
            flexDirection: 'row',
            alignItems: 'center',
            shadowColor: Colors.light.dada,
            backgroundColor: Colors.light.white,
           shadowOffset: {
            width: 0,
            height: 4,
           },
            gap: 16,
        }}
    >
        <View
            style={{
                borderRadius: 13,
                height: 63,
                width: 63,
                backgroundColor: iconBackgroundColor,
                flexDirection: 'row',
                justifyContent: 'center',
                alignContent: 'center',
            }}

        >
            <FontAwesome
                name={iconName}
                size={40}
                style={{
                    alignSelf: 'center',
                    marginTop: 10,
                    
                }}
                color={iconColor}
            />

        </View >


   <Text style={{
    ...DefaultTheme.fonts.bold,
    color:textColor,
    fontSize:18,
    

   }}>
    {gender}
   </Text>
    </View>


}


export default  GenderCard;