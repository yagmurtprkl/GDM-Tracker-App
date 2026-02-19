import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

// Screens
import DashboardScreen from '../screens/DashboardScreen';
import FormsScreen from '../screens/FormsScreen';
import GoalsScreen from '../screens/GoalsScreen';
import BloodSugarScreen from '../screens/BloodSugarScreen';
import ActivityScreen from '../screens/ActivityScreen';
import NutritionScreen from '../screens/NutritionScreen';

import PlaceholderScreen from '../screens/PlaceholderScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Stack for Forms Tab
const FormsStack = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: COLORS.primary },
                headerTintColor: COLORS.white,
                headerTitleStyle: { fontWeight: 'bold' },
            }}
        >
            <Stack.Screen name="FormsMain" component={FormsScreen} options={{ title: 'Formlar' }} />
            <Stack.Screen name="BloodSugar" component={BloodSugarScreen} options={{ title: 'Kan Şekeri İzlem' }} />
            <Stack.Screen name="Activity" component={ActivityScreen} options={{ title: 'Fiziksel Aktivite' }} />
            <Stack.Screen name="Nutrition" component={NutritionScreen} options={{ title: 'Beslenme' }} />
        </Stack.Navigator>
    );
};

// Stack for Home Tab (because Dashboard might navigate to other things)
const HomeStack = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false, // Dashboard has its own custom header
            }}
        >
            <Stack.Screen name="Dashboard" component={DashboardScreen} />
            <Stack.Screen name="EducationScreen" component={PlaceholderScreen} initialParams={{ title: 'Eğitimler' }} options={{ headerShown: true, title: 'Eğitimler' }} />
            <Stack.Screen name="FAQScreen" component={PlaceholderScreen} initialParams={{ title: 'Sıkça Sorulan Sorular' }} options={{ headerShown: true, title: 'SSS' }} />
            <Stack.Screen name="NotificationsScreen" component={PlaceholderScreen} initialParams={{ title: 'Bildirimler' }} options={{ headerShown: true, title: 'Bildirimler' }} />
            <Stack.Screen name="SurveyScreen" component={PlaceholderScreen} initialParams={{ title: 'Anket' }} options={{ headerShown: true, title: 'Anket' }} />
            <Stack.Screen name="WhatsappScreen" component={PlaceholderScreen} initialParams={{ title: 'Whatsapp Acil' }} options={{ headerShown: true, title: 'Acil' }} />
        </Stack.Navigator>
    );
};

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarIcon: ({ focused, color, size }) => {
                        let iconName;

                        if (route.name === 'Anasayfa') {
                            iconName = focused ? 'home' : 'home-outline';
                        } else if (route.name === 'Formlar') {
                            iconName = focused ? 'clipboard-text' : 'clipboard-text-outline';
                        } else if (route.name === 'Günlük Hedefler') {
                            iconName = focused ? 'target' : 'bullseye-arrow';
                        }

                        return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
                    },
                    tabBarActiveTintColor: COLORS.primary,
                    tabBarInactiveTintColor: 'gray',
                    tabBarStyle: {
                        paddingBottom: 5,
                        paddingTop: 5,
                        height: 60,
                    },
                })}
            >
                <Tab.Screen name="Anasayfa" component={HomeStack} />
                <Tab.Screen name="Formlar" component={FormsStack} />
                <Tab.Screen name="Günlük Hedefler" component={GoalsScreen} options={{
                    headerStyle: { backgroundColor: COLORS.primary },
                    headerTintColor: COLORS.white,
                    headerTitleStyle: { fontWeight: 'bold' },
                    headerShown: true
                }} />
            </Tab.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
