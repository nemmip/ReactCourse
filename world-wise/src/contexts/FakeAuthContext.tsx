import { createContext, useContext, useReducer } from "react";

interface AuthContextType {
    user: any;
    isAuthenticated: boolean;
    login: (email: string, password: string) => void;
    logout: () => void;
}

const initialState: Omit<AuthContextType, 'login' | 'logout'> = {
    user: null,
    isAuthenticated: false
};

const reducer = (state: Omit<AuthContextType, 'login' | 'logout'>, action: { type: string; payload?: any }) => {
    switch (action.type) {
        case 'login':
            return {...state, user: action.payload, isAuthenticated: true };
        case 'logout':
            return {...state, user: null, isAuthenticated: false };
        default:
            throw new Error(`Unhandled action type: ${action.type}`);
    }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const FAKE_USER = {
    name: "Jack",
    email: "jack@example.com",
    password: "qwerty",
    avatar: "https://i.pravatar.cc/100?u=zz",
}


const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [{user, isAuthenticated}, dispatch] = useReducer(reducer, initialState);
    const login = (email: string, password: string) => {
        if (email === FAKE_USER.email && password === FAKE_USER.password) {
            dispatch({ type: 'login', payload: FAKE_USER });
        }
    }

    const logout = () => {
        dispatch({ type: 'logout' });
    }

    return <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>{children}</AuthContext.Provider>
}

const useAuth = () => {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}

export { AuthProvider, useAuth }