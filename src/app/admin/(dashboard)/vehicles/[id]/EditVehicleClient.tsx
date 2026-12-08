"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateVehicle, deleteVehicle } from "./actions";
import { getSignedUploadUrls } from "../new/actions";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, Loader2, Trash2, Upload } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function EditVehicleClient({ vehicle }: { vehicle: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const initialGallery: string[] =
    vehicle.vehicle_images && vehicle.vehicle_images.length > 0
      ? [...vehicle.vehicle_images]
          .sort((a: any, b: any) => (a.display_order ?? 0) - (b.display_order ?? 0))
          .map((img: any) => img.image_url)
      : vehicle.featured_image
      ? [vehicle.featured_image]
      : [];

  const [existingImages, setExistingImages] = useState<string[]>(initialGallery);
  const [newImageFiles, setNewImageFiles] = useState<File[]>([]);
  const [newImagePreviews, setNewImagePreviews] = useState<string[]>([]);

  const handleNewImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setNewImageFiles((prev) => [...prev, ...files]);
      setNewImagePreviews((prev) => [...prev, ...files.map((f) => URL.createObjectURL(f))]);
    }
  };

  const removeExistingImage = (index: number) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removeNewImage = (index: number) => {
    setNewImageFiles((prev) => prev.filter((_, i) => i !== index));
    setNewImagePreviews((prev) => {
      URL.revokeObjectURL(prev[index]);
      return prev.filter((_, i) => i !== index);
    });
  };

  const [formData, setFormData] = useState({
    make: vehicle.make || "",
    model: vehicle.model || "",
    variant: vehicle.variant || "",
    year: vehicle.year || new Date().getFullYear(),
    price: vehicle.price || "",
    fuel_type: vehicle.fuel_type || "Petrol",
    transmission: vehicle.transmission || "Automatic",
    mileage: vehicle.mileage || "",
    status: vehicle.status || "Available",
    body_type: vehicle.body_type || "Sedan",
    exterior_color: vehicle.exterior_color || "",
    interior_color: vehicle.interior_color || "",
    engine_specs: vehicle.engine_specs || "",
    drive_type: vehicle.drive_type || "RWD",
    registration_year: vehicle.registration_year || "",
    ownership: vehicle.ownership || "1st Owner",
    registration_number: vehicle.registration_number || "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append('make', formData.make);
      data.append('model', formData.model);
      data.append('variant', formData.variant);
      data.append('year', String(formData.year));
      data.append('price', String(formData.price));
      data.append('mileage', String(formData.mileage));
      data.append('fuel_type', formData.fuel_type);
      data.append('transmission', formData.transmission);
      data.append('status', formData.status);
      data.append('body_type', formData.body_type);
      data.append('exterior_color', formData.exterior_color);
      data.append('interior_color', formData.interior_color);
      data.append('engine_specs', formData.engine_specs);
      data.append('drive_type', formData.drive_type);
      data.append('ownership', formData.ownership);
      data.append('registration_number', formData.registration_number);
      if (formData.registration_year) {
        data.append('registration_year', String(formData.registration_year));
      }

      // Upload any newly added images directly to Supabase Storage
      const uploadedNewUrls: string[] = [];
      if (newImageFiles.length > 0) {
        const signedRes = await getSignedUploadUrls(newImageFiles.map((f) => ({ name: f.name })));
        if (signedRes.error || !signedRes.urls) {
          throw new Error(signedRes.error || "Failed to prepare image uploads");
        }
        const supabase = createClient();
        for (let i = 0; i < newImageFiles.length; i++) {
          const file = newImageFiles[i];
          const { path, token, publicUrl } = signedRes.urls[i];
          const { error: uploadError } = await supabase.storage
            .from('vehicle-gallery')
            .uploadToSignedUrl(path, token, file);
          if (uploadError) {
            throw new Error(`Image upload failed (${file.name}): ${uploadError.message}`);
          }
          uploadedNewUrls.push(publicUrl);
        }
      }

      data.append('image_urls', JSON.stringify([...existingImages, ...uploadedNewUrls]));

      const result = await updateVehicle(vehicle.id, data);

      if (result.error) {
        throw new Error(result.error);
      }

      alert("Vehicle successfully updated!");
      router.push("/admin/vehicles");
      router.refresh();
    } catch (error: any) {
      alert("Error updating vehicle: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirm = window.confirm("Are you sure you want to permanently delete this vehicle? This will also delete all associated gallery images.");
    if (!confirm) return;

    setDeleting(true);
    try {
      const result = await deleteVehicle(vehicle.id);
      if (result.error) throw new Error(result.error);
      
      alert("Vehicle deleted successfully.");
      router.replace("/admin/vehicles");
    } catch (err: any) {
      alert("Error deleting vehicle: " + err.message);
      setDeleting(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div className="flex items-center gap-3 sm:gap-4">
          <Link href="/admin/vehicles" className="p-2 hover:bg-[#111111]/5 dark:hover:bg-white/5 rounded-lg transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center">
            <ArrowLeft size={20} className="text-[#111111] dark:text-white" />
          </Link>
          <h1 className="text-xl sm:text-2xl font-heading font-bold text-[#111111] dark:text-white">Edit Vehicle</h1>
        </div>
        <button 
          onClick={handleDelete}
          disabled={deleting}
          className="flex items-center gap-2 px-4 py-2.5 bg-red-500/10 text-red-600 hover:bg-red-500 hover:text-white transition-colors rounded-xl font-medium text-sm disabled:opacity-50 min-h-[44px]"
        >
          {deleting ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
          Delete
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
        
        {/* Vehicle Images */}
        <div className="bg-white dark:bg-[#131315] p-4 sm:p-6 rounded-2xl border border-[#111111]/10 dark:border-white/10 shadow-sm">
          <h2 className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#111111] dark:text-white mb-4">Vehicle Images</h2>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3 sm:gap-4">
              {existingImages.map((url, idx) => (
                <div key={`existing-${idx}`} className="w-32 sm:w-40 h-28 sm:h-32 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 relative overflow-hidden group">
                  <Image src={url} alt={`Vehicle ${idx + 1}`} fill sizes="160px" className="object-cover" />
                  <button
                    type="button"
                    onClick={() => removeExistingImage(idx)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity min-w-[28px] min-h-[28px] flex items-center justify-center shadow-md"
                    aria-label={`Remove photo ${idx + 1}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                  </button>
                  {idx === 0 && (
                    <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[9px] sm:text-[10px] uppercase font-bold text-center py-0.5 sm:py-1">
                      Featured
                    </div>
                  )}
                </div>
              ))}
              {newImagePreviews.map((preview, idx) => (
                <div key={`new-${idx}`} className="w-32 sm:w-40 h-28 sm:h-32 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#C8A45D]/40 relative overflow-hidden group">
                  <Image src={preview} alt={`New ${idx + 1}`} fill sizes="160px" className="object-cover" />
                  <button
                    type="button"
                    onClick={() => removeNewImage(idx)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity min-w-[28px] min-h-[28px] flex items-center justify-center shadow-md"
                    aria-label={`Remove new photo ${idx + 1}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                  </button>
                  {existingImages.length === 0 && idx === 0 && (
                    <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[9px] sm:text-[10px] uppercase font-bold text-center py-0.5 sm:py-1">
                      Featured
                    </div>
                  )}
                </div>
              ))}
              <div className="w-32 sm:w-40 h-28 sm:h-32 rounded-xl bg-[#111111]/5 dark:bg-white/5 border-2 border-dashed border-[#111111]/20 dark:border-white/20 relative flex items-center justify-center">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  id="edit-image-upload"
                  className="hidden"
                  onChange={handleNewImagesChange}
                />
                <label
                  htmlFor="edit-image-upload"
                  className="flex flex-col items-center justify-center w-full h-full cursor-pointer hover:bg-[#111111]/5 dark:hover:bg-white/5 transition-colors p-2 text-center"
                >
                  <Upload size={24} className="text-[#111111]/40 dark:text-white/40 mb-2" />
                  <span className="text-xs font-medium text-[#111111]/60 dark:text-white/60">Add Images</span>
                </label>
              </div>
            </div>
            <p className="text-xs text-[#111111]/50 dark:text-white/50">First image will be used as the featured image. Max 50MB per image.</p>
          </div>
        </div>

        {/* Basic Details */}
        <div className="bg-white dark:bg-[#131315] p-6 rounded-2xl border border-[#111111]/10 dark:border-white/10 shadow-sm">
          <h2 className="text-sm font-semibold tracking-widest uppercase text-[#111111] dark:text-white mb-4">Basic Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Make/Brand</label>
              <input required type="text" className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" placeholder="e.g. BMW" value={formData.make} onChange={e => setFormData({...formData, make: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Model</label>
              <input required type="text" className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" placeholder="e.g. 320d" value={formData.model} onChange={e => setFormData({...formData, model: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Variant</label>
              <input type="text" className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" placeholder="e.g. Luxury Line" value={formData.variant} onChange={e => setFormData({...formData, variant: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Year</label>
              <input required type="number" className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" value={formData.year} onChange={e => setFormData({...formData, year: Number(e.target.value)})} />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Price (₹)</label>
              <input required type="number" className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" placeholder="e.g. 4500000" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Mileage (KM)</label>
              <input required type="number" className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" placeholder="e.g. 25000" value={formData.mileage} onChange={e => setFormData({...formData, mileage: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Fuel Type</label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" value={formData.fuel_type} onChange={e => setFormData({...formData, fuel_type: e.target.value})}>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Transmission</label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" value={formData.transmission} onChange={e => setFormData({...formData, transmission: e.target.value})}>
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Status</label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                <option value="Available">Available</option>
                <option value="Arriving Soon">Arriving Soon</option>
                <option value="Booked">Booked</option>
                <option value="Sold">Sold</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Ownership</label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" value={formData.ownership} onChange={e => setFormData({...formData, ownership: e.target.value})}>
                <option value="1st Owner">1st Owner</option>
                <option value="2nd Owner">2nd Owner</option>
                <option value="3rd Owner">3rd Owner</option>
                <option value="4th+ Owner">4th+ Owner</option>
                <option value="Unregistered">Unregistered</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Registration</label>
              <input type="text" className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D] uppercase" placeholder="e.g. KL 01 AB 1234" value={formData.registration_number} onChange={e => setFormData({...formData, registration_number: e.target.value.toUpperCase()})} />
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="bg-white dark:bg-[#131315] p-6 rounded-2xl border border-[#111111]/10 dark:border-white/10 shadow-sm">
          <h2 className="text-sm font-semibold tracking-widest uppercase text-[#111111] dark:text-white mb-4">Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Body Type</label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" value={formData.body_type} onChange={e => setFormData({...formData, body_type: e.target.value})}>
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Hatchback">Hatchback</option>
                <option value="Coupe">Coupe</option>
                <option value="Convertible">Convertible</option>
                <option value="Wagon">Wagon</option>
                <option value="Truck">Truck</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Exterior Color</label>
              <input type="text" className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" placeholder="e.g. Obsidian Black" value={formData.exterior_color} onChange={e => setFormData({...formData, exterior_color: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Interior Color</label>
              <input type="text" className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" placeholder="e.g. Ivory White" value={formData.interior_color} onChange={e => setFormData({...formData, interior_color: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Engine Specs</label>
              <input type="text" className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" placeholder="e.g. 3.0L V6 Twin-Turbo" value={formData.engine_specs} onChange={e => setFormData({...formData, engine_specs: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Drive Type</label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" value={formData.drive_type} onChange={e => setFormData({...formData, drive_type: e.target.value})}>
                <option value="RWD">RWD</option>
                <option value="FWD">FWD</option>
                <option value="AWD">AWD</option>
                <option value="4WD">4WD</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111111]/70 dark:text-white/70 mb-1.5">Registration Year</label>
              <input type="number" className="w-full px-4 py-2.5 rounded-xl bg-[#111111]/5 dark:bg-white/5 border border-[#111111]/10 dark:border-white/10 text-sm focus:outline-none focus:border-[#C8A45D]" placeholder="e.g. 2026" value={formData.registration_year} onChange={e => setFormData({...formData, registration_year: e.target.value})} />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button 
            type="submit" 
            disabled={loading}
            className="flex items-center gap-2 bg-[#C8A45D] text-black px-8 py-3 rounded-xl font-semibold hover:bg-[#b8944d] transition-colors disabled:opacity-50"
          >
            {loading && <Loader2 size={18} className="animate-spin" />}
            {loading ? 'Saving Changes...' : 'Save Changes'}
          </button>
        </div>

      </form>
    </div>
  );
}
