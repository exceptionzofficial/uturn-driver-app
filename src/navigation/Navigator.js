import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../theme/theme';

// Auth Screens
import SplashScreen from '../screens/auth/SplashScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import DriverRegisterScreen from '../screens/auth/DriverRegisterScreen';
import ActingDriverRegisterScreen from '../screens/auth/ActingDriverRegisterScreen';

// Main Screens
import HomeScreen from '../screens/main/HomeScreen';
import RidesScreen from '../screens/main/RidesScreen';
import MarketplaceScreen from '../screens/main/MarketplaceScreen';
import WalletScreen from '../screens/main/WalletScreen';
import ProfileScreen from '../screens/main/ProfileScreen';

// Feature Screens
import SubscriptionScreen from '../screens/features/SubscriptionScreen';
import BudgetTrackerScreen from '../screens/features/BudgetTrackerScreen';
import SoloRideScreen from '../screens/features/SoloRideScreen';
import PostVehicleScreen from '../screens/features/PostVehicleScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator with 5 tabs including Marketplace
const MainTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textMuted,
                tabBarStyle: { height: 65, paddingBottom: 10, paddingTop: 5, backgroundColor: colors.background, borderTopWidth: 1, borderTopColor: colors.border },
                tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
                tabBarIcon: ({ focused, color }) => {
                    let iconName;
                    switch (route.name) {
                        case 'Home': iconName = focused ? 'home' : 'home-outline'; break;
                        case 'Rides': iconName = focused ? 'car' : 'car-outline'; break;
                        case 'Marketplace': iconName = focused ? 'store' : 'store-outline'; break;
                        case 'Wallet': iconName = 'wallet'; break;
                        case 'Profile': iconName = focused ? 'account' : 'account-outline'; break;
                        default: iconName = 'circle';
                    }
                    return <Icon name={iconName} size={24} color={color} />;
                },
            })}>
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Rides" component={RidesScreen} />
            <Tab.Screen name="Marketplace" component={MarketplaceScreen} />
            <Tab.Screen name="Wallet" component={WalletScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
};

const Navigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {/* Auth Stack */}
                <Stack.Screen name="Splash" component={SplashScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="DriverRegister" component={DriverRegisterScreen} />
                <Stack.Screen name="ActingDriverRegister" component={ActingDriverRegisterScreen} />

                {/* Main App */}
                <Stack.Screen name="MainTabs" component={MainTabs} />

                {/* Feature Screens */}
                <Stack.Screen name="Subscription" component={SubscriptionScreen} />
                <Stack.Screen name="BudgetTracker" component={BudgetTrackerScreen} />
                <Stack.Screen name="SoloRide" component={SoloRideScreen} />
                <Stack.Screen name="PostVehicle" component={PostVehicleScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default Navigator;
