import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCart } from "@/context/CartContext";
import { useCreateOrder } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { formatRupiah } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ShoppingBag, Loader2, Copy, CheckCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Nama terlalu pendek"),
  customerEmail: z.string().email("Email tidak valid"),
  customerPhone: z.string().min(10, "Nomor telepon tidak valid"),
  customerAddress: z.string().optional().or(z.literal("")),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

const PAYMENT_METHODS = [
  { name: "Sea Bank", number: "901522271413" },
  { name: "Bank Jago", number: "506212437687" },
  { name: "ShopeePay", number: "081278487839" },
  { name: "GoPay", number: "082282512292" },
  { name: "Dana", number: "082364897057" },
];

function CopyableNumber({ label, number }: { label: string; number: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="flex items-center justify-between py-2 border-b last:border-0">
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-mono font-semibold text-sm">{number}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        className="ml-2 text-muted-foreground hover:text-primary transition-colors"
        title="Salin nomor"
      >
        {copied ? <CheckCheck className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  );
}

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const createOrder = useCreateOrder();

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      customerAddress: "",
    },
  });

  useEffect(() => {
    if (items.length === 0) {
      setLocation("/cart");
    }
  }, [items, setLocation]);

  const onSubmit = (data: CheckoutFormValues) => {
    createOrder.mutate({
      data: {
        ...data,
        items: items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
      },
    }, {
      onSuccess: (order) => {
        clearCart();
        toast({
          title: "Pesanan Berhasil Dibuat",
          description: "Segera lakukan pembayaran ke salah satu metode yang tersedia.",
        });
        setLocation(`/orders/${order.id}`);
      },
      onError: () => {
        toast({
          variant: "destructive",
          title: "Gagal membuat pesanan",
          description: "Silakan coba beberapa saat lagi.",
        });
      },
    });
  };

  if (items.length === 0) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-serif mb-8 border-b pb-4">Pesan & Bayar</h1>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card rounded-3xl p-6 md:p-8 shadow-sm border">
            <h2 className="text-xl font-bold mb-6">Data Pemesan</h2>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nama Lengkap</FormLabel>
                        <FormControl>
                          <Input placeholder="Budi Santoso" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="customerEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="budi@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="customerPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nomor HP / Nomor Tujuan Top Up</FormLabel>
                      <FormControl>
                        <Input placeholder="081234567890" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="customerAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Catatan (Opsional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Catatan tambahan untuk pesanan..."
                          className="min-h-[80px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  size="lg"
                  className="w-full text-lg h-14 rounded-xl hidden lg:flex"
                  disabled={createOrder.isPending}
                >
                  {createOrder.isPending ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  ) : (
                    <ShoppingBag className="mr-2 h-5 w-5" />
                  )}
                  Buat Pesanan
                </Button>
              </form>
            </Form>
          </div>

          {/* Payment Methods */}
          <div className="bg-card rounded-3xl p-6 md:p-8 shadow-sm border">
            <h2 className="text-xl font-bold mb-2">Metode Pembayaran</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Setelah memesan, lakukan transfer ke salah satu metode berikut (a/n <strong>Kacchan Store</strong>):
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Bank/E-wallet accounts */}
              <div className="space-y-1">
                {PAYMENT_METHODS.map((m) => (
                  <CopyableNumber key={m.name} label={m.name} number={m.number} />
                ))}
              </div>

              {/* QRIS */}
              <div className="flex flex-col items-center justify-start gap-3">
                <p className="text-sm font-semibold text-muted-foreground">Atau scan QRIS:</p>
                <img
                  src="/qris.png"
                  alt="QRIS KacchanStore"
                  className="w-48 h-auto rounded-xl border shadow-sm"
                />
                <p className="text-xs text-muted-foreground text-center">KACCHAN STORE, PULSA &amp; INTERNET</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-muted/50 rounded-3xl p-6 border sticky top-24">
          <h3 className="text-xl font-bold font-serif mb-6">Ringkasan Pesanan</h3>

          <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex justify-between items-center gap-4 border-b pb-4 last:border-0 last:pb-0"
              >
                <div className="flex gap-3 items-center">
                  <div className="relative">
                    <div className="w-12 h-12 bg-background rounded-lg border overflow-hidden flex-shrink-0">
                      {item.product.imageUrl ? (
                        <img
                          src={item.product.imageUrl}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : null}
                    </div>
                    <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-sm line-clamp-1">{item.product.name}</p>
                    <p className="text-xs text-muted-foreground">{formatRupiah(item.product.price)}</p>
                  </div>
                </div>
                <div className="font-medium text-sm">
                  {formatRupiah(item.product.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2 mb-6 border-t pt-4">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatRupiah(totalPrice)}</span>
            </div>
            <div className="flex justify-between font-bold text-xl border-t pt-4">
              <span>Total</span>
              <span className="text-primary">{formatRupiah(totalPrice)}</span>
            </div>
          </div>

          <Button
            onClick={form.handleSubmit(onSubmit)}
            size="lg"
            className="w-full text-lg h-14 rounded-xl lg:hidden"
            disabled={createOrder.isPending}
          >
            {createOrder.isPending ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <ShoppingBag className="mr-2 h-5 w-5" />
            )}
            Buat Pesanan
          </Button>
        </div>
      </div>
    </div>
  );
}
