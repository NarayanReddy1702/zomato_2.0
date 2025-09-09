import { Navigate } from "react-router-dom"
import { authUser, foodPartnerAddItem } from "../middleware/auth.middleware.js"



const ProtectRouter = ({children}) => {
    const {isAuthontication} = authUser()
    console.log(isAuthontication);
    if(!isAuthontication){
   return <Navigate to={"/user/login"}/>
    }else{
      return children
    } 
}


const ProtectRouteForFoodPartner =({children})=>{
    const {isAuthontication} = authUser()
   const {isFoodPartnerLogin} = foodPartnerAddItem()


   if(!isAuthontication && !isFoodPartnerLogin){
    return <Navigate to={"/user/login"}/>
   }
   if(isAuthontication && !isFoodPartnerLogin){
   return <Navigate to={"/food-partner/login"}/>
   }
    return children
}

export {
ProtectRouter,
 ProtectRouteForFoodPartner
} 
