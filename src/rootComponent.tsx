import {RemoteConfigProvider} from "./providers/remoteConfig/RemoteConfig.tsx";
import RootNavigator from "./navigation/RootNavigator.tsx";
import {AppLoader} from "./providers/appLoader/AppLoader.tsx";
import {QueryProvider} from "./providers/queryProvider/QueryProvider.tsx";
import {AnalyticsProvider} from "./providers/analyticsProvider/AnalyticsProvider.tsx";

export const RootComponent = () => {
    return (<RemoteConfigProvider>
            <AnalyticsProvider>
                <QueryProvider>
                    <AppLoader>
                        <RootNavigator/>
                    </AppLoader>
                </QueryProvider>
            </AnalyticsProvider>
        </RemoteConfigProvider>)
}