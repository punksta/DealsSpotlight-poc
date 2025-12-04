import {DealDetailed} from "../../services/api/types.ts";
import {StyleSheet, Text, View} from "react-native";
import {formatPercent} from "../../utils/formatting.ts";

type Props = {
    dealDetails: DealDetailed
};

export const DealDetails = ({dealDetails}: Props) => {
    return <View>
        <Text style={styles.item}>
            Title: {dealDetails.title}
        </Text>
        <Text style={styles.item}>
            Description: {dealDetails.description}
        </Text>
        <Text style={styles.item}>
            Category: {dealDetails.category}
        </Text>
        <Text  style={styles.item}>
            Price: ${dealDetails.price}
        </Text>
        <Text  style={styles.item}>
            Discount: {formatPercent(dealDetails.percentOff)}
        </Text >
        <Text  style={styles.item}>
            Refurbed Score: {dealDetails.refurbedScore}%
        </Text>
    </View>
}

const styles = StyleSheet.create({
    item: {
        fontSize: 16,
        marginBottom: 24,
    },
    itemValue: {
        fontWeight: 'bold',
    }
})