import { supabase } from "../utils/supabase"
import { useEffect, useState} from "react"
import { AuthContext } from "./AuthContext.js"

export function AuthProvider({ children }){
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        supabase.auth.getSession().then(({data, error}) => {
            if(!active) return;
            setUser(error ? null : data.session?.user || null);
            setLoading(false);
        });

        const { data: authData } = supabase.auth.onAuthStateChange((_event, session) => {
            if(!active) return;
            setUser(session?.user || null);
            setLoading(false);
        });

        return () => {
            active = false;
            authData.subscription.unsubscribe()
        };
    }, []);

    return(
        <AuthContext.Provider value={{user, loading}}>
            {children}
        </AuthContext.Provider>
    )
}
