import { useMemo } from "react";

const getDurationNumber = (duration) => parseInt(duration) || 0;

export default function useCoursesFilter(
  courses,
  searchQuery,
  selectedDomain,
  selectedLevel,
  selectedPrice,
  sortBy
) {

  const filteredCourses = useMemo(() => {
    let result = courses;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          (c.title?.toLowerCase() || "").includes(q) ||
          (c.tagline?.toLowerCase() || "").includes(q)
      );
    }

    if (selectedDomain !== "All") {
      result = result.filter((c) => c.domain === selectedDomain);
    }

    if (selectedLevel !== "All") {
      result = result.filter((c) => c.level === selectedLevel);
    }

    if (selectedPrice !== "All") {
      result = result.filter((c) =>
        selectedPrice === "Free" ? c.price === 0 : c.price > 0
      );
    }

    return result;
  }, [courses, searchQuery, selectedDomain, selectedLevel, selectedPrice]);

  const sortedCourses = useMemo(() => {
    return [...filteredCourses].sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "duration")
        return getDurationNumber(b.duration) - getDurationNumber(a.duration);

      return String(b._id || b.id || "").localeCompare(String(a._id || a.id || ""));
    });
  }, [filteredCourses, sortBy]);

  return sortedCourses;
}
