 import {jwtDecode} from 'jwt-decode';

 export const getUserRole = () => {
    const accessToken = getAccessToken();
    if (!accessToken) return -1;
    // Check if it's a guest token
    if (accessToken === 'guest-token') return 'guest';
    try {
      const decodedAt = jwtDecode(accessToken);
      return decodedAt?.Role;
    } catch (error) {
      console.error('Error decoding token:', error);
      return -1;
    }
  };

  export const getUserName = () => {
    const accessToken = getAccessToken();
    if (!accessToken) return null;
    // Check if it's a guest token
    if (accessToken === 'guest-token') return 'Guest';
    try {
      const decodedAt = jwtDecode(accessToken);
      return decodedAt?.UserName;
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  };

  export const getAccessToken = () => localStorage.getItem('accessToken');