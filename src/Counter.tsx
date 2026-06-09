import './Counter.css'
import {useState} from "react";
import {Button} from "./Button.tsx";

export const Counter = () => {

    const [value, setValue] = useState(0);
    const increment = () => {
        if (value < 5) {
            setValue(value + 1);
        }
    }

    const reset = () => {
      setValue(0);
    }


    return <div>
        <div className="styleDiv main">
            <div className={value === 5 ? "styleDiv screen max" : "styleDiv screen"}>
                {value}
            </div>
            <div className="styleDiv btn">
                <Button name="INC" className={value < 5 ? "Button" : "Button disable"} onClick={increment} disabled={value === 5}/>
                <Button name="RESET" className={value === 0 ? "Button disable" : "Button"} onClick={reset} disabled={value === 0}/>
            </div>
        </div>

    </div>
}