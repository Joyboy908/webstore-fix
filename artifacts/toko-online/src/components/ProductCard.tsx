import { Link } from "wouter";
import { formatRupiah } from "@/lib/utils";
import type { Product } from "@workspace/api-client-react/src/generated/api.schemas";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link click
    addToCart(product);
    toast({
      title: "Ditambahkan ke keranjang",
      description: `${product.name} telah ditambahkan.`,
    });
  };

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="bg-card rounded-xl overflow-hidden border shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary/50 flex flex-col h-full">
        <div className="aspect-square w-full relative overflow-hidden bg-muted">
          {product.imageUrl ? (
            <img 
              src={product.imageUrl} 
              alt={product.name}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              No Image
            </div>
          )}
          {product.featured && (
            <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium">
              Terlaris
            </div>
          )}
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <div className="text-xs text-muted-foreground mb-1">{product.category}</div>
          <h3 className="font-semibold text-lg line-clamp-2 leading-tight mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
          <div className="mt-auto pt-2 flex items-center justify-between">
            <div className="font-bold text-primary">
              {formatRupiah(product.price)}
            </div>
            <Button size="icon" variant="secondary" className="rounded-full h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" onClick={handleAddToCart}>
              <ShoppingBag className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
