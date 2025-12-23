export function Card({ title, price, brand, rating, images }) {
    return (
        <article className="flex flex-col bg-gray-900">
            <div href="#" aria-label="Te nulla oportere reprimique his dolorum">
                <img alt={title} className="object-cover w-full h-52 bg-gray-500"
                    src={images[0]} />
            </div>
            <div className="flex flex-col flex-1 p-6">
                <span aria-label="Te nulla oportere reprimique his dolorum"></span>
                <span className="text-xs tracking-wider uppercase hover:underline text-violet-400">Rating: {rating}/5</span>
                <h3 className="flex-1 py-2 text-lg font-semibold leading-snug">{brand}, {title}</h3>
                <p>
                    Qiymet: {
                        price > 500 ?
                            <span className="text-[red] font-bold">{price}</span> :
                            price
                    }
                </p>
            </div>
        </article>
    )
}
