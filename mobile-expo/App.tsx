import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Mic, Clock, Layers, FileText, Settings } from "lucide-react-native";
import { useSettingsStore } from "./src/presentation/store/useSettingsStore";
import { ActivityIndicator, View } from "react-native";

// Screen Imports
import { RecordingScreen } from "./src/presentation/screens/RecordingScreen";
import { HistoryScreen } from "./src/presentation/screens/HistoryScreen";
import { QueueScreen } from "./src/presentation/screens/QueueScreen";
import { ReportsScreen } from "./src/presentation/screens/ReportsScreen";
import { SettingsScreen } from "./src/presentation/screens/SettingsScreen";
import { ExpoNotificationService } from "./src/infrastructure/ExpoNotificationService";

const Tab = createBottomTabNavigator();
const notificationService = new ExpoNotificationService();

export default function App() {
  const { loadSettings, isLoading } = useSettingsStore();

  React.useEffect(() => {
    loadSettings();
    notificationService.init();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            // @ts-ignore
            if (route.name === "Record") return <Mic color={color as any} size={size} />;
            // @ts-ignore
            if (route.name === "History") return <Clock color={color as any} size={size} />;
            // @ts-ignore
            if (route.name === "Queue") return <Layers color={color as any} size={size} />;
            // @ts-ignore
            if (route.name === "Reports") return <FileText color={color as any} size={size} />;
            // @ts-ignore
            if (route.name === "Settings") return <Settings color={color as any} size={size} />;
          },
        })}
      >
        <Tab.Screen name="Record" component={RecordingScreen} />
        <Tab.Screen name="History" component={HistoryScreen} />
        <Tab.Screen name="Queue" component={QueueScreen} />
        <Tab.Screen name="Reports" component={ReportsScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}