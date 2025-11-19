import { getAccessToken } from "./GeneralFunctions";
import tehilimData from './TehilimData';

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

// Local Tehilim (Psalms) Functions - Using local data file instead of API

/**
 * Fetch a specific chapter of Tehilim from local data file
 * @param {number} chapterNumber - Chapter number (1-150)
 * @returns {Promise<Object>} - Tehilim chapter data with Hebrew text
 */
export const fetchTehilimChapter = async (chapterNumber) => {
  try {
    if (chapterNumber < 1 || chapterNumber > 150) {
      throw new Error("Chapter number must be between 1 and 150");
    }

    // Get chapter from local data (array is 0-indexed, so chapter 1 is at index 0)
    const chapterText = tehilimData.text[chapterNumber - 1];

    if (!chapterText) {
      throw new Error(`Chapter ${chapterNumber} not found in local data`);
    }

    console.log(`Loaded Tehilim chapter ${chapterNumber} from local data`);

    return {
      chapter: chapterNumber,
      ref: `Psalms ${chapterNumber}`,
      heRef: `תהילים ${chapterNumber}`,
      text: chapterText,
      next: chapterNumber < 150 ? `Psalms ${chapterNumber + 1}` : null,
      prev: chapterNumber > 1 ? `Psalms ${chapterNumber - 1}` : null,
    };
  } catch (error) {
    console.error(`Failed to load Tehilim chapter ${chapterNumber}:`, error);
    throw error;
  }
};

/**
 * Fetch all 150 chapters of Tehilim from local data file
 * @returns {Promise<Array>} - Array of all Tehilim chapters
 */
export const fetchAllTehilim = async () => {
  try {
    // Load all 150 chapters from local data
    const allChapters = [];
    for (let i = 1; i <= 150; i++) {
      const chapter = await fetchTehilimChapter(i);
      allChapters.push(chapter);
    }

    console.log("Loaded all 150 Tehilim chapters from local data");
    return allChapters;
  } catch (error) {
    console.error("Failed to load all Tehilim:", error);
    throw error;
  }
};

/**
 * Fetch a range of Tehilim chapters from local data file
 * @param {number} startChapter - Starting chapter number
 * @param {number} endChapter - Ending chapter number
 * @returns {Promise<Array>} - Array of Tehilim chapters in the range
 */
export const fetchTehilimRange = async (startChapter, endChapter) => {
  try {
    if (startChapter < 1 || endChapter > 150 || startChapter > endChapter) {
      throw new Error("Invalid chapter range");
    }

    const chapters = [];
    for (let i = startChapter; i <= endChapter; i++) {
      const chapter = await fetchTehilimChapter(i);
      chapters.push(chapter);
    }

    console.log(`Loaded Tehilim chapters ${startChapter}-${endChapter} from local data`);
    return chapters;
  } catch (error) {
    console.error(`Failed to load Tehilim range ${startChapter}-${endChapter}:`, error);
    throw error;
  }
};


