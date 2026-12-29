import { createContext, useContext, useEffect, useState } from "react";
import type { City } from "../components/CityList";

const URL = 'http://localhost:9000'

interface CitiesContextType {
    cities: City[];
    isLoading: boolean;
    currentCity: City | {};
    getCity: (id: string) => Promise<void>;
    createCity: (cityData: Omit<City, 'id'>) => Promise<void>;
    deleteCity: (id: number) => Promise<void>;
}
const CitiesContext = createContext<CitiesContextType | undefined>(undefined);

const CitiesProvider = ({ children }: { children: React.ReactNode }) => {
    const [cities, setCities] = useState<City[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentCity, setCurrentCity] = useState<City | {}>({});

    useEffect(() => {
        async function fetchCities() {
            try {
                setIsLoading(true);
                const res = await fetch(`${URL}/cities`);
                const data = await res.json();
                setCities(data);
            }
            catch {
                alert("There was an error loading data...");
            } finally {
                setIsLoading(false);
            }
        }

        fetchCities();
    }, []);

    async function getCity(id: string) {
        try {
            setIsLoading(true);
            const res = await fetch(`${URL}/cities/${id}`);
            const data = await res.json();
            setCurrentCity(data || {});
        }
        catch {
            alert("There was an error loading data...");
        } finally {
            setIsLoading(false);
        }
    }

    async function createCity(cityData: Omit<City, 'id'>) {
        try {
            setIsLoading(true);
            const res = await fetch(`${URL}/cities`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(cityData)
            });
            const data = await res.json();
            setCities((prevCities) => [...prevCities, data]);
        }
        catch {
            alert("There was an error while creating city...");
        } finally {
            setIsLoading(false);
        }
    }

    async function deleteCity(id: number) {
        try {
            setIsLoading(true);
            await fetch(`${URL}/cities/${id}`, {
                method: 'DELETE'
            });
            setCities((prevCities) => prevCities.filter((city) => city.id !== id));
        }
        catch {
            alert("There was an error while deleting city...");
        } finally {
            setIsLoading(false);
        }
    }

    return <CitiesContext.Provider value={{ cities, isLoading, currentCity, getCity, createCity, deleteCity }}>{children}</CitiesContext.Provider>
}

const useCities = () => {
    const context = useContext(CitiesContext);
    if (!context) {
        throw new Error("useCities must be used within a CitiesProvider");
    }
    return context;
}

export { CitiesProvider, useCities };