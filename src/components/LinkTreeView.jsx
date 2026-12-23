"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import QRCode from "qrcode";
import { track } from "@vercel/analytics";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Calendar,
  Camera,
  Check,
  ChevronRight,
  Copy,
  Download,
  FolderOpen,
  Globe,
  Mail,
  MapPin,
  Mic,
  Play,
  QrCode,
  Rocket,
  Share2,
  Shirt,
  Sparkles,
  Trophy,
  Users,
  X,
} from "lucide-react";
import {
  BsFacebook,
  BsInstagram,
  BsLinkedin,
  BsYoutube,
} from "react-icons/bs";
import {
  announcement,
  featuredLinks,
  linkSections,
  linktreeProfile,
  socialLinks,
  youtubeSpotlight,
} from "@/config/links";

const ICON_MAP = {
  instagram: BsInstagram,
  youtube: BsYoutube,
  linkedin: BsLinkedin,
  facebook: BsFacebook,
  mail: Mail,
  sparkles: Sparkles,
  folder: FolderOpen,
  calendar: Calendar,
  rocket: Rocket,
  trophy: Trophy,
  camera: Camera,
  globe: Globe,
  mic: Mic,
  briefcase: Briefcase,
  shirt: Shirt,
  users: Users,
};

const FILTER_TABS = [
  { id: "all", label: "All Links" },
  { id: "featured", label: "Featured" },
  { id: "events", label: "Events" },
  { id: "gallery", label: "Drive Media" },
  { id: "explore", label: "Explore" },
];

const BADGE_STYLES = {
  Flagship: "bg-neutral-950 text-yellow-300 border-neutral-800",
  Live: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30",
  YouTube: "bg-red-500/10 text-red-600 border-red-500/20",
  Drive: "bg-amber-500/15 text-amber-800 border-amber-500/30",
  Photos: "bg-amber-500/10 text-amber-700 border-amber-500/25",
  Soon: "bg-neutral-100 text-neutral-600 border-neutral-200",
};

function renderIcon(iconKey, className) {
  const IconComponent = ICON_MAP[iconKey] ?? Globe;
  return <IconComponent className={className} aria-hidden="true" />;
}

/**
 * Fires a custom Vercel Analytics event without interrupting navigation if
 * analytics is unavailable or blocked.
 */
function trackLinkClick({ id, title, category, href }) {
  try {
    track("linktree_click", {
      id: id ?? "unknown",
      title: title ?? "unknown",
      category: category ?? "general",
      href: href ?? "",
    });
  } catch {
    // Keep navigation resilient when analytics scripts are blocked.
  }
}

/**
 * Wraps internal routes with Next.js Link and external URLs with an accessible
 * anchor tag opening in a new tab.
 */
function SmartLink({ href, external, className, onClick, children, ...props }) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={onClick} {...props}>
      {children}
    </Link>
  );
}

/**
 * Renders an individual Linktree card supporting both internal Next.js routes
 * and external URLs with uniform styling, analytics tracking, and motion feedback.
 */
function LinkCard({ item, category, featured = false, index = 0 }) {
  const badgeClass =
    BADGE_STYLES[item.badge] ??
    "bg-yellow-400/20 text-amber-800 border-yellow-400/40";

  const cardClasses = clsx(
    "group relative flex w-full items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 transition-all duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2",
    featured
      ? "border-amber-300/80 bg-gradient-to-r from-amber-50 via-yellow-50/90 to-white shadow-sm hover:border-amber-400 hover:shadow-md"
      : "border-neutral-200/90 bg-white/95 shadow-2xs hover:border-amber-300 hover:bg-amber-50/30 hover:shadow-md"
  );

  const iconWrapperClasses = clsx(
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
    featured
      ? "bg-gradient-to-br from-yellow-400 to-amber-500 text-neutral-950 shadow-xs"
      : "bg-neutral-100 text-neutral-800 group-hover:bg-yellow-100 group-hover:text-amber-900"
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.04, 0.3) }}
      whileTap={{ scale: 0.985 }}
    >
      <SmartLink
        href={item.href}
        external={item.external}
        className={cardClasses}
        onClick={() =>
          trackLinkClick({
            id: item.id,
            title: item.title,
            category,
            href: item.href,
          })
        }
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <div className={iconWrapperClasses}>
            {renderIcon(item.icon, "h-5 w-5")}
          </div>
          <div className="min-w-0 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <span className="truncate text-sm font-semibold text-neutral-950 sm:text-base">
                {item.title}
              </span>
              {item.badge ? (
                <span
                  className={clsx(
                    "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold tracking-wide",
                    badgeClass
                  )}
                >
                  {item.badge}
                </span>
              ) : null}
            </div>
            {item.subtitle ? (
              <p className="mt-0.5 line-clamp-1 text-xs text-neutral-600 sm:text-sm">
                {item.subtitle}
              </p>
            ) : null}
          </div>
        </div>

        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-all duration-200 group-hover:bg-neutral-950 group-hover:text-white">
          {item.external ? (
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
      </SmartLink>
    </motion.div>
  );
}

