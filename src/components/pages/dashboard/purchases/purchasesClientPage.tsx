"use client"
import { useEffect } from "react"
export default function PurchasesClientPage({orderedProducts}:any){
   useEffect(()=>{
    console.log(orderedProducts)
   },[])
    return(
        <div>
<p>Purchases client page</p>
        </div>
    )
}