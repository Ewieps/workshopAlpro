"use client"

import { useCategories } from "@/hooks/useCategories"
import type { Category } from "@/types/product"

import Link from "next/link"

export default function CategoriesPage() {
  const { data } = useCategories() 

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
    ">Categories</h1>

      <div className="
      grid
      grid-cols-2
      md:grid-cols-3
      lg:grid-cols-5
      gap-6
      ">
      {data?.map((c: string) => (
        <div key={c}
        className="
        bg-white
        p-4
        rounded-lg
        shadow-sm
        text-center
        text-lg
        font-medium
        text-(--primary)
        "
        >
          <Link href={`/products?category=${c}`}>
            {c}
          </Link>
        </div>
      ))}
      </div>

    </div>
  )
}