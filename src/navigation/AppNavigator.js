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
import EducationScreen from '../screens/EducationScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import FAQScreen from '../screens/FAQScreen';
import SurveyScreen from '../screens/SurveyScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const HEADER_OPTIONS = {
    headerStyle: { backgroundColor: COLORS.primary },
    headerTintColor: COLORS.white,
    headerTitleStyle: { fontWeight: 'bold' },
};

// Stack for Forms Tab
const FormsStack = () => {
    return (
        <Stack.Navigator screenOptions={HEADER_OPTIONS}>
            <Stack.Screen name="FormsMain" component={FormsScreen} options={{ title: 'Formlar' }} />
            <Stack.Screen name="BloodSugar" component={BloodSugarScreen} options={{ title: 'Kan Şekeri İzlem' }} />
            <Stack.Screen name="Activity" component={ActivityScreen} options={{ title: 'Fiziksel Aktivite' }} />
            <Stack.Screen name="Nutrition" component={NutritionScreen} options={{ title: 'Beslenme' }} />
        </Stack.Navigator>
    );
};

// Stack for Home Tab
const HomeStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Dashboard" component={DashboardScreen} />
            <Stack.Screen
                name="EducationScreen"
                component={EducationScreen}
                options={{ ...HEADER_OPTIONS, headerShown: true, title: 'Eğitimler' }}
            />
            <Stack.Screen
                name="FAQScreen"
                component={FAQScreen}
                options={{ ...HEADER_OPTIONS, headerShown: true, title: 'SSS' }}
            />
            <Stack.Screen
                name="NotificationsScreen"
                component={NotificationsScreen}
                options={{ ...HEADER_OPTIONS, headerShown: true, title: 'Bildirimler' }}
            />
            <Stack.Screen
                name="SurveyScreen"
                component={SurveyScreen}
                options={{ ...HEADER_OPTIONS, headerShown: true, title: 'Anket' }}
            />
            <Stack.Screen
                name="WhatsappScreen"
                component={NotificationsScreen} // Placeholder until WhatsApp screen is done
                options={{ ...HEADER_OPTIONS, headerShown: true, title: 'Whatsapp Acil' }}
            />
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
                <Tab.Screen
                    name="Günlük Hedefler"
                    component={GoalsScreen}
                    options={{
                        ...HEADER_OPTIONS,
                        headerShown: true,
                    }}
                />
            </Tab.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
