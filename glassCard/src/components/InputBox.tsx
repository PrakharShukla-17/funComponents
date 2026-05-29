export interface InputBoxProps{
        placeholderText:string,
        emoji?:string
}


export const InputBox=(props:InputBoxProps)=>{
    return(
        <div className="w-72 h-12 border-1 border-white-200 p-3 rounded-xl">
            <input className="h-full w-full outline-none" placeholder={props.placeholderText} type="text" />
        </div>
    )
}