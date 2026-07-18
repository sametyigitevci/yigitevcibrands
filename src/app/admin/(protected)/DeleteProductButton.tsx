"use client";

import { useState, useTransition } from "react";
import { deleteProduct } from "./urun/actions";

export default function DeleteProductButton({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const [pending, startTransition] = useTransition();
  const [confirming, setConfirming] = useState(false);

  if (confirming) {
    return (
      <div className="flex items-center gap-2 text-xs">
        <span className="text-cream/60">Silinsin mi?</span>
        <button
          disabled={pending}
          onClick={() => startTransition(async () => { await deleteProduct(productId); })}
          className="text-red-400 hover:text-red-300"
        >
          Evet
        </button>
        <button onClick={() => setConfirming(false)} className="text-cream/50 hover:text-cream">
          Vazgeç
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      aria-label={`${productName} ürününü sil`}
      className="text-xs uppercase tracking-wider text-cream/40 hover:text-red-400"
    >
      Sil
    </button>
  );
}
