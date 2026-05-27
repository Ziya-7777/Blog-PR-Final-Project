const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

async function handleResponse(res) {
  if (!res.ok) {
    throw new Error(`Request failed ${res.status}`);
  }

  return res.json();
}

//It is used for Blogging API's 

export const getBlogs = async () => {
  const res = await fetch(`${BASE_URL}/blogs`);
  return handleResponse(res);
};

export const getBlogById = async (id) => {
  const res = await fetch(`${BASE_URL}/blogs/${id}`);
  return handleResponse(res);
};

export const createBlog = async (data) => {
  const res = await fetch(`${BASE_URL}/blogs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
};

export const updateBlog = async (id, data) => {
  const res = await fetch(`${BASE_URL}/blogs/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
};

export const deleteBlog = async (id) => {
  const res = await fetch(`${BASE_URL}/blogs/${id}`, {
    method: "DELETE",
  });

  return res;
};

// It is used for USER API's

export const getUsers = async () => {
  const res = await fetch(`${BASE_URL}/users`);
  return handleResponse(res);
};

export const createUser = async (data) => {
  const res = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
};