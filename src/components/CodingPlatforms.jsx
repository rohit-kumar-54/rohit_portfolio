import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Award, Flame, TrendingUp, Loader2, CheckCircle, RefreshCw } from 'lucide-react';
import './CodingPlatforms.css';

gsap.registerPlugin(ScrollTrigger);

const LEETCODE_USERNAME = 'rohit_854';

// Real stats fetched on 2026-03-18 — used as instant fallback when API is unavailable
const FALLBACK_STATS = {
  solvedProblem: 174,
  easySolved: 132,
  mediumSolved: 40,
  hardSolved: 2,
  ranking: 873115,
  badges: [
    {
      id: '9593753',
      displayName: '50 Days Badge 2026',
      icon: 'https://assets.leetcode.com/static_assets/others/50_1080_1080.png',
    },
    {
      id: '5461877',
      displayName: '50 Days Badge 2024',
      icon: 'https://assets.leetcode.com/static_assets/marketing/2024-50-lg.png',
    },
  ],
};

// Mini circular progress ring component
const RingProgress = ({ value, max, color, label }) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(value / max, 1);
  const offset = circumference * (1 - pct);
  return (
    <div className="ring-wrap">
      <svg width="100" height="100" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
        <circle
          cx="50" cy="50" r={radius} fill="none"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 50 50)"
          style={{ filter: `drop-shadow(0 0 6px ${color})`, transition: 'stroke-dashoffset 1.2s ease' }}
        />
        <text x="50" y="46" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">{value}</text>
        <text x="50" y="60" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="9">solved</text>
      </svg>
      <span className="ring-label" style={{ color }}>{label}</span>
    </div>
  );
};

