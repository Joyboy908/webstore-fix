import { useState } from "react";
import { useGetProducts, useGetFeaturedProducts, useGetProductCategories } from "@workspace/api-client-react";
import { ProductCard } from "@/components/ProductCard";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | undefined>(undefined);

  const { data: categories, isLoading: isLoadingCategories } = useGetProductCategories();
  const { data: featuredProducts, isLoading: isLoadingFeatured } = useGetFeaturedProducts();
  const { data: products, isLoading: isLoadingProducts } = useGetProducts(
    { search: search || undefined, category },
    { query: { keepPreviousData: true } }
  );

  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      {/* Hero Section */}
      <section className="bg-primary/10 rounded-3xl p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 border border-primary/20">
        <div className="space-y-4 max-w-xl">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground bg-primary inline-block px-4 py-2 rounded-lg transform -rotate-1">
            KacchanStore
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Top Up Pulsa & Internet Termurah!
          </h2>
          <p className="text-muted-foreground text-lg">
            Isi ulang pulsa, kuota internet, voucher game, dan layanan digital favoritmu. Proses cepat, harga bersahabat.
          </p>
        </div>
      </section>

      {/* Featured Products */}
      {!search && !category && featuredProducts && featuredProducts.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold font-serif border-b pb-2 inline-block border-primary">Top Up Terlaris</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* All Products & Filters */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <h2 className="text-2xl font-bold font-serif">Semua Layanan</h2>
          
          <div className="flex w-full md:w-auto items-center gap-2">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Cari layanan top up..."
                className="pl-9 bg-card"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 gap-2 hide-scrollbar">
          <Button
            variant={!category ? "default" : "outline"}
            className="rounded-full whitespace-nowrap"
            onClick={() => setCategory(undefined)}
          >
            Semua
          </Button>
          {categories?.map((cat) => (
            <Button
              key={cat}
              variant={category === cat ? "default" : "outline"}
              className="rounded-full whitespace-nowrap"
              onClick={() => setCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Product Grid */}
        {isLoadingProducts ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
              <div key={i} className="animate-pulse bg-muted rounded-xl aspect-[3/4]" />
            ))}
          </div>
        ) : products?.length ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-muted/30 rounded-2xl border border-dashed">
            <h3 className="text-lg font-semibold mb-2">Tidak ada layanan ditemukan</h3>
            <p className="text-muted-foreground">Coba ubah kata kunci atau kategori pencarian.</p>
          </div>
        )}
      </section>
    </div>
  );
}
