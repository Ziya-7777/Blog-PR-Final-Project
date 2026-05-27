import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({children}) => {
  const {user} = useAuth();

  if(user){
    return children        //If it is logged in then give access to Hi page..
  }else{
    return <Navigate to='/login' />  //If it is not logged in then redirect to Login page..
  }
  
}

export default ProtectedRoute;
