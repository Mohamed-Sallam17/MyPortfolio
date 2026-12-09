"use client"
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";


gsap.registerPlugin(SplitText);

function useTextAnimations() {

const container = useRef<HTMLDivElement>(null);

useGSAP(()=>{
    const elementsSplit = container.current?.querySelectorAll('[data-split]');

    console.log(elementsSplit);
    

},{
    scope: container,
}
)

return container;

}

export default useTextAnimations
