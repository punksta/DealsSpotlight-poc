import {IAnalyticsConsumer} from "../analytics.tsx";
import {EventName} from "../events.ts";

export const localHostAnalytics: () => IAnalyticsConsumer = () => ({
    logEvent: (eventName: EventName, params?: Record<string, unknown>) => {
        console.log("LocalHost Analytics Event Logged:", eventName, params)
    },
    logNavigation: (routeName: string, params?: Record<string, unknown>) => {
        console.log("LocalHost Analytics Navigation Logged:", routeName, params)
    }
})