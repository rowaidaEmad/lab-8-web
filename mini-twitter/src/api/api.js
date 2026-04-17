const MOCK_SERVER_URL = "https://2ed0ede1-ed65-4a97-870c-896daa36b457.mock.pstmn.io";

export const getAllPosts = async () => {
  // TODO:
  // 1. Fetch all posts from `${MOCK_SERVER_URL}/posts`.
  // 2. Handle non-ok responses (e.g., if (!response.ok) throw new Error(...)).
  // 3. Parse and return the JSON data.
  // 4. Wrap in a try...catch block to handle errors.
  try{
    const response = await fetch(`${MOCK_SERVER_URL}/posts`);
    if (!response.ok) {
      throw new Error("HTTP error fetching posts!");
    }
    const data = await response.json();
    return data.posts;
  } catch (error) {
    console.error("Error fetching all posts:", error);
    return [];
  }
};

export const getPostDetails = async (postId) => {  
  // TODO:
  // 1. Fetch a single post from `${MOCK_SERVER_URL}/posts/${postId}`.
  // 2. Fetch comments for that post from `${MOCK_SERVER_URL}/posts/${postId}/comments`.
  // 3. Handle errors for *both* fetches.
  // 4. Return an object containing both: { post: postData, comments: commentsData }
 try{
  const postResponse = await fetch(`${MOCK_SERVER_URL}/posts/${postId}`);
  if (!postResponse.ok) {
    throw new Error("HTTP error fetching post!");
  }
  const commentsResponse = await fetch(`${MOCK_SERVER_URL}/posts/${postId}/comments`);
  if (!commentsResponse.ok) {
    throw new Error("HTTP error fetching comments!");
  }
  const postData = await postResponse.json();
  const commentsData = await commentsResponse.json();
  return {  postData, commentsData};
 }  catch (error) {
  console.error("Error fetching post details:", error);
  return { postData: null, commentsData: [] };
  } 
};

export const createNewPost = async (newPostData) => {
  // `newPostData` will be an object like { name: '...', content: '...' }
  // TODO:
  // 1. Send a `POST` request to `${MOCK_SERVER_URL}/posts`.
  // 2. The request `method` should be `'POST'`.
  // 3. The `headers` should include `'Content-Type': 'application/json'`.
  // 4. The `body` should be `JSON.stringify(newPostData)`.
  // 5. Handle errors.
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newPostData)
    });
    if (!response.ok) {
      throw new Error("HTTP error creating new post!");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error creating new post:", error);
    return null;
  }
};

export const createNewComment = async (postId, newCommentData) => {
  // `newCommentData` will be an object like { comment: '...' }
  // TODO:
  // 1. Send a `POST` request to `${MOCK_SERVER_URL}/posts/${postId}/comments`.
  // 2. Include the correct `method`, `headers`, and `body` (JSON-stringified).
  // 3. Handle errors.
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts/${postId}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newCommentData)
    });
    if (!response.ok) {
      throw new Error("HTTP error creating new comment!");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error creating new comment:", error);
    return null;
  }
};
