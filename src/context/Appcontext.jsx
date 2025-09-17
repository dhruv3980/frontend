import { createContext, useContext } from "react";
import { doctors } from "../assets/assets";

export const Appcontext = createContext();

export const useDoctorscontext = ()=>{
       const doctors = useContext(Appcontext)

       return doctors;
    
}


export const AppContextProvider = (props)=>{
    const value = {
        doctors
    }
        
    

   return (
    <Appcontext.Provider value = {value}>
        {props.children}
    </Appcontext.Provider>
   )

}