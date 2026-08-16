import { createContext, type PropsWithChildren, useContext, useMemo, useState } from 'react';

type AppStateValue = {
  hasCompletedOnboarding: boolean;
  selectedPhotoCount: number;
  completeOnboarding: () => void;
  setSelectedPhotoCount: (count: number) => void;
  resetTournament: () => void;
};

const AppStateContext = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: PropsWithChildren) {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [selectedPhotoCount, setSelectedPhotoCount] = useState(0);

  const value = useMemo<AppStateValue>(
    () => ({
      hasCompletedOnboarding,
      selectedPhotoCount,
      completeOnboarding: () => setHasCompletedOnboarding(true),
      setSelectedPhotoCount,
      resetTournament: () => setSelectedPhotoCount(0),
    }),
    [hasCompletedOnboarding, selectedPhotoCount],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }

  return context;
}
