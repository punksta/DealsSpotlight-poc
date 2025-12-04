import React, {memo, useContext} from "react";
import {RemoteConfigContext} from "../remoteConfig/RemoteConfig.tsx";
import {FullScreenLoader} from "../../components/FullScreenLoader/FullScreenLoader.tsx";


export const AppLoader = memo(({children}: React.PropsWithChildren) => {

    const {isLoaded} = useContext(RemoteConfigContext);

    const showLoader = !isLoaded; // todo: extend if needed;

    if (showLoader) {
        return <FullScreenLoader />
    }

    return <>
        {children}
    </>
})