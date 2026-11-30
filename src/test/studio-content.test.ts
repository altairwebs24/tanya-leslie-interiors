import { describe, expect, it } from "vitest";

import {
  defaultStudioContent,
  mergeStudioContent,
  publicStorageUrl,
} from "@/lib/studio-content";

describe("studio content helpers", () => {
  it("returns an empty string instead of throwing when a storage path is missing", () => {
    expect(publicStorageUrl(undefined)).toBe("");
    expect(publicStorageUrl(null)).toBe("");
    expect(publicStorageUrl("")).toBe("");
  });

  it("keeps default studio fields when remote JSON omits them", () => {
    const merged = mergeStudioContent({ brandName: "KR8 ENTITIES" });

    expect(merged.logo).toBe(defaultStudioContent.logo);
    expect(merged.heroImage).toBe(defaultStudioContent.heroImage);
    expect(merged.services).toEqual(defaultStudioContent.services);
    expect(merged.projects).toEqual(defaultStudioContent.projects);
  });

  it("uses the updated KR8 ENTITIES contact details", () => {
    expect(defaultStudioContent.email).toBe("support@kr8-entities.co.za");
    expect(defaultStudioContent.whatsappNumber).toBe("060 191 0837");
  });

  it("includes all ten newly supplied interior photos in Projects", () => {
    const newProjectImages = [
      "images/media-wall-slat-detail.jpg",
      "images/living-room-chair.jpg",
      "images/walnut-bedroom-retreat.jpg",
      "images/media-wall-open-living.jpg",
      "images/modern-tv-feature.jpg",
      "images/white-slat-tv-wall.jpg",
      "images/neutral-tv-shelving.jpg",
      "images/contemporary-kitchen-cabinets.jpg",
      "images/kitchen-island.jpg",
      "images/serene-bedroom.jpg",
    ];

    expect(defaultStudioContent.projects.map((project) => project.image)).toEqual(
      expect.arrayContaining(newProjectImages),
    );
  });
});