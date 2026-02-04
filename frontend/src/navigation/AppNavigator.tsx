import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../contexts/AppContext';
import { colors } from '../theme/colors';

// Screens
import HomeScreen from '../screens/HomeScreen';
import ServicesScreen from '../screens/ServicesScreen'; // Keeping this as a tab
import PortfolioScreen from '../screens/PortfolioScreen';
import ContactScreen from '../screens/ContactScreen';
import AboutScreen from '../screens/AboutScreen';
import ServiceDetailScreen from '../screens/ServiceDetailScreen';
import PortfolioDetailScreen from '../screens/PortfolioDetailScreen';

// Stack and Tab param lists
export type RootStackParamList = {
    Main: undefined;
    ServiceDetail: { categoryId: number; name: string };
    ProjectDetail: { project: any };
};

export type MainTabParamList = {
    Home: undefined;
    Services: undefined;
    Portfolio: undefined;
    Contact: undefined;
    About: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabNavigator() {
    const { theme } = useApp();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: keyof typeof Ionicons.glyphMap = 'home';

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Services') {
                        iconName = focused ? 'grid' : 'grid-outline';
                    } else if (route.name === 'Portfolio') {
                        iconName = focused ? 'images' : 'images-outline';
                    } else if (route.name === 'Contact') {
                        iconName = focused ? 'mail' : 'mail-outline';
                    } else if (route.name === 'About') {
                        iconName = focused ? 'information-circle' : 'information-circle-outline';
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: theme.primary,
                tabBarInactiveTintColor: 'gray',
                headerShown: false,
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Services" component={ServicesScreen} />
            <Tab.Screen name="Portfolio" component={PortfolioScreen} />
            <Tab.Screen name="About" component={AboutScreen} />
            <Tab.Screen name="Contact" component={ContactScreen} />
        </Tab.Navigator>
    );
}

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Main" component={MainTabNavigator} />
                <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} />
                <Stack.Screen name="ProjectDetail" component={PortfolioDetailScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
