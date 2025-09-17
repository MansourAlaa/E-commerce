"use client"; 

import { useState } from "react";
import SingelProducts from "../SingelProducts/SingelProducts";

interface Product {
  id: string;
  title: string;
  imageCover: string;
  price: number;
  ratingsAverage: number;
  category: {
    name: string;
    id: string;
  };
}

export default function ProductsList({ products }: { products: Product[] }) {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="mb-5 flex justify-center">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-[60%] border p-2 rounded"
        />
      </div>

      <div className="flex flex-wrap">
        {filteredProducts.map((product) => (
          <SingelProducts key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}

