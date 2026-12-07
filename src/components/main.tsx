'use client'

import { useState } from "react"
import { Goods } from "../../types/types"
import { motion } from "framer-motion"

interface MainProps {
    goods: Goods[]
}
export default function Main({ goods }: MainProps) {

    const [filter, setFilter] = useState('');

    return (

        <motion.div
            className="flex flex-1 justify-center items-center flex-col m-4 p-4 text-white sm:text-sm md:text-lg lg:text-xl xl:text-2xl font-bold font-mono w-full"
        >
            <div className="grid md:grid-cols-1 lg:grid-cols-2 p-4 gap-4 m-3 w-full">
                {
                    goods.map((item:Goods) => {
                        return (
                            <div 
                                key={item.id}
                                className={
                                    `relative flex justify-center items-center flex-col border border-white/30 rounded-2xl m-3 p-4 min-w-60 shadow-xl 
                                    
                                    ${item.marketplace === 'WB' 
                                        ? 'hover:border-purple-500/50' 
                                        : ''}
                                        ${item.marketplace === 'Y.Market'
                                        ? 'hover:border-red-500/50'
                                        : ''}
                                        ${item.marketplace === 'Ozon'
                                        ? 'hover:border-blue-500/50'
                                        : ''}
                                        ${item.marketplace === 'Dns'
                                        ? 'hover:border-orange-500/50'
                                        : ''}
                                    
                                    ${item.marketplace === 'WB' 
                                        ? 'hover:shadow-purple-500/50' 
                                        : ''}
                                        ${item.marketplace === 'Y.Market'
                                        ? 'hover:shadow-red-500/50'
                                        : ''}
                                        ${item.marketplace === 'Ozon'
                                        ? 'hover:shadow-blue-500/50'
                                        : ''}
                                        ${item.marketplace === 'Dns'
                                        ? 'hover:shadow-orange-500/50'
                                        : ''}`
                                }
                            >
                                {
                                    item.in_stock ? (<span className="absolute top-0 right-0 p-2 text-lg text-green-500 animate-pulse">В наличии</span>) : (<span className="absolute top-0 right-0 p-2 text-lg text-red-500 animate-pulse">Нет в наличии</span>)
                                }
                                <div className=" flex justify-start flex-col w-full p-2">
                                    <h1 className='border-b border-white/30 mb-2 mt-3'>
                                        {item.title}
                                    </h1>
                                    <p className={`
                                        ${item.marketplace === 'WB' 
                                        ? 'text-purple-400' 
                                        : ''}
                                        ${item.marketplace === 'Y.Market'
                                        ? 'text-red-500'
                                        : ''}
                                        ${item.marketplace === 'Ozon'
                                        ? 'text-blue-500'
                                        : ''}
                                        ${item.marketplace === 'Dns'
                                        ? 'text-orange-500'
                                        : ''}`}
                                    >
                                        {item.marketplace} <span><span className="text-white">/</span> {item.code}</span>
                                    </p>
                                </div>
                                
                                <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-3 p-2">
                                    <div className="flex flex-col gap-3">
                                        <span>Остаток: {item.remainder} шт</span>

                                        <span>Цена: {item.price} ₽/шт</span>

                                        <span>Комиссия: {item.commission}%</span>

                                        <span>Реклама: {item.ads_price} ₽/шт</span>

                                    </div>


                                    <div className="flex flex-col gap-3">
                                        <span>Недельный оборот: {item.remainder} ₽/шт</span>

                                        <span>Себестоимостьть: {item.remainder} ₽/шт</span>

                                        <span>Логистика: {item.remainder} ₽/шт</span>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </motion.div>

    )
}