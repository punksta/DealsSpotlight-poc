import {memo, useCallback} from "react";
import {DealItem} from "../../services/api/types.ts";
import {Pressable, StyleSheet, Text, View} from "react-native";
import {formatPercent} from "../../utils/formatting.ts";


export const DealListItem = memo(({deal, onItemPress}: {deal: DealItem,  onItemPress: (deal: DealItem) => void;}) => {
    const onPress = useCallback(() => {
        onItemPress(deal)
    }, [deal, onItemPress])

    return <Pressable onPress={onPress}>
        <View style={styles.container}>
            <Text style={styles.title}>
                {deal.title}
            </Text>
            <View style={styles.priceContainer}>
                <Text style={styles.price}>{deal.formattedPrice}</Text>
                <Text style={styles.oldPrice}> {deal.formattedPriceOriginal} </Text>
                <Text> {formatPercent(deal.percentOff)} OFF</Text>
            </View>
            <Text>
                Refurbed score: {deal.refurbedScore} %
            </Text>
        </View>
    </Pressable>
})


const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 24,
        paddingBottom: 16,
        paddingTop: 16,
        marginBottom: 4,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBlockColor: 'gray'
    },
    title: {
        marginBottom: 12,
        fontSize: 14,
    },
    priceContainer: {
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
    },
    price: {
        fontSize: 15,
        fontWeight: 'bold',
    },
    oldPrice: {
        fontSize: 15,
        textDecorationLine: 'line-through',
        textDecorationStyle: 'solid'
    },
    refurbedScore: {

    },
})