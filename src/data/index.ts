import { AgeGroup, AgeGroupProfile } from "@/types/dashboard";
import { childProfileData } from "./child";
import { teenProfileData } from "./teen";
import { adultProfileData } from "./adult";

export const AGE_PROFILES: Record<AgeGroup, AgeGroupProfile> = {
  child: childProfileData,
  teen: teenProfileData,
  adult: adultProfileData,
};

export function getInitialProfileForAge(ageGroup: AgeGroup): AgeGroupProfile {
  return structuredClone(AGE_PROFILES[ageGroup]);
}
