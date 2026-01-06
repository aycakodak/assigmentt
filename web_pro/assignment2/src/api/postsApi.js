/**
 * Fetches the list of posts from the API.
 * 
 * @returns {Promise<Array>} List of posts
 * @throws {Error} If the network request fails
 */
export const fetchPosts = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');

    if (!response.ok) {
        throw new Error(`Failed to fetch posts: ${response.statusText}`);
    }

    return await response.json();
};
