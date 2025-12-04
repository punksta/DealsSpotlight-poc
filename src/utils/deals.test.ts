import {applyFilters} from "./deals.ts";
import {DealItem} from "../services/api/types.ts";

describe('applyFilters', () => {
    it ('should return the original deals array when no filters are applied', () => {
        const deals: DealItem[] = [
            {
                id: "deal-1",
                title: "Apple iPhone 13 128GB Midnight",
                formattedPrice: "€629.00",
                formattedPriceOriginal: "€899.00",
                price: 629,
                originalPrice: 899,
                currency: "EUR",
                percentOff: 0.30,
                refurbedScore: 86,
            },
            {
                id: "deal-2",
                title: "Apple iPhone 14 128GB Starlight",
                formattedPrice: "€749.00",
                formattedPriceOriginal: "€999.00",
                price: 749,
                originalPrice: 999,
                currency: "EUR",
                percentOff: 0.25,
                refurbedScore: 92,
            },
        ];
        const filters = { sortBy: 'Default', sortOrder: 'asc', filterByScore: null } as const;

        const result = applyFilters(deals, filters);
        expect(result).toEqual(deals);
    })

    it ('should filter deals by refurbed score', () => {
        const deals: DealItem[] = [
            {
                id: "deal-1",
                title: "Apple iPhone 13 128GB Midnight",
                formattedPrice: "€629.00",
                formattedPriceOriginal: "€899.00",
                price: 629,
                originalPrice: 899,
                currency: "EUR",
                percentOff: 0.30,

                refurbedScore: 86,
            },
            {
                id: "deal-2",
                title: "Apple iPhone 14 128GB Starlight",
                formattedPrice: "€749.00",
                formattedPriceOriginal: "€999.00",
                price: 749,
                originalPrice: 999,
                currency: "EUR",
                percentOff: 0.25,

                refurbedScore: 92,
            },
        ];
        const filters = { sortBy: 'Default', sortOrder: 'asc', filterByScore: 90 } as const;

        const result = applyFilters(deals, filters);
        expect(result).toEqual([deals[1]]);
    })

    it ('should filter deals by score even when sorting is applied', () => {
        const deals: DealItem[] = [
            {
                id: "deal-1",
                title: "Apple iPhone 13 128GB Midnight",
                formattedPrice: "€629.00",
                formattedPriceOriginal: "€899.00",
                price: 629,
                originalPrice: 899,
                currency: "EUR",
                percentOff: 0.30,

                refurbedScore: 86,
            },
            {
                id: "deal-2",
                title: "Apple iPhone 14 128GB Starlight",
                formattedPrice: "€749.00",
                formattedPriceOriginal: "€999.00",

                originalPrice: 999,
                currency: "EUR",
                percentOff: 0.25,

                price: 749,
                refurbedScore: 92,
            },
            {
                id: "deal-3",
                title: "Apple iPhone 14 128GB Starlight",
                formattedPrice: "€749.00",
                formattedPriceOriginal: "€999.00",
                originalPrice: 999,
                currency: "EUR",
                percentOff: 0.25,

                price: 1_749,
                refurbedScore: 99,
            },
        ];
        const filters = { sortBy: 'Price', sortOrder: 'asc', filterByScore: 90 } as const;

        const result = applyFilters(deals, filters);
        expect(result).toEqual([deals[1], deals[2]]);
    })
})