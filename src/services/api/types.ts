
// todo: use apollo or
export type DealItem = {
    id: string; // deal Id
    title: string; // type of the deals

    formattedPrice: string // formatted price string, e.g. "$199.99"
    formattedPriceOriginal: string // original price in cents, e.g. $300

    price: number // price in the currency unit, e.g. 199.99
    originalPrice: number; // original price in the currency unit, e.g. 300

    currency: string; // currency code, e.g. "USD"

    percentOff: number; // 0 - 1, double
    refurbedScore: number; // 1 - 100, integer
}

export type DealDetailed = DealItem & {
    description: string; // short description of the deal
    category: string; // category of the deal
}