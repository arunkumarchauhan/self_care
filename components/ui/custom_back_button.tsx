import { useNavigation } from "@react-navigation/native";
import {
  Text,
  TouchableOpacity,
  View
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export  const CustomBackButton = () => {
    const navigation = useNavigation();
    return (
      <TouchableOpacity  onPress={() => navigation.goBack()}
      style={{ marginLeft: 6 }}>
      <View style={{ flexDirection: "row" }}>
       
          
      
          <Icon name="chevron-back" size={20} color="#000" />
  
        <Text style={{ fontFamily: "Roboto", fontSize: 16, fontWeight: "600" }}>
          {" "}
          Back
        </Text>
      </View>
      </TouchableOpacity>
    );
  };
  