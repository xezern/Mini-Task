import { useEffect, useState } from "react"
import { getAllProducts } from "../../apis/apiServices";
import { SkeletonLoading } from "../../UI/Common/SkeletonLoading";
import { Card } from "./Card";
import { Button } from "../../UI/Common/Button";
import { Pagination } from "../../UI/Common/Pagination";

const initialFilter = {
    limit: 12,
    skip: 1,
}

export function CardList() {
    const [productData, setProductData] = useState({});
    const [isLoading, setIsLoading] = useState(true)
    const [isError, setIsError] = useState(false)
    const [filters, setFilters] = useState(initialFilter)
    const [search, setSeach] = useState('');
    const [sort, setSort] = useState('DESC');


    useEffect(() => {
        getAllProducts(
            filters.limit,
            filters.skip
        )
            .then(res => setProductData({
                ...res,
                products: res.products.sort((a, b) => b.price - a.price)
            }))
            .catch(e => setIsError(e))
            .finally(f => setIsLoading(false))
    }, [filters])


    function sortBy() {
        setProductData(prod => ({
            ...prod,
            products: sort === 'DESC' ? prod.products.sort((a, b) => a.price - b.price) :
                prod.products.sort((a, b) => b.price - a.price)
        }))

        setSort(s => s === 'DESC' ? 'ASC' : 'DESC')
    }

    function changePagination(page) {
        setFilters(filter => ({
            ...filter,
            skip: page
        }))
    }

    if (isError) return (
        <section className="py-6 sm:py-12 bg-gray-800 text-gray-100">
            <div className="container p-6 mx-auto space-y-8">
                XƏTA BAŞ VERDİ!
            </div>
        </section>
    )


    return (
        <section className="py-6 sm:py-12 bg-gray-800 text-gray-100">
            <div className="mx-auto max-w-[500px]">
                <fieldset className="w-full space-y-1 text-gray-100">
                    <label htmlFor="Search" className="hidden">Search</label>
                    <div className="relative w-full">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-2">
                            <button type="button" title="search" className="p-1 focus:outline-none focus:ring">
                                <svg fill="currentColor" viewBox="0 0 512 512" className="w-4 h-4 text-gray-100">
                                    <path d="M479.6,399.716l-81.084-81.084-62.368-25.767A175.014,175.014,0,0,0,368,192c0-97.047-78.953-176-176-176S16,94.953,16,192,94.953,368,192,368a175.034,175.034,0,0,0,101.619-32.377l25.7,62.2L400.4,478.911a56,56,0,1,0,79.2-79.195ZM48,192c0-79.4,64.6-144,144-144s144,64.6,144,144S271.4,336,192,336,48,271.4,48,192ZM456.971,456.284a24.028,24.028,0,0,1-33.942,0l-76.572-76.572-23.894-57.835L380.4,345.771l76.573,76.572A24.028,24.028,0,0,1,456.971,456.284Z"></path>
                                </svg>
                            </button>
                        </span>
                        <input
                            onChange={(e) => setSeach(e.target.value)}
                            type="search" name="Search" placeholder="Search..." className=" py-2 !w-full pl-10 text-sm rounded-md sm:w-auto focus:outline-none bg-gray-800 text-gray-100 focus:bg-gray-900 focus:border-violet-400" />
                    </div>
                </fieldset>
            </div>

            <div>
                <Button title='ASC/DESC' click={sortBy} />

                İndiki siralama varianti: {sort}
            </div>

            <div className="container p-6 mx-auto space-y-8">
                <div className="space-y-2 text-center">
                    <h2 className="text-3xl font-bold">Partem reprimique an pro</h2>
                    <p className="font-serif text-sm text-gray-400">Qualisque erroribus usu at, duo te agam soluta mucius.</p>
                </div>
                <div className="grid grid-cols-1 gap-x-4 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
                    {
                        isLoading ? Array(12).fill('')
                            .map((_, index) => <SkeletonLoading key={index} />) :

                            productData?.products
                                .filter(prod => prod.title.toLocaleLowerCase('tr-Az').includes(search.toLocaleLowerCase('tr-Az')))
                                .map(product => (
                                    <Card key={product.id}  {...product} />
                                ))
                    }
                </div>
            </div>

            <div className="text-center">
                {
                    Object.entries(productData).length > 0 &&
                    <Pagination pageSize={productData.total / productData.limit} click={changePagination} />
                }
            </div>
        </section>
    )
}
