import React, {useState} from 'react';
import {Compass, ExternalLink, Globe} from 'lucide-react';
import {loadBrowserHistory, saveBrowserHistoryItem} from '../storage/zosDb';

const QUICK_LINKS = [
  {label: 'Wikipedia', url: 'https://www.wikipedia.org'},
  {label: 'MDN Web Docs', url: 'https://developer.mozilla.org'},
  {label: 'DuckDuckGo', url: 'https://duckduckgo.com'},
];

function normalizeSafeHttpUrl(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('data:') || lower.startsWith('vbscript:')) {
    return null;
  }

  const candidate =
    lower.startsWith('http://') || lower.startsWith('https://')
      ? trimmed
      : trimmed.includes('.') && !trimmed.includes(' ')
        ? `https://${trimmed}`
        : `https://duckduckgo.com/?q=${encodeURIComponent(trimmed)}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export const BrowserApp: React.FC = () => {
  const [inputUrl, setInputUrl] = useState('https://www.wikipedia.org');
  const [history, setHistory] = useState<string[]>(() => loadBrowserHistory());
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const safeTargetUrl = normalizeSafeHttpUrl(inputUrl);

  const handleRecordLaunch = (urlToSave: string) => {
    setErrorMsg(null);
    const updated = saveBrowserHistoryItem(urlToSave);
    setHistory(updated);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, urlToSave: string | null) => {
    if (!urlToSave) {
      e.preventDefault();
      setErrorMsg('Enter a valid http:// or https:// web address or search query.');
      return;
    }
    handleRecordLaunch(urlToSave);
  };

  return (
    <div className="flex h-full flex-col gap-5 p-4">
      {/* Address / Search Card */}
      <div className="rounded-2xl border border-slate-900/[0.07] bg-white p-4 dark:border-white/[0.07] dark:bg-[#171B24]">
        <label
          htmlFor="zos-browser-url"
          className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400"
        >
          Web Address or Search
        </label>
        <input
          id="zos-browser-url"
          type="text"
          value={inputUrl}
          onChange={(e) => {
            setInputUrl(e.target.value);
            if (errorMsg) setErrorMsg(null);
          }}
          placeholder="https://example.com or search term"
          className="w-full rounded-xl border border-slate-900/[0.08] bg-[#F4F6FA] px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#8DA9FF] focus:outline-none dark:border-white/[0.08] dark:bg-[#101319] dark:text-slate-100"
        />

        {errorMsg && <p className="mt-2 text-xs text-rose-500">{errorMsg}</p>}

        <a
          href={safeTargetUrl ?? '#'}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => handleLinkClick(e, safeTargetUrl)}
          className="mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#4F6FE8] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#4363DB] active:scale-[0.99] dark:bg-[#8DA9FF] dark:text-[#0C1018] dark:hover:bg-[#9FB7FF]"
        >
          <span>Open in Chrome</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Honest Browser Architecture Explanation */}
      <div className="flex items-start gap-3 rounded-2xl border border-slate-900/[0.07] bg-white p-3.5 dark:border-white/[0.07] dark:bg-[#171B24]">
        <Compass
          className="mt-0.5 h-4 w-4 shrink-0 text-[#6A63A8] dark:text-[#A5A0CF]"
          aria-hidden="true"
        />
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          External websites are launched directly in your device browser to respect website security
          policies and avoid simulated page frames.
        </p>
      </div>

      {/* Quick Shortcuts */}
      <div>
        <h3 className="mb-2.5 px-1 text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
          Quick Shortcuts
        </h3>
        <div className="grid grid-cols-1 gap-2">
          {QUICK_LINKS.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleRecordLaunch(link.url)}
              className="flex min-h-[48px] items-center justify-between rounded-2xl border border-slate-900/[0.07] bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-[#8DA9FF]/40 dark:border-white/[0.07] dark:bg-[#171B24] dark:text-slate-200"
            >
              <span className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-[#4F6FE8] dark:text-[#8DA9FF]" aria-hidden="true" />
                <span>{link.label}</span>
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      {/* Recent Launched URLs */}
      {history.length > 0 && (
        <div>
          <h3 className="mb-2.5 px-1 text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
            Recent
          </h3>
          <div className="flex flex-col gap-1.5">
            {history.map((item) => (
              <a
                key={item}
                href={item}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-slate-900/[0.06] bg-white px-3.5 py-2 text-xs text-slate-600 hover:border-[#8DA9FF]/40 dark:border-white/[0.06] dark:bg-[#171B24] dark:text-slate-300"
              >
                <span className="truncate">{item}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
