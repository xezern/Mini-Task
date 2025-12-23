export function Button({ title, click }) {
    return (
        <button

            onClick={click}
            type="button"
            className="px-8 py-3 font-semibold rounded-full dark:bg-gray-800 dark:text-gray-100"
        >{title}</button>
    )
}
