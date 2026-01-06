export const initialState = {
    posts: [],
    loading: false,
    error: null
};

export const postsReducer = (state, action) => {
    switch (action.type) {
        case 'FETCH_START':
            return {
                ...state,
                loading: true,
                error: null,
                posts: [] // Optional: clear posts on new fetch, or keep them. Requirement says "Display loading...". Clearing is safer for "Empty" state logic.
            };
        case 'FETCH_SUCCESS':
            return {
                ...state,
                loading: false,
                posts: action.payload,
                error: null
            };
        case 'FETCH_ERROR':
            return {
                ...state,
                loading: false,
                error: action.payload,
                posts: []
            };
        default:
            return state;
    }
};
