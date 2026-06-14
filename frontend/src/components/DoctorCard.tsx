import { Star, MapPin, Clock, Calendar } from "lucide-react";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";
import type { Doctor } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const initials = doctor.name.replace("Dr. ", "").split(" ").map((n) => n[0]).join("");
  return (
    <div className="group relative bg-card rounded-2xl p-5 shadow-card hover:shadow-elevated transition-all border border-border/60">
      <div className="flex items-start gap-4">
        <div
          className="h-14 w-14 rounded-xl flex items-center justify-center text-primary-foreground font-semibold text-lg shrink-0"
          style={{ backgroundColor: doctor.avatarColor }}
        >
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-foreground truncate">{doctor.name}</h3>
              <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium bg-accent/10 text-accent px-2 py-1 rounded-full whitespace-nowrap">
              <MapPin className="h-3 w-3" />
              {doctor.distanceKm} km
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-warning text-warning" />
              <span className="font-medium text-foreground">{doctor.rating}</span>
              <span>({doctor.reviews})</span>
            </span>
            <span>{doctor.experienceYears} yrs exp</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {doctor.available}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <Link to="/book" className="flex-1">
          <Button
            size="sm"
            className="w-full bg-primary hover:bg-primary-deep text-primary-foreground transition-colors"
          >
            <Calendar className="h-4 w-4 mr-1.5" /> Book Visit
          </Button>
        </Link>
        <Button
          size="sm"
          variant="outline"
          onClick={() => toast(`${doctor.name} · ${doctor.specialty}`, { description: `${doctor.experienceYears} yrs exp · ${doctor.rating}★` })}
          className="flex-1 hover:bg-secondary"
        >
          View Profile
        </Button>
      </div>
    </div>
  );
}
