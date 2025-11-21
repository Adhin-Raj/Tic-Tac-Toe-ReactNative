import Home from "@/components/Home";
import { Oswald_700Bold } from "@expo-google-fonts/oswald";
import { SpecialGothicExpandedOne_400Regular } from "@expo-google-fonts/special-gothic-expanded-one";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { StatusBar } from "react-native";
import { AlertNotificationRoot } from "react-native-alert-notification";
import { SafeAreaView } from "react-native-safe-area-context";

SplashScreen.preventAutoHideAsync();

export default function Index() {
  const [loaded, error] = useFonts({
    regular: SpecialGothicExpandedOne_400Regular,
    bold: Oswald_700Bold,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <AlertNotificationRoot>
      <SafeAreaView style={{ backgroundColor: "#12161F", flex: 1 }}>
        <StatusBar />
        <Home />
      </SafeAreaView>
    </AlertNotificationRoot>
  );
}
