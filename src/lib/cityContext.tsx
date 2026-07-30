import { createContext, useContext, useState, ReactNode } from 'react'

export type CityId = 'visakhapatnam' | 'vizianagaram' | 'srikakulam' | 'amaravati'

interface CityContextType {
  selectedCity: CityId | null
  setSelectedCity: (city: CityId | null) => void
}

const CityContext = createContext<CityContextType>({
  selectedCity: null,
  setSelectedCity: () => {},
})

export function CityProvider({ children }: { children: ReactNode }) {
  const [selectedCity, setSelectedCity] = useState<CityId | null>(null)
  return (
    <CityContext.Provider value={{ selectedCity, setSelectedCity }}>
      {children}
    </CityContext.Provider>
  )
}

export function useCityContext() {
  return useContext(CityContext)
}
