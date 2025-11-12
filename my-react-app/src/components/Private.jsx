import React from 'react';
import { Navigate } from 'react-router-dom';

export default function Private(props) {
  const Component = props.Component; 

  const token = localStorage.getItem('token')

  return (

    token !== null
      ? <Component />   
      : <Navigate to="/login" />
  );
}
