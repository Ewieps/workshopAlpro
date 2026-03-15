import Link from "next/link"

export default function HomePage() {
  return (
    <div>
      <h1 className="text-3xl text-white font-bold">Welcome to AlproShop</h1>

      <Link href="/products" className="underline text-white">
        Browse Products
      </Link>

      <Link href="/categories" className="underline text-white ml-4">
        Browse Categories
      </Link>

      <Link href="/cart" className="underline text-white ml-4">
        View Cart
      </Link>
    </div>
  )
}