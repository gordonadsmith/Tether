import { useCallback } from "react";
import type { UserProfile, Goal } from "../types";
import { useLocalStorage } from "./useLocalStorage";

const DEFAULT_PROFILE: UserProfile = {
  name: "",
  goals: [],
  onboardingComplete: false,
};

export function useUserProfile() {
  const [profile, setProfile] = useLocalStorage<UserProfile>("tether:userProfile", DEFAULT_PROFILE);

  const setName = useCallback((name: string) => {
    setProfile(prev => ({ ...prev, name }));
  }, [setProfile]);

  const setGoals = useCallback((goals: Goal[]) => {
    setProfile(prev => ({ ...prev, goals }));
  }, [setProfile]);

  const completeOnboarding = useCallback(() => {
    setProfile(prev => ({ ...prev, onboardingComplete: true }));
  }, [setProfile]);

  const resetOnboarding = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
  }, [setProfile]);

  return {
    profile,
    setName,
    setGoals,
    completeOnboarding,
    resetOnboarding,
    isNewUser: !profile.onboardingComplete,
  };
}