/**
 * Active announcement / registration banner shown at the top of the Linktree
 * when `announcement.active` is true in `src/config/links.js`.
 */
function AnnouncementBanner({ data }) {
  if (!data?.active) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="mt-6"
    >
      <SmartLink
        href={data.href}
        external={data.external}
        onClick={() =>
          trackLinkClick({
            id: "announcement-banner",
            title: data.title,
            category: "announcement",
            href: data.href,
          })
        }
        className="group relative block overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 p-4 text-white shadow-md transition hover:border-yellow-400/60 hover:shadow-lg"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-yellow-400/15 blur-2xl"
        />
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-400/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-yellow-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                {data.tag}
              </span>
            </div>
            <h2 className="mt-2 text-sm font-bold text-white sm:text-base">
              {data.title}
            </h2>
            {data.description ? (
              <p className="mt-1 text-xs leading-relaxed text-neutral-300">
                {data.description}
              </p>
            ) : null}
          </div>

          <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-yellow-400 px-3 py-1.5 text-xs font-bold text-neutral-950 transition group-hover:bg-yellow-300">
            {data.actionLabel}
            {data.external ? (
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </span>
        </div>
      </SmartLink>
    </motion.div>
  );
}

/**
 * YouTube / Podcast spotlight card with optional inline video playback when
 * `youtubeSpotlight.videoId` is configured.
 */
function YouTubeSpotlightCard({ data }) {
  const [showPlayer, setShowPlayer] = useState(false);

  if (!data?.enabled) return null;

  const hasEmbedVideo = Boolean(data.videoId && data.videoId.trim());

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="overflow-hidden rounded-2xl border border-red-200/80 bg-gradient-to-br from-red-50/70 via-white to-amber-50/40 p-4 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white shadow-xs">
            <BsYoutube className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="inline-flex items-center rounded-full bg-red-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              {data.badge}
            </span>
            <h3 className="mt-1 truncate text-sm font-bold text-neutral-950 sm:text-base">
              {data.title}
            </h3>
            <p className="line-clamp-1 text-xs text-neutral-600">
              {data.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {hasEmbedVideo ? (
            <button
              type="button"
              onClick={() => {
                setShowPlayer((prev) => !prev);
                trackLinkClick({
                  id: "youtube-spotlight-toggle",
                  title: data.title,
                  category: "spotlight",
                  href: data.channelUrl,
                });
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-700"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              {showPlayer ? "Hide Player" : "Watch Here"}
            </button>
          ) : null}

          <a
            href={data.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackLinkClick({
                id: "youtube-spotlight-channel",
                title: data.channelHandle,
                category: "spotlight",
                href: data.channelUrl,
              })
            }
            className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 transition hover:border-red-300 hover:text-red-700"
          >
            {data.channelHandle}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {hasEmbedVideo && showPlayer ? (
        <div className="mt-3 overflow-hidden rounded-xl border border-neutral-200 bg-black aspect-video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${data.videoId.trim()}`}
            title={data.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      ) : null}
    </motion.div>
  );
}

/**
 * Modal displaying a scannable QR code for the Linktree URL with one-click
 * PNG and SVG downloads for posters and event standees.
 */
function QrCodeModal({ open, onClose, url }) {
  const [qrPng, setQrPng] = useState("");
  const [qrSvg, setQrSvg] = useState("");

  useEffect(() => {
    if (!open || !url) return;

    let cancelled = false;
    Promise.all([
      QRCode.toDataURL(url, {
        width: 512,
        margin: 2,
        color: { dark: "#0a0a0a", light: "#ffffff" },
      }),
      QRCode.toString(url, {
        type: "svg",
        margin: 2,
        color: { dark: "#0a0a0a", light: "#ffffff" },
      }),
    ])
      .then(([pngData, svgData]) => {
        if (!cancelled) {
          setQrPng(pngData);
          setQrSvg(svgData);
        }
      })
      .catch(() => {
        // Ignore transient generation errors if modal closes mid-render.
      });

    return () => {
      cancelled = true;
    };
  }, [open, url]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const triggerDownload = (href, filename) => {
    const link = document.createElement("a");
    link.href = href;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleDownloadPng = () => {
    if (!qrPng) return;
    triggerDownload(qrPng, "ecell-svnit-links-qr.png");
    trackLinkClick({
      id: "qr-download-png",
      title: "Download QR PNG",
      category: "utility",
      href: url,
    });
  };

  const handleDownloadSvg = () => {
    if (!qrSvg) return;
    const blob = new Blob([qrSvg], { type: "image/svg+xml;charset=utf-8" });
    const objectUrl = URL.createObjectURL(blob);
    triggerDownload(objectUrl, "ecell-svnit-links-qr.svg");
    URL.revokeObjectURL(objectUrl);
    trackLinkClick({
      id: "qr-download-svg",
      title: "Download QR SVG",
      category: "utility",
      href: url,
    });
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/60 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="qr-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-3xl border border-neutral-200 bg-white p-6 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close QR modal"
              className="absolute right-4 top-4 rounded-full p-2 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-950"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-2xl bg-yellow-400/20 text-amber-800">
              <QrCode className="h-5 w-5" aria-hidden="true" />
            </div>

            <h2
              id="qr-modal-title"
              className="mt-3 text-lg font-extrabold text-neutral-950"
            >
              E-Cell SVNIT Link Hub QR
            </h2>
            <p className="mt-1 text-xs text-neutral-600">
              Scan or download for posters, standees, and event slides.
            </p>

            <div className="mx-auto mt-5 flex h-56 w-56 items-center justify-center rounded-2xl border border-neutral-200 bg-white p-3 shadow-inner">
              {qrPng ? (
                <Image
                  src={qrPng}
                  alt="QR code for E-Cell SVNIT Link Hub"
                  width={200}
                  height={200}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              ) : (
                <span className="text-xs text-neutral-400">
                  Generating QR...
                </span>
              )}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={!qrPng}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-neutral-950 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download PNG
              </button>
              <button
                type="button"
                onClick={handleDownloadSvg}
                disabled={!qrSvg}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-xs font-semibold text-neutral-900 transition hover:border-amber-400 hover:bg-amber-50 disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download SVG
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/**
 * Mobile-first Linktree hub for E-Cell SVNIT displaying profile branding,
 * quick socials, one-tap email copy, QR modal, announcement banner, YouTube
 * spotlight, and filterable link sections.
 */
export default function LinkTreeView() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [copiedShare, setCopiedShare] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [currentUrl, setCurrentUrl] = useState("");

  const shareTimerRef = useRef(null);
  const emailTimerRef = useRef(null);

  useEffect(() => {
    setCurrentUrl(window.location.href);
    return () => {
      if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
      if (emailTimerRef.current) clearTimeout(emailTimerRef.current);
    };
  }, []);

  const handleShare = async () => {
    const shareUrl = currentUrl || window.location.href;
    trackLinkClick({
      id: "share-link-hub",
      title: "Share Link Hub",
      category: "utility",
      href: shareUrl,
    });

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${linktreeProfile.name} | Official Links`,
          text: linktreeProfile.tagline,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
      shareTimerRef.current = setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      // Clipboard unavailable in restricted contexts.
    }
  };

  const handleCopyEmail = async () => {
    if (!linktreeProfile.email) return;
    trackLinkClick({
      id: "copy-official-email",
      title: linktreeProfile.email,
      category: "utility",
      href: `mailto:${linktreeProfile.email}`,
    });

    try {
      await navigator.clipboard.writeText(linktreeProfile.email);
      setCopiedEmail(true);
      if (emailTimerRef.current) clearTimeout(emailTimerRef.current);
      emailTimerRef.current = setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${linktreeProfile.email}`;
    }
  };

  const showFeatured = activeFilter === "all" || activeFilter === "featured";
  const visibleSections = linkSections.filter(
    (section) => activeFilter === "all" || activeFilter === section.id
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-amber-50/70 via-white to-neutral-100 text-neutral-900">
      {/* Subtle brand ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-yellow-300/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-0 h-64 w-64 rounded-full bg-amber-200/25 blur-3xl"
      />

      <div className="relative mx-auto flex min-h-screen w-full max-w-lg flex-col px-4 pb-10 pt-5 sm:px-6">
        {/* Top Utility Bar */}
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-neutral-700 shadow-2xs transition hover:border-neutral-300 hover:text-neutral-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Main Site
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              aria-label="Show QR code"
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-neutral-700 shadow-2xs transition hover:border-amber-300 hover:bg-amber-50 hover:text-neutral-950"
            >
              <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
              <span>QR</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              aria-label="Share link hub"
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-neutral-700 shadow-2xs transition hover:border-amber-300 hover:bg-amber-50 hover:text-neutral-950"
            >
              {copiedShare ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Profile Header */}
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 flex flex-col items-center text-center"
        >
          <div className="relative">
            <div className="rounded-full bg-gradient-to-tr from-yellow-400 via-amber-400 to-yellow-200 p-1 shadow-md">
              <div className="relative h-24 w-24 overflow-hidden rounded-full bg-white">
                <Image
                  src={linktreeProfile.avatar}
                  alt={linktreeProfile.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-amber-300 bg-neutral-950 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-yellow-300 shadow-xs">
              {linktreeProfile.badge}
            </span>
          </div>

          <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
            {linktreeProfile.name}
          </h1>

          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-neutral-600">
            <span>{linktreeProfile.handle}</span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
              {linktreeProfile.location}
            </span>
          </div>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-600">
            {linktreeProfile.bio}
          </p>

          {/* One-Tap Email Copy Pill */}
          {linktreeProfile.email ? (
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email ${linktreeProfile.email}`}
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50/80 px-3.5 py-1 text-xs font-semibold text-amber-900 transition hover:border-amber-300 hover:bg-amber-100/80"
            >
              <Mail className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
              <span>{linktreeProfile.email}</span>
              {copiedEmail ? (
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <Check className="h-3 w-3" aria-hidden="true" />
                  Copied
                </span>
              ) : (
                <Copy className="h-3 w-3 text-amber-700/80" aria-hidden="true" />
              )}
            </button>
          ) : null}

          {/* Social Icons Row */}
          <ul
            aria-label="Social media profiles"
            className="mt-5 flex flex-wrap items-center justify-center gap-3"
          >
            {socialLinks.map((social) => {
              const isExternal = social.href.startsWith("http");
              return (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={`${social.title} (${social.handle})`}
                    title={social.title}
                    onClick={() =>
                      trackLinkClick({
                        id: `social-${social.id}`,
                        title: social.title,
                        category: "social",
                        href: social.href,
                      })
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-800 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-amber-400 hover:bg-amber-50 hover:text-neutral-950"
                  >
                    {renderIcon(social.icon, "h-4 w-4")}
                  </a>
                </li>
              );
            })}
          </ul>
        </motion.header>

        {/* Active Announcement Banner */}
        <AnnouncementBanner data={announcement} />

        {/* Category Filter Tabs */}
        <nav
          aria-label="Link categories"
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={clsx(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200",
                  isActive
                    ? "bg-neutral-950 text-yellow-300 shadow-xs"
                    : "border border-neutral-200 bg-white/80 text-neutral-600 hover:border-neutral-300 hover:text-neutral-950"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Main Link Stack */}
        <div className="mt-6 flex-1 space-y-7">
          {showFeatured ? (
            <section aria-labelledby="featured-heading" className="space-y-3">
              <div className="flex items-center gap-2 px-1">
                <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
                <h2
                  id="featured-heading"
                  className="text-xs font-bold uppercase tracking-wider text-neutral-500"
                >
                  Featured &amp; Highlights
                </h2>
              </div>

              <YouTubeSpotlightCard data={youtubeSpotlight} />

              <div className="space-y-3">
                {featuredLinks.map((item, idx) => (
                  <LinkCard
                    key={item.id}
                    item={item}
                    category="featured"
                    featured
                    index={idx}
                  />
                ))}
              </div>
            </section>
          ) : null}

          {visibleSections.map((section) => (
            <section key={section.id} aria-labelledby={`section-${section.id}`}>
              <h2
                id={`section-${section.id}`}
                className="mb-3 px-1 text-xs font-bold uppercase tracking-wider text-neutral-500"
              >
                {section.title}
              </h2>
              <div className="space-y-3">
                {section.items.map((item, idx) => (
                  <LinkCard
                    key={item.id}
                    item={item}
                    category={section.id}
                    index={idx}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Minimal Footer */}
        <footer className="mt-10 border-t border-neutral-200/80 pt-5 text-center text-xs text-neutral-500">
          <p className="font-semibold text-neutral-700">
            © {new Date().getFullYear()} {linktreeProfile.name}
          </p>
          <p className="mt-1">
            {linktreeProfile.tagline} •{" "}
            <Link
              href="/dev-team"
              className="font-medium text-amber-700 underline-offset-2 hover:underline"
            >
              Technical Team
            </Link>
          </p>
        </footer>
      </div>

      <QrCodeModal
        open={qrOpen}
        onClose={() => setQrOpen(false)}
        url={currentUrl}
      />
    </div>
  );
}
