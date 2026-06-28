// Domain types for Reencuentros Venezuela.
// These describe reported people/pets and humanitarian resources.

export type Category = "adult" | "elder" | "minor" | "pet";

export type CaseStatus =
  | "searching"
  | "found_alive"
  | "found_deceased"
  | "in_shelter"
  | "in_hospital";

export interface Case {
  id: string; // e.g. "RVZ-4587"
  category: Category;
  status: CaseStatus;
  name?: string; // omitted for minors in the public view
  approximateAge?: string; // e.g. "65-70 años"
  lastSeenLocation: string;
  approximateDate: string;
  description: string;
  identifyingMarks?: string; // moles, scars — shown for minors who have no name
  photo?: string; // URL or undefined
  reporterName: string;
  reporterContact: string; // hidden until verification
  reportedAt: string;
  isMinor: boolean;
}

export type ResourceType =
  | "shelter"
  | "supply_center"
  | "hospital"
  | "connectivity"
  | "search_center";

export type ResourceAudience = "searcher" | "reported" | "both";

export interface LibraryResource {
  id: string;
  type: ResourceType;
  name: string;
  address: string;
  contact?: string;
  forAudience: ResourceAudience;
  active: boolean;
  notes?: string;
}
