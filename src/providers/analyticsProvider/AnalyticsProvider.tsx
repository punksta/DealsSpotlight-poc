import {
    AnalyticsServices,
    createAnalyticsService,
    IAnalyticsConsumer,
    noAnalyticsConsumer
} from "../../services/analytics/analytics.tsx";
import React from "react";


export const AnalyticsContext = React.createContext<IAnalyticsConsumer>(noAnalyticsConsumer);

export const AnalyticsProvider = React.memo(({children}: React.PropsWithChildren) => {
    const analyticsConsumers = React.useMemo(constructAnalytics, []);

    return (<AnalyticsContext.Provider value={analyticsConsumers}>
        {children}
    </AnalyticsContext.Provider>)
});

const constructAnalytics = () => {
    const providers = [];

    if (__DEV__) {
        providers.push(AnalyticsServices.LOCAL)
    } else {
        providers.push(AnalyticsServices.FIREBASE)
    //    providers.push(AnalyticsServices.SENTRY)
    }
    return createAnalyticsService(providers);
}