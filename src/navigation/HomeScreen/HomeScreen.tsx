import {Button, StyleSheet, Text, View} from "react-native";
import {useCallback, useContext} from "react";
import {RemoteConfigContext} from "../../providers/remoteConfig/RemoteConfig.tsx";
import {HomeTabScreenProps} from "../RootNavigator.tsx";

export const HomeScreen = ({navigation}: HomeTabScreenProps<'Home'>) => {
    const {values} = useContext(RemoteConfigContext)

    const handleNavigateToDealsSpotlight = useCallback(() => {
        navigation.navigate('DealsSpotlight')
    }, [navigation])

    return <View style={styles.container}>
        <Text style={styles.greetings}>Hello there</Text>
        {values.showDealsSpotlight && (<Button
            title={'Go to Deals Spotlight'}
            onPress={handleNavigateToDealsSpotlight}/>
        )}
    </View>
}


const styles = StyleSheet.create({
    greetings: {
        fontSize: 20,
        marginBottom: 20,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }
})