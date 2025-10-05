import { useQuery } from '@tanstack/react-query';
import { fetchUserRepos } from '@/api/github';
import { FiGithub } from 'react-icons/fi';

export default function GitHubWidget({ username }) {
  const {
    data: repos,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['repos', username],
    queryFn: () => fetchUserRepos(username),
    staleTime: 1000 * 60 * 5,
  });
  return (
    <div className="p-4 transition-shadow bg-white rounded-lg shadow hover:shadow-lg">
      <div className="flex mb-4 item-center">
        <FiGithub className="mr-2 text-2xl text-brand-primary" />
        <h2 className="text-xl font-semibold">{username}&apos;s Repos</h2>
      </div>
      {isLoading && <div className="text-gray-500"> Loading...</div>}
      {isError && (
        <div className="text-red-500">Failed to load repositories.</div>
      )}
      {!isLoading && !isError && (
        <ul className="space-y-2 overflow-y-auto max-h-48">
          {repos.slice(0, 6).map((repo) => (
            <li key={repo.id}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="block px-3 py-2 transition-colors rounded hover:bg-brand-light"
              >
                {repo.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
