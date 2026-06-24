// Public exports for auth feature
export {
  getUserWithProfile,
  createUserRecord,
  ensureProfileComplete,
  getPortalPath,
  getStudentOnboardingStatus,
  getStudentSetupPath,
} from "./auth.service";
export type { StudentOnboardingStatus } from "./auth.service";
