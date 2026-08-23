import { describe, expect, it } from "vitest";
import {
  certifications,
  education,
  experience,
  honors,
  patents,
  projectSceneTitles,
  publicationSceneTitles,
  projects,
  publications,
  skillGroups,
  skills,
} from "./portfolio";
import {
  certificationsKo,
  educationKo,
  experienceKo,
  honorsKo,
  patentsKo,
  projectsKo,
  publicationsKo,
  skillGroupsKo,
} from "./portfolio-ko";

describe("portfolio content completeness", () => {
  it("keeps every audited LinkedIn category represented", () => {
    expect(experience).toHaveLength(5);
    expect(projects).toHaveLength(6);
    expect(education).toHaveLength(2);
    expect(certifications).toHaveLength(2);
    expect(publications).toHaveLength(12);
    expect(patents).toHaveLength(5);
    expect(honors).toHaveLength(6);
  });

  it("keeps the evidence-based skill taxonomy complete and unique", () => {
    expect(skillGroups).toHaveLength(5);
    expect(skills).toHaveLength(48);
    expect(new Set(skills).size).toBe(skills.length);
    expect(skillGroups.every((group) => group.skills.length > 0)).toBe(true);
  });

  it("retains project evidence and the verified PhD grade", () => {
    expect(projects.every((project) => project.highlights.length >= 2)).toBe(true);
    expect(education[0].grade).toBe("GPA 4.00");
  });

  it("keeps one short and unique 3D scene title per project", () => {
    expect(projectSceneTitles).toHaveLength(projects.length);
    expect(new Set(projectSceneTitles).size).toBe(projects.length);
    expect(projectSceneTitles.every((title) => title.length <= 14)).toBe(true);
  });

  it("keeps one short and unique 3D scene title per publication", () => {
    expect(publicationSceneTitles).toHaveLength(publications.length);
    expect(new Set(publicationSceneTitles).size).toBe(publications.length);
    expect(publicationSceneTitles.every((title) => title.length <= 16)).toBe(true);
  });

  it("provides verified source links and leaves unresolved patents unlinked", () => {
    expect(publications.every((publication) => publication.url.startsWith("https://"))).toBe(true);
    expect(patents.filter((patent) => patent.url).every((patent) => patent.url?.startsWith("https://"))).toBe(true);
    expect(patents.filter((patent) => !patent.url).map((patent) => patent.registration)).toEqual([
      "KR 10-2023-0049380",
      "KR 10-2017-0047498",
    ]);
  });

  it("keeps the Korean version aligned with every source category", () => {
    expect(experienceKo).toHaveLength(experience.length);
    expect(projectsKo).toHaveLength(projects.length);
    expect(educationKo).toHaveLength(education.length);
    expect(certificationsKo).toHaveLength(certifications.length);
    expect(publicationsKo).toHaveLength(publications.length);
    expect(patentsKo).toHaveLength(patents.length);
    expect(honorsKo).toHaveLength(honors.length);
    expect(skillGroupsKo).toHaveLength(skillGroups.length);
    expect(skillGroupsKo.flatMap((group) => group.skills)).toHaveLength(48);
    expect(publicationsKo[0].title).toBe(publications[0].title);
    expect(publicationsKo.map((item) => item.url)).toEqual(publications.map((item) => item.url));
    expect(patentsKo.map((item) => item.url)).toEqual(patents.map((item) => item.url));
  });
});
