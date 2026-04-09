import { useParams, Link } from "wouter";
import { useGetOrder, getGetOrderQueryKey } from "@workspace/api-client-react";
import { formatRupiah } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Package, Phone, CreditCard, QrCode, Copy, CheckCheck } from "lucide-react";
import { useState } from "react";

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

export default function OrderConfirmation() {
  const { id } = useParams<{ id: string }>();
  const orderId = parseInt(id, 10);

  const { data: order, isLoading, isError } = useGetOrder(orderId, {
    query: { enabled: !!orderId, queryKey: getGetOrderQueryKey(orderId) },
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="animate-pulse flex flex-col items-center w-full max-w-md">
          <div className="w-20 h-20 bg-muted rounded-full mb-6" />
          <div className="h-8 bg-muted rounded w-3/4 mb-4" />
          <div className="h-4 bg-muted rounded w-1/2 mb-12" />
          <div className="w-full h-40 bg-muted rounded-2xl" />
        </div>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Pesanan tidak ditemukan</h2>
        <Link href="/">
          <Button>Kembali ke Beranda</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h1 className="text-3xl font-bold font-serif mb-2">
          Pesanan Diterima, {order.customerName}!
        </h1>
        <p className="text-muted-foreground text-lg">
          Segera lakukan pembayaran agar pesanan diproses dengan cepat.
        </p>
      </div>

      {/* Order Header */}
      <div className="bg-card border rounded-3xl overflow-hidden shadow-sm mb-6">
        <div className="bg-muted/50 p-6 border-b flex flex-wrap gap-4 justify-between items-center">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Nomor Pesanan</p>
            <p className="font-mono font-bold text-lg">
              #ORD-{order.id.toString().padStart(5, "0")}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Status</p>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-amber-100 text-amber-700 font-medium text-sm">
              Menunggu Pembayaran
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Tanggal</p>
            <p className="font-medium">
              {new Date(order.createdAt).toLocaleDateString("id-ID", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-8">
          {/* Order Items */}
          <div>
            <h3 className="font-bold flex items-center gap-2 mb-4 border-b pb-2">
              <Package className="h-5 w-5 text-primary" /> Rincian Pesanan
            </h3>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between items-center py-2">
                  <div className="flex flex-col">
                    <span className="font-medium">{item.productName}</span>
                    <span className="text-sm text-muted-foreground">
                      {item.quantity} x {formatRupiah(item.price)}
                    </span>
                  </div>
                  <span className="font-medium text-primary">
                    {formatRupiah(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Info */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold flex items-center gap-2 mb-4 border-b pb-2">
                <Phone className="h-5 w-5 text-primary" /> Info Pemesan
              </h3>
              <div className="space-y-1 text-sm">
                <p className="font-medium">{order.customerName}</p>
                <p className="text-muted-foreground">{order.customerEmail}</p>
                {order.customerPhone && (
                  <p className="text-muted-foreground font-mono">{order.customerPhone}</p>
                )}
                {order.customerAddress && (
                  <p className="text-muted-foreground mt-1 italic">{order.customerAddress}</p>
                )}
              </div>
            </div>

            {/* Payment Total */}
            <div>
              <h3 className="font-bold flex items-center gap-2 mb-4 border-b pb-2">
                <CreditCard className="h-5 w-5 text-primary" /> Total Pembayaran
              </h3>
              <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 text-center">
                <p className="text-sm text-muted-foreground mb-1">Transfer sebesar</p>
                <p className="text-3xl font-bold text-primary">{formatRupiah(order.total)}</p>
                <p className="text-xs text-muted-foreground mt-2">a/n Kacchan Store</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-card border rounded-3xl overflow-hidden shadow-sm mb-8">
        <div className="bg-primary p-4 text-primary-foreground text-center">
          <h2 className="font-bold text-lg flex items-center justify-center gap-2">
            <QrCode className="h-5 w-5" /> Cara Pembayaran
          </h2>
          <p className="text-sm opacity-80 mt-1">
            Transfer ke salah satu metode di bawah ini (a/n <strong>Kacchan Store</strong>)
          </p>
        </div>

        <div className="p-6 md:p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Account Numbers */}
            <div>
              <p className="text-sm font-semibold text-muted-foreground mb-3">
                Transfer Bank / E-Wallet:
              </p>
              <div>
                {PAYMENT_METHODS.map((m) => (
                  <CopyableNumber key={m.name} label={m.name} number={m.number} />
                ))}
              </div>
            </div>

            {/* QRIS */}
            <div className="flex flex-col items-center gap-3">
              <p className="text-sm font-semibold text-muted-foreground">Atau scan QRIS:</p>
              <img
                src="/qris.png"
                alt="QRIS KacchanStore"
                className="w-52 h-auto rounded-xl border shadow-md"
              />
              <p className="text-xs text-muted-foreground text-center">
                KACCHAN STORE, PULSA &amp; INTERNET
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
            <strong>Penting:</strong> Setelah transfer, konfirmasi pembayaran via WhatsApp atau DM
            kami dengan menyertakan bukti transfer dan nomor pesanan{" "}
            <strong>#ORD-{order.id.toString().padStart(5, "0")}</strong>.
          </div>
        </div>
      </div>

      <div className="text-center">
        <Link href="/">
          <Button size="lg" className="rounded-xl px-8 shadow-sm">
            Lanjut Top Up
          </Button>
        </Link>
      </div>
    </div>
  );
}
