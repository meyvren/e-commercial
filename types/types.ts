
type marketplaceTitle = 'WB' | 'Ozon'

export interface Goods {
    id: number,
    code: string,
    title: string,
    price: number,
    marketplace: marketplaceTitle,
    commission: number,
    costPrice: number,
    remainder: number,
}
