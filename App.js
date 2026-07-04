import React, { useEffect, useState, useCallback } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import WelcomeScreen from './src/screens/WelcomeScreen';
import PlanScreen from './src/screens/PlanScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const STORAGE_KEY = '@study_planner_data_v1';
const defaultAppData = {
  hasSeenWelcome: false,
  theme: 'light',
  subjects: [],
  events: [],
};

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs({ appData, onUpdateAppData }) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#1f6feb',
        tabBarInactiveTintColor: '#555',
      }}
    >
      <Tab.Screen name="Plan">
        {() => (
          <PlanScreen
            subjects={appData.subjects}
            onChangeSubjects={(subjects) => onUpdateAppData({ ...appData, subjects })}
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="Calendario">
        {() => (
          <CalendarScreen
            events={appData.events}
            onChangeEvents={(events) => onUpdateAppData({ ...appData, events })}
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="Perfil">
        {() => (
          <SettingsScreen
            theme={appData.theme}
            onChangeTheme={(theme) => onUpdateAppData({ ...appData, theme })}
            onReset={() =>
              Alert.alert(
                'Reiniciar datos',
                '¿Quieres borrar todas las materias y evaluaciones para comenzar de nuevo?',
                [
                  { text: 'Cancelar', style: 'cancel' },
                  {
                    text: 'Sí, reiniciar',
                    style: 'destructive',
                    onPress: () => onUpdateAppData({ ...defaultAppData, hasSeenWelcome: true }),
                  },
                ]
              )
            }
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [appData, setAppData] = useState(defaultAppData);
  const [loading, setLoading] = useState(true);

  const loadAppData = useCallback(async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setAppData({ ...defaultAppData, ...parsed });
      }
    } catch (error) {
      console.warn('No se pudo cargar la información:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveAppData = useCallback(async (data) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.warn('No se pudo guardar la información:', error);
    }
  }, []);

  useEffect(() => {
    loadAppData();
  }, [loadAppData]);

  useEffect(() => {
    if (!loading) {
      saveAppData(appData);
    }
  }, [appData, loading, saveAppData]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1f6feb" />
        <Text style={styles.loadingText}>Cargando malla didáctica…</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={appData.theme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!appData.hasSeenWelcome ? (
            <Stack.Screen name="Welcome">
              {(props) => (
                <WelcomeScreen
                  {...props}
                  onStart={() => setAppData({ ...appData, hasSeenWelcome: true })}
                />
              )}
            </Stack.Screen>
          ) : (
            <Stack.Screen name="Main">
              {() => <MainTabs appData={appData} onUpdateAppData={setAppData} />}
            </Stack.Screen>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f7fbff',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#333',
  },
  tabBar: {
    borderTopWidth: 0.5,
    borderTopColor: '#dedede',
    backgroundColor: '#fff',
    height: 62,
    paddingBottom: 6,
  },
});
