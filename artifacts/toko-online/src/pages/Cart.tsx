import { useCart } from "@/context/CartContext";
import { formatRupiah } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="h-12 w-12 text-primary" />
        </div>
        <h2 className="text-3xl font-serif font-bold mb-4">Keranjang Kosong</h2>
        <p className="text-muted-foreground mb-8 max-w-md">
          Sepertinya kamu belum memilih barang apapun. Yuk, jelajahi toko kami dan temukan barang impianmu!
        </p>
        <Link href="/">
          <Button size="lg" className="rounded-xl px-8">Mulai Belanja</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-serif mb-8 border-b pb-4">Keranjang Belanja ({totalItems})</h1>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.product.id} className="flex gap-4 p-4 border rounded-2xl bg-card shadow-sm">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-muted rounded-xl overflow-hidden flex-shrink-0">
                {item.product.imageUrl ? (
                  <img 
                    src={item.product.imageUrl} 
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">No Image</div>
                )}
              </div>
              
              <div className="flex flex-col flex-grow py-1">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="font-semibold text-lg line-clamp-1">{item.product.name}</h3>
                    <p className="text-muted-foreground text-sm">{item.product.category}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors p-2 -m-2"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="mt-auto flex items-end justify-between">
                  <div className="font-bold text-primary">
                    {formatRupiah(item.product.price)}
                  </div>
                  
                  <div className="flex items-center border rounded-lg h-9 w-28 bg-background">
                    <button 
                      className="w-8 h-full flex items-center justify-center text-muted-foreground hover:text-foreground"
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <div className="flex-1 text-center font-medium text-sm">
                      {item.quantity}
                    </div>
                    <button 
                      className="w-8 h-full flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-50"
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stock}
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-primary/5 rounded-3xl p-6 border border-primary/20 sticky top-24">
          <h3 className="text-xl font-bold font-serif mb-6">Ringkasan Belanja</h3>
          
          <div className="space-y-4 mb-6">
            <div className="flex justify-between text-muted-foreground">
              <span>Total Harga ({totalItems} barang)</span>
              <span>{formatRupiah(totalPrice)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-4">
              <span>Total Belanja</span>
              <span className="text-primary">{formatRupiah(totalPrice)}</span>
            </div>
          </div>
          
          <Link href="/checkout" className="block w-full">
            <Button size="lg" className="w-full text-lg h-14 rounded-xl shadow-md">
              Beli Sekarang
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
