import React, { useState } from 'react';
import RootRouter from './routers';
import { AuthContext } from './contexts';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
      <RootRouter />
    </AuthContext.Provider>
  );
}