"use client"

import { useProducts } from "@/hooks/useProducts"
import { ProductCard } from "@/components/product/ProductCard"
import { ProductCardSkeleton } from "@/components/product/ProductCardSkeleton"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"

function Loader() 
{
  const {data, isLoading} = useProducts()
  const srcParams = useSearchParams()
  const category = srcParams?.get("category")
  const filter = category && data ? data.filter((p) => p.category === category) : data

  if (isLoading)
    return (
      <div
        className="
        grid
        grid-cols-2
        md:grid-cols-3
        lg:grid-cols-5
        gap-6
        "
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    )

  return (
    <div
      className="
      grid
      grid-cols-2
      md:grid-cols-3
      lg:grid-cols-5
      gap-6
      "
    >
      {filter?.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback=
    {
      <div
        className="
        grid
        grid-cols-2
        md:grid-cols-3
        lg:grid-cols-5
        gap-6
        "
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    }>
      <Loader />
    </Suspense>
  )
    }