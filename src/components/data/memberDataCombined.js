// Combined member data of all years
import memberData2025 from "./memberData2025";
import memberData2026 from "./memberData2026";

export const memberDataByYear = {
  2025: memberData2025,
  2026: memberData2026
};

// Default year
export const currentYear = 2026;

// Leadership
export const leadershipData = memberData2025.leadership;

// Heads
export const headsData = memberData2025.heads;

/* Convert domains object → array */
export const domainsData = Object.entries(memberData2025.domains).map(
  ([name, domain], index) => ({
    id: index,
    name,
    ...domain
  })
);

export default memberDataByYear;