import { Button } from "./Button"
import { InputBox } from "./InputBox"

export interface glassCardProps{
    title:string,
    descp:string,
    buttonText?:string,
    inputText?:string,
    inputText2?:string,
    footer?:string,
}


export const GlassCard=(props:glassCardProps)=>{
    return(
        <div className="w-96 h-120 bg-gray-500/50 backdrop-blur-sm  flex flex-col items-center justify-around rounded-xl border-2 border-t-white-500 border-b-blue-300 border-r-blue-500 p-3 shadow-lg ">
            <div className="grid grid-rows-3 mt-4 mr-32 gap-2">
            <div className="row-span-2 text-3xl font-semibold">{props.title}</div>
            <div className=" row-span-1 text-xs">{props.descp}</div>
            </div>

            {/* username and password field ie mid section */}

            <div className="grid grid-rows-2 gap-2 ">
                <div className="row-span-1"><InputBox placeholderText={props.inputText as string}></InputBox></div>
                <div className="row-span-1"><InputBox placeholderText={props.inputText2 as string}></InputBox></div>
            </div>


            {/* button section */}

          <Button text="Login"></Button>

          {/* footer */}
          <div className="text-xs">
            <p>dont have an acc <a href="">Signup</a></p>
          </div>


        </div>
    )
}