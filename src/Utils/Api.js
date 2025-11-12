import { getAccessToken } from "./GeneralFunctions";

// Helper function to get auth headers with token
const getAuthHeaders = () => {
    const token = getAccessToken();
    const headers = {
        'Content-Type': 'application/json',
    };
    if (token && token !== 'guest-token') {
        headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
};

export async function login(post) {
    //await sleep(2000);
    console.log('API Base URL:', process.env.REACT_APP_API_BASE_URL);
    console.log('post:', post);
    if (!post) return null;
    const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}Auth/Login`, {
        method: 'POST',
        body: JSON.stringify(post),
        headers: {
            'Content-Type': 'application/json',
        },
    });
    
    if (!response.ok) {
        const errorData = await response.json();
        const error = new Error(errorData?.message || 'Failed to Login.');
        error.status = response.status;
        error.errors = errorData?.errors || null;
        throw error;        
    }
    
    return response.json();
}

export async function register(post) {
    //await sleep(2000);
    console.log('API Base URL:', process.env.REACT_APP_API_BASE_URL);
    console.log('post:', post);
    if (!post) return null;
    const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}Auth/Register`, {
        method: 'POST',
        body: JSON.stringify(post),
        headers: {
            'Content-Type': 'application/json',
        },
    });
    
    if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const error = new Error(errorData?.message || 'Failed to Register.');
        error.status = response.status;
        error.errors = errorData?.errors || null;
        throw error;
    }
    
    return response.json();
}

export async function verifyLogOn() {
    //await sleep(2000);
    const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}Auth/verifyLogOn`, {
        method: 'GET',
        headers: getAuthHeaders(),
    });
    if (response.status === 401) {
        return false
    }
    if (!response.ok) {
        const error = new Error('Failed to verifyLogOn.');
        error.status = response.status;
        throw error;
    }

    return response.json();
}

export const fetchKivreiTzadikim = async () => {
  try {
    const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}Tomb/GetTombs`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });    
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
        
    return data;
  } catch (error) {
    console.error("Failed to fetch kivrei tzadikim:", error);
    return [];
  }
};
  

export const navigate = async (post) => {
  try {    
    console.log('API Base URL:', process.env.REACT_APP_API_BASE_URL);
    console.log('post:', post);
    if (!post) return null;
    const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}Tomb/Navigate`, {
        method: 'POST',
        body: JSON.stringify(post),
        headers: getAuthHeaders(),
    });
    if (!response.ok) {
        //tbd send proper
    }
    
    return response.json();
  }catch(error){
    console.error("Failed to navigate:", error);
  }
};

export const fetchUserHistory = async () => {
  try {
    const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}Tomb/GetUserHistory`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
        
    return data;
  } catch (error) {
    console.error("Failed to fetch user history:", error);
    return [];
  }
};
  

