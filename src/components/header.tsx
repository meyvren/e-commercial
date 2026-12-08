import { goods } from "../../data/test_data"
import { Goods } from "../../types/types"

interface HeaderProps {
    goods: Goods[];
}
export default function Header({ goods }: HeaderProps) {

    const totalRevenue = goods.reduce((sum, item) => sum + item.price * item.total_sales, 0);

    return (
        <div className="flex items-center m-4 p-4 gap-4 text-white sm:text-sm md:text-lg lg:text-xl xl:text-2xl font-bold font-mono w-full">
            <span>Общая сумма продаж: {totalRevenue}</span>
        </div>
    )
}