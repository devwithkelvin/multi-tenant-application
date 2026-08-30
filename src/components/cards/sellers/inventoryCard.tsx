interface inventoryItem{
id:string,
title:string,
description:string,
price:number,
currency?:string,
category:string,
condition:string,
status:string,
sellerId:string,

}
export default function InventoryCard({allItems}:any){
    const sanitizedProducts:inventoryItem[]=allItems
    return(
     <div>
       {sanitizedProducts.map((item:inventoryItem)=>(
        <div key={item.id} className="p-6">
            <p>{item.title}</p>
            <p>{item.category}</p>
            <p>{item.description}</p>
            <p>{item.status}</p>

        </div>
       ))}
     </div>
    )

}