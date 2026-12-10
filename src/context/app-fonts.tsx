import { useFonts } from "expo-font";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type AppFonts = {
  display: string | undefined;
  body: string | undefined;
};

const AppFontsContext = createContext<AppFonts>({ display: undefined, body: undefined });

export function AppFontsProvider({ children }: { children: ReactNode }) {
  const [fontLoaded] = useFonts({
    CabinetGrotesk: require("../../assets/fonts/CabinetGrotesk-Variable.ttf"),
  });
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const family = hasMounted && fontLoaded ? "CabinetGrotesk" : undefined;

  return (
    <AppFontsContext.Provider value={{ display: family, body: family }}>
      {children}
    </AppFontsContext.Provider>
  );
}

export function useAppFonts() {
  return useContext(AppFontsContext);
}
