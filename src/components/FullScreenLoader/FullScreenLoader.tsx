import React from "react";
import {ActivityIndicator, View} from "react-native";

export const FullScreenLoader = React.memo( () => {
    return <View style={{
         flex: 1,
         justifyContent: 'center',
         alignItems: 'center'
    }}>
        <ActivityIndicator animating={true} />
    </View>
})
