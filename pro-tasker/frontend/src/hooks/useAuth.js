import { useContext } from 'react';

import AuthContext from '../context/AuthContext.js';

// Provide access to the authentication context
const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }

  return context;
};

export default useAuth;
