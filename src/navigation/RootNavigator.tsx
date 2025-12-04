import {createNativeStackNavigator, NativeStackScreenProps} from '@react-navigation/native-stack';
import {createBottomTabNavigator, BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {HomeScreen} from "./HomeScreen/HomeScreen.tsx";
import {DealScreen} from "./DealScreen/DealScreen.tsx";
import {LoginScreen} from "./LoginScreen/LoginScreen.tsx";
import {useCallback, useContext, useRef} from "react";
import {RemoteConfigContext} from "../providers/remoteConfig/RemoteConfig.tsx";
import {DealsSpotlightScreen} from "./DealsSpotlight/DealsSpotlightScreen.tsx";
import {AnalyticsContext} from "../providers/analyticsProvider/AnalyticsProvider.tsx";
import {NavigationContainer, useNavigationContainerRef, CompositeScreenProps} from "@react-navigation/native";

// Navigation parameter types
export type RootStackParamList = {
    Login: undefined;
    HomeTabs: undefined;
    DetailedView: { dealId: string };
};

export type HomeTabsParamList = {
    Home: undefined;
    DealsSpotlight: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
    NativeStackScreenProps<RootStackParamList, T>;

export type HomeTabScreenProps<T extends keyof HomeTabsParamList> =
    CompositeScreenProps<
        BottomTabScreenProps<HomeTabsParamList, T>,
        RootStackScreenProps<keyof RootStackParamList>
    >;

declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList {}
    }
}

const Tabs = createBottomTabNavigator<HomeTabsParamList>();


function HomeTabs() {
    const {values} = useContext(RemoteConfigContext)
    return (
        <Tabs.Navigator>
            <Tabs.Screen
                name='Home'
                component={HomeScreen}
                options={{
                    tabBarIcon: () => null,
                    title: 'Home'
                }}
            />
            {values.showDealsSpotlight &&
                <Tabs.Screen
                    name={'DealsSpotlight'}
                    component={DealsSpotlightScreen}
                    options={{
                        tabBarIcon: () => null,
                        title: 'Deals Spotlight'
                    }}
                />
            }
        </Tabs.Navigator>
    );
}

const RootStack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {

    return (
        <RootStack.Navigator
            initialRouteName={'HomeTabs'}
        >
            <RootStack.Screen
                name={'Login'}
                component={LoginScreen}
                options={{
                    title: 'Sign In'
                }}
            />
            <RootStack.Screen
                name="HomeTabs"
                component={HomeTabs}
                options={{ headerShown: false }}
            />
            <RootStack.Screen
                name="DetailedView"
                component={DealScreen}
                options={{
                    title: 'Deal Details'
                }}
            />
            {/*todo: add more screens*/}
        </RootStack.Navigator>
    );
}

const AppNavigationContainer = () => {
    const {logNavigation} = useContext(AnalyticsContext);

    const navigationRef = useNavigationContainerRef();
    const routeNameRef = useRef<string | undefined>('');

    const onReady = useCallback(() => {
        routeNameRef.current = navigationRef.current?.getCurrentRoute()?.name;
    }, [navigationRef])

    const onStateChange = useCallback(() => {
        const previousRouteName = routeNameRef.current;
        const currentRouteName = navigationRef.current?.getCurrentRoute()?.name;
        if (previousRouteName !== currentRouteName && currentRouteName) {
            logNavigation(currentRouteName);
        }
        routeNameRef.current = currentRouteName;
    }, [logNavigation, navigationRef])

    return <NavigationContainer
        ref={navigationRef}
        onReady={onReady}
        onStateChange={onStateChange}
    >
        <RootNavigator />
    </NavigationContainer>

}
export default AppNavigationContainer;

