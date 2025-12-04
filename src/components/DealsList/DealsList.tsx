import {DealItem} from "../../services/api/types.ts";
import {FlatList} from "react-native";
import {useVisibilityTracking} from "../../hooks/useVisibilityTracking.tsx";
import {DealListItem} from "./DealListItem.tsx";
import {useEffect, useRef} from "react";

type Props = {
    isLoading: boolean
    deals: DealItem[];
    onItemPress: (deal: DealItem) => void;
    onItemVisible: (item: DealItem, index: number | null) => void
    positionResetTrigger: number | null; // when this changes, reset the seen items
}

export const DealsList = ({deals, onItemPress, onItemVisible, positionResetTrigger}: Props) => {
    const ref = useRef<FlatList>(null);

    const { viewabilityConfig, onViewableItemsChanged } =
        useVisibilityTracking<DealItem>({
            getId: itemToId,
            onItemVisible: onItemVisible,
            itemVisiblePercentThreshold: 50, // 50% of item must be in viewport
            minimumViewTime: 250,            // for at least 250 ms
            trackOnce: true,                 // only track event once per item
        });

    useEffect(() => {
        if (positionResetTrigger) {
            ref.current?.scrollToOffset({ offset: 0, animated: true });
        }
    }, [positionResetTrigger]);

    return <FlatList
        ref={ref}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        data={deals}
        keyExtractor={itemToId}
        renderItem={item => <DealListItem deal={item.item} onItemPress={onItemPress} />}
    />
}

const itemToId = (deal: DealItem) => deal.id
