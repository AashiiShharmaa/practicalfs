/**
 * API Service for fetching user data
 */

const API_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * Fetches all users from the API
 * @returns {Promise<Array>} Array of user objects
 * @throws {Error} If the fetch request fails
 */
export const fetchUsers = async () => {
  try {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch users: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};

/**
 * Fetches a single user by ID
 * @param {number} userId - The ID of the user to fetch
 * @returns {Promise<Object>} User object
 * @throws {Error} If the fetch request fails
 */
export const fetchUserById = async (userId) => {
  try {
    const response = await fetch(`${API_URL}/${userId}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch user: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching user ${userId}:`, error);
    throw error;
  }
};
