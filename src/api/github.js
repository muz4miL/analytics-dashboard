import axios from 'axios';

const GithubAPI = 'https://api.github.com';

// fetch public repos for a given github username
export async function fetchUserRepos(username) {
  const token = import.meta.env.VITE_GITHUB_CLIENT_SECRET;
  const response = await axios.get(`${GithubAPI}/users/${username}/repos`, {
    headers: token ? { Authorization: `token ${token}` } : {},
  });
  return response.data;
}
