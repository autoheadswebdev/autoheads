"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Loader2 } from "lucide-react";
import { deleteVehicle } from "@/app/admin/(dashboard)/vehicles/[id]/actions";

export default function DeleteVehicleButton({ id, name }: { id: string; name: string }) {
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete ${name}? This cannot be undone.`)) return;

    setDeleting(true);
    try {
      const result = await deleteVehicle(id);
      if (result.error) {
        alert("Error deleting vehicle: " + result.error);
        setDeleting(false);
        return;
      }
      router.refresh();
    } catch (err: any) {
      alert("Error deleting vehicle: " + (err?.message || String(err)));
      setDeleting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={deleting}
      className="p-2 text-[#111111]/60 dark:text-white/60 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-50"
      aria-label={`Delete ${name}`}
    >
      {deleting ? <Loader2 size={16} className="animate-spin text-red-500" /> : <Trash2 size={16} />}
    </button>
  );
}

