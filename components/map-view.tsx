import { Asset } from "expo-asset";
import * as FileSystem from "expo-file-system/legacy";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, View } from "react-native";
import { LeafletView } from "react-native-leaflet-view";

const DEFAULT_LOCATION = {
  latitude: -23.5489,
  longitude: -46.6388,
};

export default function MapView() {
  const [webViewContent, setWebViewContent] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadHtml = async () => {
      try {
        const asset = Asset.fromModule(require("../assets/leaflet.html"));
        await asset.downloadAsync();

        const htmlUri = asset.localUri ?? asset.uri;
        if (!htmlUri) {
          throw new Error("Unable to resolve local URI for leaflet.html");
        }

        const htmlContent = await FileSystem.readAsStringAsync(htmlUri);

        if (isMounted) {
          setWebViewContent(htmlContent);
        }
      } catch (error) {
        Alert.alert("Error loading HTML", JSON.stringify(error));
        console.error("Error loading HTML:", error);
      }
    };

    loadHtml();

    return () => {
      isMounted = false;
    };
  }, []);

  if (!webViewContent) {
    return (
      <View
        style={{
          height: 220,
          justifyContent: "center",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{ height: 220, borderRadius: 8, overflow: "hidden" }}>
      <LeafletView
        source={{ html: webViewContent }}
        mapCenterPosition={{
          lat: DEFAULT_LOCATION.latitude,
          lng: DEFAULT_LOCATION.longitude,
        }}
      />
    </View>
  );
}
