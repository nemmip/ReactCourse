import { createContext, useContext, useEffect, useReducer, useState } from "react";
import type { City } from "../components/CityList";

const URL = 'http://localhost:9000'

interface CitiesContextType {
    cities: City[];
    isLoading: boolean;
    currentCity: City | {};
    getCity: (id: string) => Promise<void>;
    createCity: (cityData: Omit<City, 'id'>) => Promise<void>;
    deleteCity: (id: number) => Promise<void>;
    error: string;
}

const initialState: Omit<CitiesContextType, 'getCity' | 'createCity' | 'deleteCity'> = {
    cities: [],
    isLoading: false,
    currentCity: {},
    error: ""
};

const reducer = (state: Omit<CitiesContextType, 'getCity' | 'createCity' | 'deleteCity'>, action: { type: string; payload?: any }) => {
    switch (action.type) {
        case 'loading':
            return { ...state, isLoading: true };
        case 'cities/loaded':
            return { ...state, cities: action.payload, isLoading: false };
        case 'cities/created':
            return { ...state, cities: [...state.cities, action.payload], isLoading: false };
        case 'cities/deleted':
            return { ...state, cities: state.cities.filter((city) => city.id !== action.payload), isLoading: false };
        case 'city/loaded':
            return { ...state, currentCity: action.payload, isLoading: false };
        case 'rejected':
            return { ...state, error: action.payload, isLoading: false };
        default:
            throw new Error(`Unhandled action type: ${action.type}`);
    }
}

const CitiesContext = createContext<CitiesContextType | undefined>(undefined);

const CitiesProvider = ({ children }: { children: React.ReactNode }) => {
    const [{ cities, isLoading, currentCity, error }, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        async function fetchCities() {
            dispatch({ type: 'loading' });
            try {
                const res = await fetch(`${URL}/cities`);
                const data = await res.json();
                dispatch({ type: 'cities/loaded', payload: data });
            }
            catch {
                dispatch({ type: 'rejected', payload: "There was an error loading cities data..." });
            }
        }
        fetchCities();
    }, []);

    async function getCity(id: string) {
        dispatch({ type: 'loading' });
        try {
            const res = await fetch(`${URL}/cities/${id}`);
            const data = await res.json();
            dispatch({ type: 'city/loaded', payload: data });
        }
        catch {
            dispatch({ type: 'rejected', payload: "There was an error loading city data..." });
        }
    }

    async function createCity(cityData: Omit<City, 'id'>) {
        try {
           dispatch({ type: 'loading' });
            const res = await fetch(`${URL}/cities`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(cityData)
            });
            const data = await res.json();
           dispatch({ type: 'cities/created', payload: data });
        }
        catch {
            dispatch({ type: 'rejected', payload: "There was an error while creating city..." });
        } 
    }

    async function deleteCity(id: number) {
        try {
            dispatch({ type: 'loading' });
            await fetch(`${URL}/cities/${id}`, {
                method: 'DELETE'
            });
            dispatch({ type: 'cities/deleted', payload: id });
        }
        catch {
            dispatch({ type: 'rejected', payload: "There was an error while deleting city..." });
        } 
    }

    return <CitiesContext.Provider value={{ cities, isLoading, currentCity, error, getCity, createCity, deleteCity }}>{children}</CitiesContext.Provider>
}

const useCities = () => {
    const context = useContext(CitiesContext);
    if (!context) {
        throw new Error("useCities must be used within a CitiesProvider");
    }
    return context;
}

export { CitiesProvider, useCities };