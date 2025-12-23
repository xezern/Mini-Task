export function Pagination({ pageSize, click }) {
    console.log(Math.floor(pageSize));

    return (
        <div className="flex justify-center space-x-1 text-gray-100">
            {
                Array(Math.floor(pageSize)).fill('').map((_, i) => <button key={i} onClick={() => click(i + 1)} type="button" title="Page 1" className="inline-flex items-center justify-center w-8 h-8 text-sm font-semibold border rounded shadow-md bg-gray-900 text-violet-400 border-violet-400">{i + 1}</button>
                )
            }
        </div>)
}
