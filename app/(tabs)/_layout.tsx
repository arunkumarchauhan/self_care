import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import {
  FontAwesome,
  MaterialIcons,
  SimpleLineIcons,
} from "@expo/vector-icons";
import { DefaultTheme } from "@react-navigation/native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.light.accentPrimary,
        tabBarInactiveTintColor: Colors.light.grayScale2,
        tabBarStyle: {
          backgroundColor: Colors.light.white,
          paddingTop: 10,
          borderTopRightRadius: 20,
          borderTopLeftRadius: 20,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        //  height: 100,
        //  paddingBottom: 20,
        },
        tabBarShowLabel: false,
        sceneStyle: {
          backgroundColor: DefaultTheme.colors.background,
        },
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="bookmark"
        options={{
          title: "Bookmark",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="bookmark.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="new_appointment"
        options={{
          title: "Appointment",
          tabBarIconStyle: styles.appointmentIconWrapper,
          tabBarIcon: ({ color }) => (
            <MaterialIcons
              size={45}
              name="add-circle"
              color={Colors.light.accentPrimary}
              style={styles.appointmentIcon}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="diagnosis_screen"
        options={{
          title: "Diagnosis",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="stethoscope" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile_screen"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <SimpleLineIcons size={28} name="user" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  appointmentIconWrapper: {
    width: 42,
    height: 42,
    overflow: "visible",
    bottom: 7,
  },
  appointmentIcon: {
    lineHeight: 42,
  },
});
