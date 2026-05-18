import { useState, useEffect } from 'react';
import { FiGithub, FiArrowRight } from 'react-icons/fi';

// Map common languages to their canonical colors
const LANG_COLORS = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python:     '#3572A5',
  Java:       '#b07219',
  CSS:        '#563d7c',
  HTML:       '#e34c26',
  Shell:      '#89e051',
  Go:         '#00ADD8',
  Rust:       '#dea584',
  Ruby:       '#701516',
  PHP:        '#4F5D95',
  'C++':      '#f34b7d',
  C:          '#555555',
};

function RepoCard({ repo }) {
  const langColor = LANG_COLORS[repo.language] || '#94a3b8';

  return (
    <article className="repo-card">
      <div className="repo-card-header">
        <div className="repo-icon-wrap">
          <FiGithub size={16} />
        </div>
        <h3 className="repo-name">{repo.name.replace(/-/g, ' ')}</h3>
      </div>

      <p className="repo-description">
        {repo.description || 'No description provided for this repository.'}
      </p>

      <div className="repo-footer">
        {repo.language ? (
          <span className="lang-badge">
            <span className="lang-dot" style={{ background: langColor }} />
            {repo.language}
          </span>
        ) : <span />}
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="repo-link"
          aria-label={`View ${repo.name} on GitHub`}
        >
          View Repo <FiArrowRight size={12} />
        </a>
      </div>
    </article>
  );
}

// Replace with your actual GitHub username
const GITHUB_USERNAME = 'VarshaChintamani';

export default function ProjectGrid() {
  const [repos, setRepos]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`,
          { signal: controller.signal }
        );

        if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);

        const data = await res.json();
        // Filter out forks, keep only original repos
        setRepos(data.filter((r) => !r.fork));
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to load repositories.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <div className="projects-loading" role="status" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        <p>Fetching repositories…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="projects-error" role="alert">
        <div className="projects-error-icon"><FiGithub size={24} /></div>
        <p>{error}</p>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          Check that the GitHub username is correct in ProjectGrid.jsx
        </p>
      </div>
    );
  }

  if (repos.length === 0) {
    return (
      <div className="projects-error">
        <div className="projects-error-icon"><FiGithub size={24} /></div>
        <p>No public repositories found.</p>
      </div>
    );
  }

  return (
    <div className="projects-grid">
      {repos.map((repo) => (
        <RepoCard key={repo.id} repo={repo} />
      ))}
    </div>
  );
}
