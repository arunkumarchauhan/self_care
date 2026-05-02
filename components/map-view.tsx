import { Asset } from "expo-asset";
import * as FileSystem from "expo-file-system/legacy";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, View } from "react-native";
import { LeafletView } from "react-native-leaflet-view";

const DEFAULT_LOCATION = {
  latitude: -23.5489,
  longitude: -46.6388,
};

const DEFAULT_MAP_POSITION = {
  lat: DEFAULT_LOCATION.latitude,
  lng: DEFAULT_LOCATION.longitude,
};

const LOCATION_PIN_ICON = `
<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
  <path fill="#66CA98" stroke="#1C1F1E" stroke-width="2" d="M16 2C10.48 2 6 6.48 6 12c0 7.5 10 18 10 18s10-10.5 10-18C26 6.48 21.52 2 16 2Z" />
  <circle cx="16" cy="12" r="4" fill="#FFFFFF" />
</svg>
`;

const DEFAULT_MAP_MARKERS = [
  {
    id: "clinic-location",
    position: DEFAULT_MAP_POSITION,
    icon: LOCATION_PIN_ICON,
    size: [32, 32] as [number, number],
    iconAnchor: [16, 32] as [number, number],
    title: "Clinic location",
  },
];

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
        mapCenterPosition={DEFAULT_MAP_POSITION}
        mapMarkers={DEFAULT_MAP_MARKERS}
      />
    </View>
  );
}
