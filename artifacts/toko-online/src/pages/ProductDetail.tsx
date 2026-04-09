import { useParams } from "wouter";
import { useGetProduct, getGetProductQueryKey } from "@workspace/api-client-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { ShoppingBag, ChevronLeft, Minus, Plus } from "lucide-react";
import { formatRupiah } from "@/lib/utils";
import { Link } from "wouter";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const productId = parseInt(id, 10);
  const { data: product, isLoading, isError } = useGetProduct(productId, {
    query: { enabled: !!productId, queryKey: getGetProductQueryKey(productId) }
  });
  
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 animate-pulse">
        <div className="h-8 w-24 bg-muted rounded mb-8" />
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <div className="aspect-square bg-muted rounded-2xl" />
          <div className="space-y-4">
            <div className="h-8 bg-muted rounded w-1/4" />
            <div className="h-12 bg-muted rounded w-3/4" />
            <div className="h-8 bg-muted rounded w-1/3" />
            <div className="h-32 bg-muted rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Produk tidak ditemukan</h2>
        <Link href="/">
          <Button>Kembali ke Beranda</Button>
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Ditambahkan ke keranjang",
      description: `${quantity}x ${product.name} telah ditambahkan.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ChevronLeft className="h-4 w-4 mr-1" />
        Kembali belanja
      </Link>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
        {/* Product Image */}
        <div className="aspect-square bg-muted rounded-3xl overflow-hidden relative border shadow-sm">
          {product.imageUrl ? (
            <img 
              src={product.imageUrl} 
              alt={product.name}
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              No Image
            </div>
          )}
          {product.featured && (
            <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full font-medium shadow-md text-sm">
              Terlaris
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-2 text-sm font-medium text-primary bg-primary/10 inline-flex px-3 py-1 rounded-full w-fit">
            {product.category}
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif leading-tight mb-4">
            {product.name}
          </h1>
          
          <div className="text-3xl font-bold text-primary mb-6">
            {formatRupiah(product.price)}
          </div>
          
          <div className="prose prose-orange max-w-none text-muted-foreground mb-8">
            <p className="whitespace-pre-line">{product.description}</p>
          </div>

          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">Stok: <span className={product.stock > 0 ? "text-green-600" : "text-destructive"}>{product.stock > 0 ? `${product.stock} tersedia` : "Habis"}</span></span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center border rounded-lg h-12 w-32 bg-card">
                <button 
                  className="w-10 h-full flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-50"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  disabled={quantity <= 1 || product.stock === 0}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <div className="flex-1 text-center font-medium">
                  {quantity}
                </div>
                <button 
                  className="w-10 h-full flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-50"
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock || product.stock === 0}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              
              <Button 
                size="lg" 
                className="flex-1 h-12 text-lg rounded-xl shadow-md hover:shadow-lg transition-all"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                {product.stock === 0 ? "Stok Habis" : "Masukkan Keranjang"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
