'use client';

import { useState, useEffect } from 'react';
import { ArrowUpRight, GitBranch, Globe } from 'lucide-react';
import { getPreviewImageUrl } from '../utils/projectsData';

export default function ProjectPreview({ project, compact = false }) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const isGitHubOnly = !project.url && Boolean(project.repoUrl);
  const previewSrc = getPreviewImageUrl(project);
  const targetUrl = project.url || project.repoUrl;

  useEffect(() => {
    setLoaded(false);
    setErrored(false);
  }, [previewSrc]);

  const hostname = (() => {
    try {
      return targetUrl ? new URL(targetUrl).hostname.replace(/^www\./, '') : '';
    } catch {
      return '';
    }
  })();

  return (
    <a
      href={targetUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title}`}
      className="group absolute inset-0 bg-[#f8f7f4] flex flex-col overflow-hidden"
    >
      {/* Subtle browser / repo bar */}
      {!compact && (
        <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-gray-200/80 shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-gray-300" />
            <span className="w-2 h-2 rounded-full bg-gray-300" />
            <span className="w-2 h-2 rounded-full bg-gray-300" />
          </div>
          <span className="font-mono text-[11px] text-gray-400 truncate max-w-[65%] inline-flex items-center gap-1.5">
            {isGitHubOnly ? (
              <GitBranch className="w-3 h-3 shrink-0" />
            ) : (
              <Globe className="w-3 h-3 shrink-0" />
            )}
            <span className="truncate">{hostname}</span>
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-ink transition-colors shrink-0" />
        </div>
      )}

      {/* Image / Fallback container */}
      <div className="relative flex-1 w-full overflow-hidden bg-[#f8f7f4] flex items-center justify-center">
        {!loaded && !errored && previewSrc && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-surface via-white to-surface" />
        )}

        {previewSrc && !errored ? (
          <img
            src={previewSrc}
            alt={`${project.title} preview`}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            className={`w-full h-full ${
              isGitHubOnly ? 'object-contain p-4 sm:p-6' : 'object-cover object-top'
            } transition-all duration-500 group-hover:scale-[1.02] ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-6">
            <span className="font-serif italic text-2xl text-ink mb-1">
              {project.title}
            </span>
            <span className="font-mono text-xs text-gray-400 inline-flex items-center gap-1">
              <span>{hostname}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        )}
      </div>
    </a>
  );
}
