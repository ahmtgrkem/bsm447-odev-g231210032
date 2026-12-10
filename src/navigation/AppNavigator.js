import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import RecipeDetailScreen from '../screens/RecipeDetailScreen';
import RecipeListScreen from '../screens/RecipeListScreen';
import SavedMenuScreen from '../screens/SavedMenuScreen';

const Tab = createBottomTabNavigator();
const RootStack = createNativeStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#EA580C',
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E2E8F0',
        },
        headerStyle: {
          backgroundColor: '#FFFFFF',
        },
        headerTitleStyle: {
          color: '#0F172A',
          fontWeight: '700',
        },
        tabBarIcon: ({ focused, color, size }) => {
          const iconName =
            route.name === 'Liste'
              ? focused
                ? 'restaurant'
                : 'restaurant-outline'
              : focused
              ? 'calendar'
              : 'calendar-outline';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Liste"
        component={RecipeListScreen}
        options={{
          tabBarLabel: 'Tarifler',
          headerTitle: 'Öğle Yemekleri',
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={SavedMenuScreen}
        options={{
          tabBarLabel: 'Haftalık Menü',
          headerTitle: 'Haftalık Menü',
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <RootStack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#FFFFFF' },
          headerTitleStyle: { color: '#0F172A', fontWeight: '700' },
          headerTintColor: '#EA580C',
        }}
      >
        <RootStack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <RootStack.Screen
          name="Detay"
          component={RecipeDetailScreen}
          options={{ title: 'Tarif Detayı' }}
        />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
