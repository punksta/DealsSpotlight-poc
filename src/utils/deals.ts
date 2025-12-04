import {DealItem} from "../services/api/types.ts";
import {FilterState} from "../components/DealFilters/DealFilters.tsx";

export const applyFilters = (deals: DealItem[], filters: FilterState): DealItem[] => {

    if (filters.sortBy === 'Default' && filters.filterByScore === null)
        return deals;

    let filtered = [...deals];

    // Apply score filter
    if (filters.filterByScore !== null) {
        filtered = filtered.filter(deal => deal.refurbedScore >= filters.filterByScore!);
    }

    // Apply sorting
    if (filters.sortBy) {
        filtered.sort((a, b) => {
            let comparison = 0;

            switch (filters.sortBy) {
                case 'Price':
                    comparison = a.price - b.price;
                    break;
                case 'RefurbedScore':
                    comparison = a.refurbedScore - b.refurbedScore;
                    break;
                case 'Discount':
                    comparison = a.percentOff - b.percentOff;
                    break;
            }

            return filters.sortOrder === 'asc' ? comparison : -comparison;
        });
    }

    return filtered;
};

