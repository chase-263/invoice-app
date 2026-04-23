import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sidebar" role="banner">

      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          <svg width="28" height="26" viewBox="0 0 28 26" fill="none">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M20.5104 0H7.48961C3.3516 0 0 3.3516 0 7.48961V18.5104C0 22.6484 3.3516 26 7.48961 26H20.5104C24.6484 26 28 22.6484 28 18.5104V7.48961C28 3.3516 24.6484 0 20.5104 0Z"
              fill="#7C5DFA"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M14.0001 4.06445L20.5665 15.7939H14.0001V4.06445Z"
              fill="white"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M13.9999 21.9355L7.43359 10.206H13.9999V21.9355Z"
              fill="white"
              fillOpacity="0.5"
            />
          </svg>
        </div>
      </div>

      {/* Bottom section — theme toggle + avatar */}
      <div className="sidebar-bottom">

        {/* Theme Toggle Button */}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? (
            /* Moon icon — click to go dark */
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M19.502 11.802A9.147 9.147 0 018.198.498a9.15 9.15 0 100 18.3 9.15 9.15 0 0011.304-6.996z"
                fill="#858BB2"
              />
            </svg>
          ) : (
            /* Sun icon — click to go light */
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M10 13.75a3.75 3.75 0 110-7.5 3.75 3.75 0 010 7.5zM10 0a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0V.75A.75.75 0 0110 0zm0 17a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0110 17zM0 10a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H.75A.75.75 0 010 10zm17 0a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5A.75.75 0 0117 10zM2.93 2.93a.75.75 0 011.06 0l1.06 1.06a.75.75 0 01-1.06 1.06L2.93 3.99a.75.75 0 010-1.06zm12.02 12.02a.75.75 0 011.06 0l1.06 1.06a.75.75 0 01-1.06 1.06l-1.06-1.06a.75.75 0 010-1.06zM2.93 17.07a.75.75 0 010-1.06l1.06-1.06a.75.75 0 011.06 1.06l-1.06 1.06a.75.75 0 01-1.06 0zM14.95 4.99a.75.75 0 010-1.06l1.06-1.06a.75.75 0 011.06 1.06l-1.06 1.06a.75.75 0 01-1.06 0z"
                fill="#858BB2"
              />
            </svg>
          )}
        </button>

        {/* Divider */}
        <div className="sidebar-divider" aria-hidden="true"></div>

        {/* Avatar */}
<div className="sidebar-avatar" aria-hidden="true">
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="20" fill="#494E6E"/>
    <circle cx="20" cy="16" r="7" fill="#888EB0"/>
    <path
      d="M6 36c0-7.732 6.268-14 14-14s14 6.268 14 14"
      fill="#888EB0"
    />
  </svg>
</div>
      </div>
    </header>
  );
};

export default Header;