
type marketplaceTitle = 'WB' | 'Ozon' | 'Y.Market' | 'Dns'

export interface Goods {
    id: number,
    code: string,
    title: string,
    price: number,
    marketplace: marketplaceTitle,
    commission: number,
    costPrice: number,
    remainder: number,
    ads_price: number,
    in_stock: boolean,
}
