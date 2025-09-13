import { ClerkProvider } from "@clerk/clerk-expo";
import { NavigationContainer } from "@react-navigation/native";
import { StyleSheet } from "react-native";
import { TripProvider } from "./context/TripContext";
import * as SecureStore from "expo-secure-store";
import RootNavigator from "./navigation/RootNavigator";
import "./global.css";
import Constants from "expo-constants";

const tokenCache = {
  async getToken(key: string) {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (err) {
      return null;
    }
  },
  async saveToken(key: string, value: string) {
    try {
      return await SecureStore.setItemAsync(key, value);
    } catch (err) {
      return;
    }
  },
};

export default function App() {
  return (
    <ClerkProvider
      publishableKey={
        Constants.expoConfig?.extra?.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY
      }
      tokenCache={tokenCache}
    >
      <TripProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </TripProvider>
    </ClerkProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
