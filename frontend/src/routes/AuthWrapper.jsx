import React from 'react';
import PageNotFound from '../pages/PageNotFound';
import { useSelector } from 'react-redux';

function AuthWrapper(props) {
  const user = useSelector((state)=> state.userReducer.users);
  // const 

  return (
    user? props.children:<PageNotFound />
  );
}

export default AuthWrapper;