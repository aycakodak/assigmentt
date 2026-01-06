import { useEffect, useReducer, useState } from 'react';
import { fetchPosts } from './api/postsApi';
import { initialState, postsReducer } from './reducer/postsReducer';
import PostList from './components/PostList';
import FilterForm from './components/FilterForm';

function App() {
  const [state, dispatch] = useReducer(postsReducer, initialState);
  const [filterText, setFilterText] = useState('');

  useEffect(() => {
    let isMounted = true; // Cleanup flag
    dispatch({ type: 'FETCH_START' });

    fetchPosts()
      .then(data => {
        if (isMounted) {
          dispatch({ type: 'FETCH_SUCCESS', payload: data });
        }
      })
      .catch(err => {
        if (isMounted) {
          dispatch({ type: 'FETCH_ERROR', payload: err.message });
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Derived state
  const filteredPosts = state.posts.filter(post =>
    post.title.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Post Dashboard</h1>

      <FilterForm filterText={filterText} onFilterChange={setFilterText} />

      {state.loading && <p>Loading posts...</p>}

      {state.error && <p style={{ color: 'red' }}>Error: {state.error}</p>}

      {!state.loading && !state.error && filteredPosts.length === 0 && (
        <p>No posts found.</p>
      )}

      {!state.loading && !state.error && filteredPosts.length > 0 && (
        <PostList posts={filteredPosts} />
      )}
    </div>
  );
}

export default App;
