
import { createContext } from "react";
export const AuthContext = createContext();
import {useState,useEffect} from 'react';
import {getMe} from './services/auth.api';

export const AuthProvider = ({children})=>{
    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState(true);
    useEffect(()=>{
        const getAndSetUser = async ()=>{
            try{
                const data = await getMe();
            setUser(data.user);
            }catch(err){
                console.error(err);
            }
            finally{
                setLoading(false);
            }
            
            
        }
        getAndSetUser();
    },[]);
    return (
        <AuthContext.Provider value={{ user, loading, setUser, setLoading }}>
            {children}
        </AuthContext.Provider>
    );
}
