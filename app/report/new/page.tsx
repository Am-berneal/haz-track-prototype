"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAgencies, submitNewReport } from "@/lib/apiClient";
import { Agency, HazardCategory } from "@/lib/types";

const CATEGORIES: { value: HazardCategory; label: string }[] = [
  { value: "missing_footpath", label: "Missing footpath" },
  { value: "blocked_crossing", label: "Blocked pedestrian crossing" },
  { value: "no_streetlight", label: "No working streetlight" },
  { value: "damaged_road", label: "Damaged road / pothole" },
  { value: "missing_signage", label: "Missing warning signage" },
];

// Routing here is a simple, explicit, illustrative rule (not a real agency
// integration — see README scope notes). A real deployment would look this
// up from each city's actual jurisdiction map.
function routeToAgency(category: HazardCategory, agencies: Agency[]): string {
  if (category === "blocked_crossing") return agencies.find((a) => a.id === "AG-TRAFFIC-1")!.id;
  if (category === "missing_signage" || category === "missing_footpath")
    return agencies.find((a) => a.id === "AG-PWD-1")!.id;
  return agencies.find((a) => a.id === "AG-BBMP-ENG-1")!.id;
}

export default function NewReportPage() {
  const router = useRouter();
  const [category, setCategory] = useState<HazardCategory>("missing_footpath");
  const [description, setDescription] = useState("");
  const [locationLabel, setLocationLabel] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<"idle" | "locating" | "done" | "error">("idle");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoFileName, setPhotoFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [agencies, setAgencies] = useState<Agency[]>([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
     
    getAgencies().then(setAgencies);
  }, []);

  function useMyLocation() {
    if (!("geolocation" in navigator)) {
      setGeoStatus("error");
      return;
    }
    setGeoStatus("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeoStatus("done");
      },
      () => setGeoStatus("error"),
      { timeout: 8000 }
    );
  }

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => setPhotoUrl(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!description.trim()) return setError("Describe the hazard.");
    if (!locationLabel.trim()) return setError("Add a location label (landmark, road name).");
    if (!photoUrl) return setError("Attach a photo of the hazard.");
    if (agencies.length === 0) return setError("Still loading agencies — try again in a moment.");

    setSubmitting(true);
    try {
      const report = await submitNewReport({
        category,
        description,
        locationLabel,
        lat: coords?.lat ?? 12.9716,
        lng: coords?.lng ?? 77.5946,
        photoUrl,
        agencyId: routeToAgency(category, agencies),
      });
      router.push(`/report/${report.id}`);
    } catch (err) {
      setSubmitting(false);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <main className="max-w-xl mx-auto px-4 py-8 w-full animate-fade-up">
      <div className="rounded-2xl bg-gradient-to-br from-maroon-700 to-maroon-800 px-6 py-5 mb-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-white mb-1">Report a hazard</h1>
        <p className="text-sm" style={{ color: "#f3d9e0" }}>
          This creates a trackable record routed to the responsible agency — the same shape iRAD
          already uses for post-crash black spots, just triggered before a crash instead of after.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 bg-white rounded-xl border border-neutral-200 p-6 shadow-sm">
        <div>
          <label className="block text-sm font-semibold mb-1 text-maroon-800">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as HazardCategory)}
            className="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm focus:border-maroon-500 focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1 text-maroon-800">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm focus:border-maroon-500 focus:outline-none"
            placeholder="What's wrong, and why is it dangerous?"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1 text-maroon-800">Location label</label>
          <input
            value={locationLabel}
            onChange={(e) => setLocationLabel(e.target.value)}
            className="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm focus:border-maroon-500 focus:outline-none"
            placeholder="Nearest landmark or road name"
          />
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={useMyLocation}
              className="text-xs px-3 py-1.5 border border-gold-500 text-gold-700 bg-gold-50 rounded-md hover:bg-gold-100 font-medium transition-transform hover:scale-105 active:scale-95"
            >
              Use my GPS location
            </button>
            <span className="text-xs text-neutral-500">
              {geoStatus === "locating" && "Locating…"}
              {geoStatus === "done" && coords && `Captured: ${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`}
              {geoStatus === "error" && "Couldn't get GPS — will use a default location (fine for this demo)."}
            </span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1 text-maroon-800">Photo</label>
          <div className="flex items-center gap-3">
            <label
              htmlFor="hazard-photo"
              className="cursor-pointer text-xs px-3 py-1.5 border border-gold-500 text-gold-700 bg-gold-50 rounded-md hover:bg-gold-100 font-medium"
            >
              Choose photo
            </label>
            <input
              id="hazard-photo"
              type="file"
              accept="image/*"
              onChange={handlePhoto}
              className="sr-only"
            />
            <span className="text-xs text-neutral-500">
              {photoFileName ?? "No photo chosen"}
            </span>
          </div>
          {photoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photoUrl} alt="Hazard preview" className="mt-2 rounded-md max-h-48 border border-maroon-200" />
          )}
        </div>

        {error && <p className="text-sm text-maroon-700 font-medium">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="px-5 py-2.5 bg-maroon-700 text-white rounded-md text-sm font-semibold hover:bg-maroon-800 shadow disabled:opacity-60 disabled:cursor-not-allowed transition-all hover:shadow-md active:scale-[0.99]"
        >
          {submitting ? "Submitting…" : "Submit report"}
        </button>
      </form>
    </main>
  );
}
