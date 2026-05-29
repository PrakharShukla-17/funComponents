export interface ButtonProps{
        text:string
}


export const Button=(props:ButtonProps)=>{
    return(
        <div className="w-72 h-12 border-1 border-white-200 rounded-xl cursor-pointer">
            <button className="h-full w-full bg-[#0C6390] font-semibold rounded-xl cursor-pointer" > {props.text}</button>
        </div>
    )
}