"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { getOrCreateReporterId } from "@/lib/anonId";
import { submitNearMiss } from "@/lib/apiClient";
import { NearMissManeuver, NearMissVehicleType } from "@/lib/types";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { TranslationKey } from "@/lib/i18n/translations";

const MANEUVERS: { value: NearMissManeuver; labelKey: TranslationKey }[] = [
  { value: "unsafe_overtake", labelKey: "nearMissManeuverCloseOvertake" },
  { value: "no_space_at_junction", labelKey: "nearMissManeuverNoSpace" },
  { value: "ran_crossing", labelKey: "nearMissManeuverRanCrossing" },
  { value: "other", labelKey: "nearMissManeuverOther" },
];

const VEHICLES: { value: NearMissVehicleType; labelKey: TranslationKey }[] = [
  { value: "two_wheeler", labelKey: "nearMissVehicleTwoWheeler" },
  { value: "car", labelKey: "nearMissVehicleCar" },
  { value: "bus", labelKey: "nearMissVehicleBus" },
  { value: "truck", labelKey: "nearMissVehicleTruck" },
  { value: "auto_rickshaw", labelKey: "nearMissVehicleAuto" },
  { value: "unknown", labelKey: "nearMissVehicleUnknown" },
];

export default function NearMissPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [maneuver, setManeuver] = useState<NearMissManeuver | null>(null);
  const [otherDescription, setOtherDescription] = useState("");
  const [vehicleType, setVehicleType] = useState<NearMissVehicleType | null>(null);
  const [locationLabel, setLocationLabel] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<"idle" | "locating" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!("geolocation" in navigator)) return;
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!maneuver) return setError(t("nearMissManeuverType"));
    if (maneuver === "other" && !otherDescription.trim()) return setError(t("nearMissOtherDescription"));
    if (!locationLabel.trim()) return setError("Add a location label (landmark, road name).");

    setSubmitting(true);
    try {
      await submitNearMiss({
        maneuver,
        otherDescription: maneuver === "other" ? otherDescription : undefined,
        vehicleType: vehicleType ?? undefined,
        locationLabel,
        lat: coords?.lat ?? 12.9634,
        lng: coords?.lng ?? 77.6033,
        reporterId: getOrCreateReporterId(),
      });
      router.push("/my-reports");
    } catch (err) {
      setSubmitting(false);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <main className="max-w-xl mx-auto px-4 py-8 w-full animate-fade-up">
      <div className="rounded-2xl bg-gradient-to-br from-sky-800 to-sky-900 px-6 py-5 mb-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-white mb-1">{t("nearMissHeading")}</h1>
        <p className="text-sm text-sky-100">{t("nearMissIntro")}</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 bg-white rounded-xl border border-neutral-200 p-6 shadow-sm"
      >
        <div>
          <label className="block text-sm font-semibold mb-2 text-maroon-800">
            {t("nearMissManeuverType")}
          </label>
          <div className="space-y-2">
            {MANEUVERS.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => setManeuver(m.value)}
                className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all duration-150 ${
                  maneuver === m.value
                    ? "border-sky-700 bg-sky-50 text-sky-900 shadow-sm scale-[1.01]"
                    : "border-neutral-200 hover:border-sky-300 hover:bg-sky-50/40"
                }`}
              >
                {t(m.labelKey)}
              </button>
            ))}
          </div>
          {maneuver === "other" && (
            <motion.input
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ duration: 0.2 }}
              value={otherDescription}
              onChange={(e) => setOtherDescription(e.target.value)}
              className="mt-2 w-full border border-neutral-300 rounded-md px-3 py-2 text-sm focus:border-sky-500 focus:outline-none"
              placeholder={t("nearMissOtherDescription")}
            />
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-maroon-800">
            {t("nearMissOtherVehicleType")}
          </label>
          <div className="flex flex-wrap gap-2">
            {VEHICLES.map((v) => (
              <button
                key={v.value}
                type="button"
                onClick={() => setVehicleType(vehicleType === v.value ? null : v.value)}
                className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all duration-150 hover:scale-105 active:scale-95 ${
                  vehicleType === v.value
                    ? "bg-sky-800 text-white border-sky-800"
                    : "bg-white text-neutral-600 border-neutral-300 hover:border-sky-400"
                }`}
              >
                {t(v.labelKey)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1 text-maroon-800">
            {t("formLocationLabel")}
          </label>
          <input
            value={locationLabel}
            onChange={(e) => setLocationLabel(e.target.value)}
            className="w-full border border-neutral-300 rounded-md px-3 py-2 text-sm focus:border-sky-500 focus:outline-none"
            placeholder="Nearest landmark or road name"
          />
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={useMyLocation}
              className="text-xs px-3 py-1.5 border border-gold-500 text-gold-700 bg-gold-50 rounded-md hover:bg-gold-100 font-medium transition-transform hover:scale-105 active:scale-95"
            >
              {t("formUseMyGps")}
            </button>
            <span className="text-xs text-neutral-500">
              {geoStatus === "locating" && "Locating…"}
              {geoStatus === "done" && coords && `Captured: ${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`}
              {geoStatus === "error" && "Couldn't get GPS — will use a default location (fine for this demo)."}
            </span>
          </div>
        </div>

        {error && <p className="text-sm text-maroon-700 font-medium">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full px-5 py-2.5 bg-sky-800 text-white rounded-md text-sm font-semibold hover:bg-sky-900 shadow disabled:opacity-60 disabled:cursor-not-allowed transition-all hover:shadow-md active:scale-[0.99]"
        >
          {submitting ? t("nearMissSubmitting") : t("nearMissSubmit")}
        </button>
      </form>
    </main>
  );
}
