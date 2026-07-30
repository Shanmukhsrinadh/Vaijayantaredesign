import { createContext, useContext, useState, ReactNode } from 'react'

export type CityId = 'visakhapatnam' | 'vizianagaram' | 'srikakulam' | 'amaravati'

interface CityContextType {
  selectedCity: CityId | null
  setSelectedCity: (city: CityId | null) => void
}

const CityContext = createContext<CityContextType>({
  selectedCity: 'visakhapatnam',
  setSelectedCity: () => {},
})

function readPersistedCity(): CityId {
  try {
    const v = sessionStorage.getItem('vai-city') as CityId | null
    return v ?? 'visakhapatnam'
  } catch {
    return 'visakhapatnam'
  }
}

export function CityProvider({ children }: { children: ReactNode }) {
  const [selectedCity, setSelectedCityState] = useState<CityId | null>(readPersistedCity)

  const setSelectedCity = (city: CityId | null) => {
    setSelectedCityState(city)
    try {
      if (city) sessionStorage.setItem('vai-city', city)
      else sessionStorage.removeItem('vai-city')
    } catch { /* ignore */ }
  }

  return (
    <CityContext.Provider value={{ selectedCity, setSelectedCity }}>
      {children}
    </CityContext.Provider>
  )
}

export function useCityContext() {
  return useContext(CityContext)
}
