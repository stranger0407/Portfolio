import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { GitHubHighlightsStyled } from "./GitHubHighlightsStyled";

const GITHUB_USERNAME = "stranger0407";
const PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const API_BASE = "https://api.github.com";
const CACHE_KEY = "github-highlights-v1";
const CACHE_TTL = 1000 * 60 * 60;

interface GitHubProfile {
  login: string;
  name: string | null;
  public_repos: number;
  followers: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  fork: boolean;
  updated_at: string;
  language: string | null;
}

interface GitHubCache {
  timestamp: number;
  profile: GitHubProfile;
  repos: GitHubRepo[];
}

const formatNumber = (value: number) =>
  value >= 1000 ? `${(value / 1000).toFixed(1).replace(".0", "")}k` : `${value}`;

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(
    new Date(value),
  );

export default function GitHubHighlights() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadGitHubData = async () => {
      const cachedRaw = sessionStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        try {
          const cached = JSON.parse(cachedRaw) as GitHubCache;
          if (Date.now() - cached.timestamp < CACHE_TTL) {
            setProfile(cached.profile);
            setRepos(cached.repos);
            setStatus("success");
            return;
          }
        } catch {
          sessionStorage.removeItem(CACHE_KEY);
        }
      }

      setStatus("loading");

      try {
        const [profileResponse, repoResponse] = await Promise.all([
          fetch(`${API_BASE}/users/${GITHUB_USERNAME}`, {
            signal: controller.signal,
            headers: { Accept: "application/vnd.github+json" },
          }),
          fetch(`${API_BASE}/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`, {
            signal: controller.signal,
            headers: { Accept: "application/vnd.github+json" },
          }),
        ]);

        if (!profileResponse.ok || !repoResponse.ok) {
          throw new Error("GitHub API request failed.");
        }

        const profileData = (await profileResponse.json()) as GitHubProfile;
        const repoData = (await repoResponse.json()) as GitHubRepo[];

        setProfile(profileData);
        setRepos(repoData);
        setStatus("success");

        const cacheValue: GitHubCache = {
          timestamp: Date.now(),
          profile: profileData,
          repos: repoData,
        };
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(cacheValue));
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        const message = error instanceof Error ? error.message : "Unable to load GitHub data.";
        setErrorMessage(message);
        setStatus("error");
      }
    };

    loadGitHubData();

    return () => controller.abort();
  }, []);

  const totalStars = useMemo(
    () => repos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    [repos],
  );

  const featuredRepos = useMemo(() => {
    const nonForks = repos.filter((repo) => !repo.fork);
    return nonForks
      .sort((a, b) => {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      })
      .slice(0, 3);
  }, [repos]);

  const latestUpdate = useMemo(() => {
    if (repos.length === 0) {
      return null;
    }
    const latestRepo = repos.reduce((latest, current) =>
      new Date(current.updated_at).getTime() > new Date(latest.updated_at).getTime()
        ? current
        : latest,
    );
    return formatDate(latestRepo.updated_at);
  }, [repos]);

  return (
    <GitHubHighlightsStyled>
      <motion.div
        className="github-header"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <div>
          <h3>GitHub Snapshot</h3>
          <p>Live activity from @stranger0407</p>
        </div>
        <a href={PROFILE_URL} target="_blank" rel="noreferrer">
          View GitHub Profile
        </a>
      </motion.div>

      {status === "loading" && <div className="state">Fetching GitHub activity...</div>}

      {status === "error" && (
        <div className="state error">
          {errorMessage ?? "GitHub data is temporarily unavailable."}
        </div>
      )}

      {status === "success" && profile ? (
        <>
          <div className="stat-grid">
            <div className="stat-card">
              <div className="stat-value">{formatNumber(profile.public_repos)}</div>
              <div className="stat-label">Public Repositories</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{formatNumber(profile.followers)}</div>
              <div className="stat-label">Followers</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{formatNumber(totalStars)}</div>
              <div className="stat-label">Total Stars</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{latestUpdate ?? "—"}</div>
              <div className="stat-label">Latest Update</div>
            </div>
          </div>

          <div className="repo-grid">
            {featuredRepos.map((repo) => (
              <a
                key={repo.id}
                className="repo-card"
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
              >
                <div>
                  <h4>{repo.name}</h4>
                  <p>{repo.description ?? "High-impact project from the portfolio."}</p>
                </div>
                <div className="repo-meta">
                  <span>★ {formatNumber(repo.stargazers_count)}</span>
                  {repo.language ? <span>{repo.language}</span> : null}
                  <span>Updated {formatDate(repo.updated_at)}</span>
                </div>
              </a>
            ))}
          </div>
        </>
      ) : null}
    </GitHubHighlightsStyled>
  );
}
