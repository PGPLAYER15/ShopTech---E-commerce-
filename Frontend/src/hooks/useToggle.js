import { useState , useCallback } from "react";

export function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue);

    const toggle = useCallback((newValue) =>{
        if(typeof(newValue) === "boolean"){
            setValue(newValue)
        }else{
            setValue((prev)=> !prev)
        }
    },[])

    return [value, toggle, setValue];
}
