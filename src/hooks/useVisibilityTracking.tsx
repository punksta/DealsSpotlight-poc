import {useCallback, useEffect, useMemo, useRef} from "react";
import type { ViewabilityConfig, ViewToken } from "react-native";

export interface UseVisibilityTrackingOptions<T> {
    getId: (item: T) => string;
    onItemVisible: (item: T, index: number | null) => void;  // Called when an item becomes visible (according to the config)
    trackOnce?: boolean; // Only fire once per item
    itemVisiblePercentThreshold?: number;
    minimumViewTime?: number; // in ms
}

type OnViewableItemsChanged<T> = (info: {
    viewableItems: Array<ViewToken & { item: T }>;
    changed: Array<ViewToken & { item: T }>;
}) => void;

export function useVisibilityTracking<T>(
    options: UseVisibilityTrackingOptions<T>
) {
    const {
        itemVisiblePercentThreshold = 50,
        minimumViewTime = 250,
        trackOnce = true,
    } = options;

    // Keep latest options in a ref so the callback can stay stable
    const optionsRef = useRef(options);
    useEffect(() => {
        optionsRef.current = options;
    }, [options]);

    // Track which IDs we've already fired for
    const seenSet = useMemo(() => new Set<string>(), []);

    const onViewableItemsChanged = useRef<OnViewableItemsChanged<T>>(
        ({ changed }) => {
            const { getId, onItemVisible } = optionsRef.current;
            changed.forEach((token) => {
                const id = getId(token.item);
                if (!token.isViewable)
                    return;
                if (trackOnce) {
                    if (seenSet.has(id)) {
                        return;
                    }
                    seenSet.add(id);
                }

                onItemVisible(token.item, token.index ?? null);
            });
        }
    ).current;

    const viewabilityConfig: ViewabilityConfig = useMemo(() => ({
        itemVisiblePercentThreshold,
        minimumViewTime,
    }), [itemVisiblePercentThreshold, minimumViewTime]);

    const resetSeen = useCallback(() => seenSet.clear(), [seenSet]);

    return {
        viewabilityConfig,
        onViewableItemsChanged,
        resetSeen,
    };
}