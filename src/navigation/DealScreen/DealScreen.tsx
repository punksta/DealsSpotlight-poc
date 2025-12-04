import {Text, View, StyleSheet} from "react-native";
import { RootStackScreenProps } from "../RootNavigator";
import {useQuery} from "@tanstack/react-query";
import {fetchDetailedDeal} from "../../services/api/deals.tsx";
import {useIsFocused} from "@react-navigation/native";
import {useLayoutEffect} from "react";
import {DealDetails} from "../../components/DealDetails/DealDetails.tsx";
import {FullScreenLoader} from "../../components/FullScreenLoader/FullScreenLoader.tsx";

export const DealScreen = ({ route, navigation }: RootStackScreenProps<'DetailedView'>) => {
    const { dealId } = route.params;

    const isFocused = useIsFocused()

    const { data, isLoading } = useQuery({
        queryKey: [`deal/${dealId}`],
        queryFn: () => fetchDetailedDeal(dealId),
        subscribed: isFocused && !!dealId,
    })

    useLayoutEffect(() => {
        if (!dealId) {
            navigation.navigate('HomeTabs')
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    return (
        <View style={styles.container}>
            {isLoading && <FullScreenLoader/>}
            {data && <DealDetails dealDetails={data}/>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
    },
});