import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { practiceAreas as staticAreas, type PracticeArea } from "@/data/practiceAreas";
import { testimonials as staticTestimonials, type Testimonial } from "@/data/testimonials";

/** Merge database rows over the built-in content, keyed by slug. */
const merge = <T extends { slug: string }>(base: T[], rows: T[]) => {
  const map = new Map(base.map((i) => [i.slug, i]));
  rows.forEach((r) => map.set(r.slug, r));
  return Array.from(map.values());
};

export const rowToPracticeArea = (r: any): PracticeArea => ({
  slug: r.slug,
  title: r.title,
  tagline: r.tagline ?? "",
  overview: r.overview ?? "",
  keyServices: Array.isArray(r.key_services) ? r.key_services : [],
  experience: r.experience ?? [],
});

export const rowToTestimonial = (r: any): Testimonial => ({
  slug: r.slug,
  name: r.name,
  role: r.role ?? "",
  city: r.city ?? "",
  category: r.category,
  quote: r.quote,
  stars: r.stars ?? 5,
  fullStory: r.full_story ?? [],
  author: {
    about: r.author_about ?? "",
    organisation: r.author_organisation ?? "",
    industry: r.author_industry ?? "",
  },
  matter: {
    service: r.matter_service ?? "",
    year: r.matter_year ?? "",
    outcome: r.matter_outcome ?? "",
  },
});

export const usePracticeAreas = () => {
  const [areas, setAreas] = useState<PracticeArea[]>(staticAreas);

  useEffect(() => {
    let active = true;
    supabase
      .from("practice_areas")
      .select("*")
      .order("sort_order", { ascending: true })
      .then(({ data, error }) => {
        if (!active || error || !data?.length) return;
        setAreas(merge(staticAreas, data.map(rowToPracticeArea)));
      });
    return () => {
      active = false;
    };
  }, []);

  return areas;
};

export const useTestimonials = () => {
  const [items, setItems] = useState<Testimonial[]>(staticTestimonials);

  useEffect(() => {
    let active = true;
    supabase
      .from("testimonials")
      .select("*")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active || error || !data?.length) return;
        setItems(merge(staticTestimonials, data.map(rowToTestimonial)));
      });
    return () => {
      active = false;
    };
  }, []);

  return items;
};
