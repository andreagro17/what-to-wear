import { useFonts } from "expo-font";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type AppFonts = {
  display: string | undefined;
  body: string | undefined;
};

const AppFontsContext = createContext<AppFonts>({ display: undefined, body: undefined });

export function AppFontsProvider({ children }: { children: ReactNode }) {
  const [displayLoaded] = useFonts({
    PlayfairDisplay: require("../../assets/fonts/PlayfairDisplay-VariableFont_wght.ttf"),
  });
  const [bodyLoaded] = useFonts({
    Inter: require("../../assets/fonts/Inter-VariableFont_opsz,wght.ttf"),
  });
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  return (
    <AppFontsContext.Provider
      value={{
        display: hasMounted && displayLoaded ? "PlayfairDisplay" : undefined,
        body: hasMounted && bodyLoaded ? "Inter" : undefined,
      }}
    >
      {children}
    </AppFontsContext.Provider>
  );
}

export function useAppFonts() {
  return useContext(AppFontsContext);
}