const CodingPlatforms = () => {
  const sectionRef = useRef(null);
  const headerRef  = useRef(null);

  // Start with fallback immediately so there's no blank state
  const [stats, setStats] = useState(FALLBACK_STATS);
  const [loading, setLoading] = useState(true);
  const [liveData, setLiveData] = useState(false); // true when we got fresh data

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    );
  }, []);

  useEffect(() => {
    // Try to fetch live data via LeetCode's public GraphQL endpoint
    const fetchLive = async () => {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 6000); // 6s timeout

        const res = await fetch('https://leetcode.com/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            query: `
              query userPublicProfile($username: String!) {
                matchedUser(username: $username) {
                  profile { ranking }
                  submitStatsGlobal {
                    acSubmissionNum {
                      difficulty
                      count
                    }
                  }
                  badges { id displayName icon creationDate }
                }
              }
            `,
            variables: { username: LEETCODE_USERNAME },
          }),
        });

        clearTimeout(timeout);
        const { data } = await res.json();
        const user = data?.matchedUser;

        if (user) {
          const ac = user.submitStatsGlobal.acSubmissionNum;
          const byDiff = (d) => ac.find(x => x.difficulty === d)?.count ?? 0;
          setStats({
            solvedProblem: byDiff('All'),
            easySolved:    byDiff('Easy'),
            mediumSolved:  byDiff('Medium'),
            hardSolved:    byDiff('Hard'),
            ranking: user.profile.ranking,
            badges: user.badges,
          });
          setLiveData(true);
        }
      } catch {
        // Silently fall through — fallback data is already showing
      } finally {
        setLoading(false);
      }
    };

    // Show fallback instantly, then try to refresh
    setLoading(false);
    fetchLive();
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut', delay: i * 0.2 } }),
  };

  return (
    <section className="coding-section section" id="coding" ref={sectionRef}>
      <div className="coding-bg">
        <div className="coding-glow coding-glow-1"></div>
        <div className="coding-glow coding-glow-2"></div>
        <div className="coding-grid-pattern"></div>
      </div>

      <div className="container">
        <h2 className="section-title" ref={headerRef}>
          <span>06.</span> Coding Platforms
        </h2>

        <div className="coding-platforms-grid">

          {/* -------- LEETCODE CARD -------- */}
          <motion.div
            className="platform-card"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            custom={0}
            viewport={{ once: true, margin: '-80px' }}
            style={{ '--platform-color': '#f97316', '--platform-bg': 'rgba(249,115,22,0.08)', '--platform-border': 'rgba(249,115,22,0.3)' }}
          >
            <div className="platform-accent-bar"></div>

            <div className="platform-header">
              <div className="platform-logo">
                <svg viewBox="0 0 24 24" fill="#f97316" width="28" height="28">
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a1.364 1.364 0 0 0 0 1.855l3.854 4.126 5.406 5.788a1.374 1.374 0 0 0 1.922 0l.89-.953a1.374 1.374 0 0 0 0-1.922l-5.406-5.788 3.854-4.126a1.364 1.364 0 0 0 0-1.855L10.41 4.03l-.89-.953a1.374 1.374 0 0 0-.961-.438zm3.023 4.117a1.374 1.374 0 0 0-.961.438L9.139 11.17a1.374 1.374 0 0 0 0 1.922l6.406 6.615a1.374 1.374 0 0 0 1.922 0l2.016-2.079a1.374 1.374 0 0 0 0-1.922l-4.39-4.536 4.39-4.537a1.374 1.374 0 0 0 0-1.922l-2.016-2.079a1.374 1.374 0 0 0-.961-.438z"/>
                </svg>
              </div>
              <div className="platform-info">
                <h3 className="platform-name">LeetCode</h3>
                <p className="platform-handle">@{LEETCODE_USERNAME}</p>
              </div>
              <div className="platform-header-right">
                {liveData && (
                  <span className="live-badge" title="Live data from LeetCode">
                    <span className="live-dot"></span>LIVE
                  </span>
                )}
                <a href={`https://leetcode.com/u/${LEETCODE_USERNAME}/`} target="_blank" rel="noopener noreferrer" className="platform-link" aria-label="Visit LeetCode">
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>

            {/* Solved ring chart */}
            <div className="lc-rings">
              <RingProgress value={stats.easySolved}   max={stats.solvedProblem} color="#22c55e" label="Easy" />
              <div className="ring-total">
                <span className="total-num">{stats.solvedProblem}</span>
                <span className="total-label">Solved</span>
                <CheckCircle size={16} color="#f97316" />
              </div>
              <RingProgress value={stats.mediumSolved} max={stats.solvedProblem} color="#f97316" label="Medium" />
            </div>

            {/* Hard + rank row */}
            <div className="lc-meta-row">
              <div className="lc-meta-item">
                <Flame size={16} color="#ef4444" />
                <span className="lc-meta-val">{stats.hardSolved}</span>
                <span className="lc-meta-lbl">Hard</span>
              </div>
              <div className="lc-meta-item">
                <TrendingUp size={16} color="#f97316" />
                <span className="lc-meta-val">#{stats.ranking?.toLocaleString()}</span>
                <span className="lc-meta-lbl">Global Rank</span>
              </div>
            </div>

            {/* Badges */}
            {stats.badges?.length > 0 && (
              <div className="lc-badges">
                <p className="badges-title"><Award size={14} /> Badges ({stats.badges.length})</p>
                <div className="badges-row">
                  {stats.badges.map(b => (
                    <div className="badge-img-wrap" key={b.id} title={b.displayName}>
                      <img src={b.icon} alt={b.displayName} className="badge-img" loading="lazy" />
                      <span className="badge-name">{b.displayName}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* -------- HACKERRANK CARD -------- */}
          <motion.div
            className="platform-card"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true, margin: '-80px' }}
            style={{ '--platform-color': '#22c55e', '--platform-bg': 'rgba(34,197,94,0.08)', '--platform-border': 'rgba(34,197,94,0.3)' }}
          >
            <div className="platform-accent-bar"></div>

            <div className="platform-header">
              <div className="platform-logo">
                <svg viewBox="0 0 24 24" fill="#22c55e" width="28" height="28">
                  <path d="M12 0c1.285 0 9.75 4.886 10.392 6 .645 1.115.645 11.885 0 13S13.287 24 12 24C10.715 24 2.25 19.114 1.608 18 .963 16.886.963 6.115 1.608 5S10.715 0 12 0zm-.108 5.65L7.765 12l4.127 6.35h1.926l-4.127-6.35 4.127-6.35h-1.926zm4.417 0h-1.926l-4.127 6.35 4.127 6.35h1.926l-4.127-6.35 4.127-6.35z"/>
                </svg>
              </div>
              <div className="platform-info">
                <h3 className="platform-name">HackerRank</h3>
                <p className="platform-handle">@rohit_854</p>
              </div>
              <a href="https://www.hackerrank.com/profile/rohit_854" target="_blank" rel="noopener noreferrer" className="platform-link" aria-label="Visit HackerRank">
                <ExternalLink size={18} />
              </a>
            </div>

            <div className="hr-stats">
              <div className="hr-stat-card">
                <Award size={24} color="#22c55e" />
                <span className="hr-stat-val">1</span>
                <span className="hr-stat-lbl">Certificate</span>
              </div>
              <div className="hr-stat-card">
                <svg viewBox="0 0 24 24" fill="#06b6d4" width="24" height="24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-6h2zm0-8h-2V7h2z"/></svg>
                <span className="hr-stat-val">Python</span>
                <span className="hr-stat-lbl">Basic Certified</span>
              </div>
            </div>

            <div className="hr-cert-banner">
              <Award size={16} />
              Python (Basic) — Nov 2025
            </div>
          </motion.div>

          {/* -------- GEEKSFORGEEKS CARD -------- */}
          <motion.div
            className="platform-card"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            custom={2}
            viewport={{ once: true, margin: '-80px' }}
            style={{ '--platform-color': '#2f8d46', '--platform-bg': 'rgba(47,141,70,0.08)', '--platform-border': 'rgba(47,141,70,0.3)' }}
          >
            <div className="platform-accent-bar"></div>

            <div className="platform-header">
              <div className="platform-logo">
                <svg viewBox="0 0 24 24" fill="#2f8d46" width="30" height="30">
                  <path d="M12.117 19.333c-1.855 0-3.414-.652-4.674-1.957C6.183 16.072 5.55 14.333 5.55 12.16c0-2.185.633-3.924 1.898-5.217 1.265-1.293 2.824-1.94 4.674-1.94a7.12 7.12 0 0 1 3.256.776c1.04.517 1.95 1.233 2.73 2.148l-2.43 2.43a3.97 3.97 0 0 0-1.425-.976 4.39 4.39 0 0 0-1.631-.3c-1.123 0-2.071.393-2.844 1.18-.773.786-1.16 1.844-1.16 3.174 0 1.33.387 2.387 1.16 3.174.773.786 1.721 1.18 2.844 1.18.995 0 1.872-.257 2.63-.772.758-.514 1.265-1.16 1.52-1.936H12.117v-3.136h7.794c.123.517.185 1.05.185 1.597 0 2.22-.65 4.02-1.95 5.4a6.78 6.78 0 0 1-4.881 2.067c-.383 0-.765-.02-1.148-.063z"/>
                </svg>
              </div>
              <div className="platform-info">
                <h3 className="platform-name">GeeksforGeeks</h3>
                <p className="platform-handle">@coderrohit</p>
              </div>
              <a href="https://www.geeksforgeeks.org/profile/coderrohit" target="_blank" rel="noopener noreferrer" className="platform-link" aria-label="Visit GeeksforGeeks">
                <ExternalLink size={18} />
              </a>
            </div>

            <div className="gfg-stats">
              <div className="gfg-main-stat">
                <div className="gfg-score-badge">
                  <span className="gfg-score">150+</span>
                  <span className="gfg-score-unit">Points</span>
                </div>
                <span className="gfg-label">Coding Score</span>
              </div>
              
              <div className="gfg-divider"></div>

              <div className="gfg-sub-stats">
                <div className="gfg-sub-item">
                  <TrendingUp size={20} />
                  <span>Solved</span>
                  <strong className="gfg-val">80+</strong>
                </div>
                <div className="gfg-sub-item">
                  <Award size={20} />
                  <span>Monthly</span>
                  <strong className="gfg-val">#42</strong>
                </div>
              </div>
            </div>

            <div className="gfg-activity-link">
              <a href="https://www.geeksforgeeks.org/profile/coderrohit?tab=activity" target="_blank" rel="noopener noreferrer">
                View Recent Activity <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default CodingPlatforms;
