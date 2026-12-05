"use client";

import { useEffect, useRef, useState } from "react";

export function CardActions({ username }: { username: string }) {
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [status, setStatus] = useState("");
  const shareRef = useRef<HTMLDivElement>(null);

  // Close the share menu on outside click / Escape
  useEffect(() => {
    if (!shareOpen) return;
    function onClick(e: MouseEvent) {
      if (shareRef.current && !shareRef.current.contains(e.target as Node)) {
        setShareOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setShareOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [shareOpen]);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/${username}`
      : `/${username}`;

  async function download() {
    setBusy(true);
    setStatus("");
    try {
      const res = await fetch(`/api/og/${encodeURIComponent(username)}`);
      if (!res.ok) throw new Error("Download failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `commitquest-${username}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      setStatus("Could not download the card. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function copyLink() {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function copyBadge() {
    const profile = new URL(shareUrl, window.location.origin);
    const badge = new URL(`/api/badge/${encodeURIComponent(username)}`, profile);
    try {
      await navigator.clipboard.writeText(`[![CommitQuest badge](${badge})](${profile})`);
      setStatus("Badge Markdown copied.");
    } catch {
      setStatus("Could not copy the badge.");
    }
  }

  const shareText = `Check out my CommitQuest character card 🎮⚔️\nWhat class are you?`;

  const SHARE_TARGETS = [
    {
      key: "x",
      label: "X / Twitter",
      icon: "𝕏",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        shareText
      )}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      icon: "in",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        shareUrl
      )}`,
    },
    {
      key: "facebook",
      label: "Facebook",
      icon: "f",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        shareUrl
      )}`,
    },
    {
      key: "reddit",
      label: "Reddit",
      icon: "🅡",
      href: `https://www.reddit.com/submit?url=${encodeURIComponent(
        shareUrl
      )}&title=${encodeURIComponent(shareText)}`,
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      icon: "✆",
      href: `https://wa.me/?text=${encodeURIComponent(
        shareText + " " + shareUrl
      )}`,
    },
  ] as const;

  async function share() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "CommitQuest",
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // user cancelled or unsupported — fall back to menu
      }
    }
    setShareOpen((o) => !o);
  }

  function openShare(href: string) {
    window.open(href, "_blank", "noopener,noreferrer");
    setShareOpen(false);
  }

  return (
    <div className="mx-auto mt-4 max-w-5xl">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={download}
          disabled={busy}
          className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-purple-500 disabled:opacity-50"
        >
          {busy ? "Preparing…" : "⬇ Download PNG"}
        </button>
        <button
          onClick={copyLink}
          className="rounded-lg border border-gray-700 px-4 py-2 text-sm font-semibold text-gray-200 transition hover:border-purple-500"
        >
          {copied ? "✓ Copied!" : "🔗 Copy link"}
        </button>
        <div ref={shareRef} className="relative">
          <button
            onClick={share}
            aria-haspopup="menu"
            aria-expanded={shareOpen}
            className="rounded-lg border border-gray-700 px-4 py-2 text-sm font-semibold text-gray-200 transition hover:border-purple-500"
          >
            ↗ Share
          </button>
          {shareOpen && (
            <div
              role="menu"
              className="absolute left-1/2 z-20 mt-2 w-48 -translate-x-1/2 overflow-hidden rounded-xl border border-gray-700 bg-gray-900 shadow-xl"
            >
              {SHARE_TARGETS.map((t) => (
                <button
                  key={t.key}
                  role="menuitem"
                  onClick={() => openShare(t.href)}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-200 transition hover:bg-purple-600/20"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-gray-800 text-xs font-bold">
                    {t.icon}
                  </span>
                  {t.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          onClick={copyBadge}
          className="rounded-lg border border-gray-700 px-4 py-2 text-sm font-semibold text-gray-200 transition hover:border-purple-500"
        >
          Copy README badge
        </button>
      </div>
      <p role="status" className="mt-2 text-center text-sm text-gray-300">{status}</p>
    </div>
  );
}
