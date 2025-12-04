import {fetchRemoteConfigValues, RemoteConfigValue} from "../../services/remoteConfig.ts";
import React from "react";

type RemoteConfig = {
    values: RemoteConfigValue // actual remote config values
    error: Error | null | string // error during fetch
    isLoaded: boolean // whether the remote config has been loaded
    source: 'local' | 'remote' | 'default' // source of the config values, local - cache, remote - fetched, default - hardcoded defaults
}

const defaultValues: RemoteConfig = {
    isLoaded: false,
    error: null,
    source: 'default',
    values: {
        showDealsSpotlight: false // don't show DealsSpot by default
    }
}


const useRemoteConfigFetcher = () => {
    const [remoteConfig, setRemoteConfig] = React.useState<RemoteConfig>(defaultValues)

    React.useEffect(() => {
        // todo: implement local caching to avoid network delay each time the app starts
        fetchRemoteConfigValues().then(fetchedValues => {
            setRemoteConfig({
                isLoaded: true,
                values: fetchedValues,
                error: null,
                source: 'remote'
            })
        }).catch(e => {
            // todo: push the error into monitoring service (s)
            console.error(e)
            setRemoteConfig({
                error: null,
                isLoaded: true,
                values: defaultValues.values,
                source: 'default'
            })
        })
    }, [])

    return remoteConfig
}

export const RemoteConfigContext = React.createContext<RemoteConfig>(defaultValues);

export const RemoteConfigProvider = React.memo(({children}: React.PropsWithChildren) => {
    const fetchResult  = useRemoteConfigFetcher()
    return <RemoteConfigContext.Provider value={fetchResult}>
        {children}
    </RemoteConfigContext.Provider>
})


