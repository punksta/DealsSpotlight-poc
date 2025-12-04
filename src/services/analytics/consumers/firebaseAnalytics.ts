import {IAnalyticsConsumer} from "../analytics.tsx";
import {EventName} from "../events.ts";

export const firebaseConsumer: () => IAnalyticsConsumer = () => ({
    logEvent: (_: EventName, __?: Record<string, unknown>) => {
       // todo: implement analytics logging to firebase;
    },
    logNavigation: (_: string, __?: Record<string, unknown>) => {
        // todo: implement analytics logging to firebase;
    }
})