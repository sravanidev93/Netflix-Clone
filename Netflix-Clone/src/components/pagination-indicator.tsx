
type pageIndicatorProps={
    pagesCount:number;
    currentPage:number;
    className:string;

}
export default function PaginationIndicator({pagesCount,currentPage,className}:pageIndicatorProps){
    return (
        <ul className={`flex justify-end items-center gap-1 ${className}`}>
            {
                Array.from({length:pagesCount}).map((_,index)=>(
                    <li key={index} className={`w-6 h-1 transition-colors duration-300 ${currentPage===index?"bg-white":"bg-gray-600"}`}/>
                ))
            }
        </ul>
    )
}