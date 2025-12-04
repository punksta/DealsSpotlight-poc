import React, {useCallback, useRef, useState, useEffect} from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { debounce } from '../../utils/time';

export type SortOption = 'Default' | 'Price' | 'Discount' | 'RefurbedScore' | null;

export type FilterState = {
    sortBy: SortOption;
    sortOrder: 'asc' | 'desc';
    filterByScore: number | null; // 1 .. 100
};

type Props = {
    onFilterChange: (filters: FilterState) => void;
};

export const DealFilters = ({ onFilterChange }: Props) => {
    const [sortBy, setSortBy] = useState<SortOption>('Default');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
    const [filterByScore, setFilterByScore] = useState<number | null>(null);
    const [sliderValue, setSliderValue] = useState<number>(0);
    const stopUpdates = useRef(false);

    const debouncedFilterChange = useRef(
        debounce((filters: FilterState) => {
            onFilterChange(filters);
        },
            300,
            () => stopUpdates.current
        )
    ).current;

    useEffect(() => {
        return () => {
            // stop debounced updates on unmount
            stopUpdates.current = true;
        };
    }, [debouncedFilterChange]);

    const handleSortByChange = useCallback((newSortBy: SortOption) => {
        setSortBy(newSortBy);
        onFilterChange({ sortBy: newSortBy, sortOrder, filterByScore });
    }, [sortOrder, filterByScore, onFilterChange])

    const toggleSortOrder = useCallback(() => {
        const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';
        setSortOrder(newOrder);
        onFilterChange({ sortBy, sortOrder: newOrder, filterByScore });
    }, [filterByScore, onFilterChange, sortBy, sortOrder])

    const handleSliderChange = useCallback((value: number) => {
        setSliderValue(value);
        const minScore = value > 0 ? value : null;
        setFilterByScore(minScore);
        // Use debounced function to reduce filter recalculations during drag
        debouncedFilterChange({ sortBy, sortOrder, filterByScore: minScore });
    }, [debouncedFilterChange, sortBy, sortOrder])


    return (
        <View style={styles.container}>
                <Text style={styles.label}>Sort by</Text>
                <View style={styles.buttonRow}>
                    <TouchableOpacity
                        hitSlop={8}
                        style={[styles.button, sortBy === 'Default' && styles.buttonActive]}
                        onPress={() => handleSortByChange('Default')}
                    >
                        <Text style={[styles.buttonText, sortBy === 'Default' && styles.buttonTextActive]}>
                            Default
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        hitSlop={8}
                        style={[styles.button, sortBy === 'Price' && styles.buttonActive]}
                        onPress={() => handleSortByChange('Price')}
                    >
                        <Text style={[styles.buttonText, sortBy === 'Price' && styles.buttonTextActive]}>
                            Price
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        hitSlop={8}
                        style={[styles.button, sortBy === 'RefurbedScore' && styles.buttonActive]}
                        onPress={() => handleSortByChange('RefurbedScore')}
                    >
                        <Text style={[styles.buttonText, sortBy === 'RefurbedScore' && styles.buttonTextActive]}>
                            Score
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        hitSlop={8}
                        style={[styles.button, sortBy === 'Discount' && styles.buttonActive]}
                        onPress={() => handleSortByChange('Discount')}
                    >
                        <Text style={[styles.buttonText, sortBy === 'Discount' && styles.buttonTextActive]}>
                            Discount
                        </Text>
                    </TouchableOpacity>

                    {sortBy && sortBy !== 'Default' && (
                        <TouchableOpacity
                            hitSlop={8}
                            style={[styles.button, styles.toogleButton]}
                            onPress={toggleSortOrder}
                        >
                            <Text style={styles.buttonText}>
                                {sortOrder === 'asc' ? '↑' : '↓'}
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>

                <View style={styles.sliderHeader}>
                    <Text style={styles.label}>
                        Min Score: {filterByScore !== null ? `${Math.round(filterByScore)}+` : 'All'}
                    </Text>
                </View>
                <Slider
                    style={styles.slider}
                    minimumValue={0}
                    maximumValue={100}
                    step={1}
                    value={sliderValue}
                    onValueChange={handleSliderChange}
                    minimumTrackTintColor={activeColor}
                    thumbTintColor={activeColor}
                />
        </View>
    );
};

const activeColor = '#007AFF';

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#f5f5f5',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        color: '#666',
        marginBottom: 6,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 8,
    },
    button: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
    },
    buttonActive: {
        backgroundColor: activeColor
    },
    toogleButton: {
        backgroundColor: '#e0e0e0',
    },
    buttonText: {
        fontSize: 13,
        fontWeight: '500',
    },
    buttonTextActive: {
        color: '#fff',
    },
    sliderHeader: {
        marginTop: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    slider: {
        width: '100%',
        height: 40,
    }
});
