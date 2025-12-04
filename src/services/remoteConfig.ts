import {waitMs} from "../utils/time.ts";

export type RemoteConfigValue = {
    showDealsSpotlight: boolean
}

export const fetchRemoteConfigValues = async (): Promise<RemoteConfigValue> => {
    await waitMs(500) // simulate network delay
    return mockedRemoteConfigValues();
}

const mockedRemoteConfigValues = (): RemoteConfigValue => {
    // todo: make a real network request
    return {
        showDealsSpotlight: true
    }
}