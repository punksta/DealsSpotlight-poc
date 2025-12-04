import { useQuery } from '@tanstack/react-query'
import {useIsFocused} from "@react-navigation/native";
import {fetchDeals} from "../../services/api/deals.tsx";
import {StyleSheet, View} from "react-native";
import {DealsList} from "../../components/DealsList/DealsList.tsx";
import {useCallback, useContext, useMemo, useState} from "react";
import {DealItem} from "../../services/api/types.ts";
import {AnalyticsContext} from "../../providers/analyticsProvider/AnalyticsProvider.tsx";
import {DealFilters, FilterState} from "../../components/DealFilters/DealFilters.tsx";
import {applyFilters} from "../../utils/deals.ts";
import {HomeTabScreenProps} from "../RootNavigator.tsx";

export const DealsSpotlightScreen = ({navigation}: HomeTabScreenProps<'DealsSpotlight'>) => {
    const isFocused = useIsFocused()

    const [filters, setFilters] = useState<FilterState>({
        sortBy: null,
        sortOrder: 'asc',
        filterByScore: null,
    });

    const { data, isLoading } = useQuery({
        queryKey: ['deals'],
        queryFn: () => fetchDeals(),
        subscribed: isFocused,
    })

    const filteredDeals = useMemo(() => applyFilters(data ?? [], filters),
        [data, filters]
    );

    const { logEvent } = useContext(AnalyticsContext);

    const onDealPressed = useCallback((deal: DealItem) => {
        navigation.navigate('DetailedView', { dealId: deal.id });
        logEvent('deal_click', {
            deal_id: deal.id,
            deal_title: deal.title,
            deal_price: deal.price,
        })
    }, [logEvent, navigation])

    const onDealVisible = useCallback((deal: DealItem, index: number | null) => {
        logEvent('deal_impression', {
            deal_id: deal.id,
            deal_title: deal.title,
            deal_price: deal.price,
            position: index,
        })
    }, [logEvent]);

    const [resetPositionTrigger, setResetPositionTrigger] = useState<null | number>(null)

    const updateFilters = useCallback((newFilter: FilterState) => {
        setFilters(newFilter)
        setTimeout(() => {
            if (filters.filterByScore !== newFilter.filterByScore ||
                filters.sortBy !== newFilter.sortBy ||
                filters.sortOrder !== newFilter.sortOrder) {
                setResetPositionTrigger(Date.now())
            }
        }, 0);

    }, [filters]);

    return (
        <View style={styles.container}>
            <DealFilters onFilterChange={updateFilters} />
            <DealsList
                positionResetTrigger={resetPositionTrigger}
                isLoading={isLoading}
                deals={filteredDeals}
                onItemPress={onDealPressed}
                onItemVisible={onDealVisible}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
    }
})