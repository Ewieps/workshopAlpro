"use client"

import { useCart } from "@/context/CartContext"

export default function CartPage() {
  const { items, removeItem } = useCart()

  return (
    <div>
      <h1 className="
      text-2xl 
      font-bold
      mb-10
      bg-gray-50
        p-4
        rounded-lg
        shadow-sm
        text-lg
        font-medium
        text-(--primary)
      ">Cart</h1>
        <div className ="space-y-4">
          {items.map((item,index) => (
            <div 
            key={`${item.id}-${index}`} 
            className="
            flex 
            justify-between 
            border 
            p-4 
            mt-2
            rounded-lg
            shadow-sm
            bg-white

            "
            >
              <div>{item.title}</div>

              <button onClick={() => removeItem(index)}>Remove</button>
            </div>
          ))}
        </div>
      </div>
  )
}