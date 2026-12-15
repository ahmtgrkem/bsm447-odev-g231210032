import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import RecipeDetailScreen from '../screens/RecipeDetailScreen';
import RecipeListScreen from '../screens/RecipeListScreen';
import SavedMenuScreen from '../screens/SavedMenuScreen';
import { colors } from '../theme';

const Tab = createBottomTabNavigator();
const RootStack = createNativeStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: colors.accentText,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.bg,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: colors.bg,
        },
        headerShadowVisible: false,
        headerTitleStyle: {
          color: colors.text,
          fontSize: 18,
          fontWeight: '600',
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

          return <Ionicons name={iconName} size={size - 2} color={color} />;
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
          headerStyle: { backgroundColor: colors.bg },
          headerShadowVisible: false,
          headerTitleStyle: {
            color: colors.text,
            fontSize: 17,
            fontWeight: '600',
          },
          headerTintColor: colors.accentText,
          contentStyle: { backgroundColor: colors.bg },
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
