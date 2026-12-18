import type {
    Affiliate,
} from "./types";
import SiDiscord from "@icons-pack/svelte-simple-icons/icons/SiDiscord";
import SiInstagram from "@icons-pack/svelte-simple-icons/icons/SiInstagram";
import SiTiktok from "@icons-pack/svelte-simple-icons/icons/SiTiktok";
import SiTwitch from "@icons-pack/svelte-simple-icons/icons/SiTwitch";
import SiX from "@icons-pack/svelte-simple-icons/icons/SiX";
import SiYoutube from "@icons-pack/svelte-simple-icons/icons/SiYoutube";
import { resolve } from "$app/paths";

export const SITE_URL = "https://www.premiersimgl.com";

export const NAV_LINKS = [
    { name: "Home", href: "/" },
    { name: "Standings", href: "/standings" },
    { name: "Calendars", href: "/calendars" }
] as const;

export const FOOTER_LINKS = [
    { name: "Terms", href: resolve("/page/[slug]", { slug: "terms" }) },
    { name: "Privacy", href: resolve("/page/[slug]", { slug: "privacy" }) },
    { name: "Source", href: "https://github.com/PremierSimGL/psgl-site", external: true },
    { name: "Deploys by Vercel", href: "https://vercel.com", external: true }
];

export const DEFAULT_TIMEZONE = "Europe/London";
export const DISCORD_LINK = "https://discord.gg/s9TzzCb";
export const STANDINGS_IMAGE_BASE_URL = "https://i.premiersimgl.com/standings";

export const SOCIAL_LINKS = [
    { icon: SiDiscord, url: resolve("/discord"), name: "Discord" },
    { icon: SiYoutube, url: "https://www.youtube.com/channel/UCJOgL44GC1W1dWLIB7Er-2w?sub_confirmation=1", name: "YouTube" },
    { icon: SiTwitch, url: "https://www.twitch.tv/premiersimgl", name: "Twitch" },
    { icon: SiX, url: "https://x.com/PremierSimGL", name: "X" },
    { icon: SiInstagram, url: "https://www.instagram.com/premiersimgl", name: "Instagram" },
    { icon: SiTiktok, url: "https://www.tiktok.com/@premiersimgl", name: "TikTok" }
];

export const LEAGUE_METADATA = {
    F1: {
        description: "Join the world's largest F1 league. With tiers for every skill level on PC, PlayStation and Xbox.",
        imageWebp: "/leagues/f125-2026.webp"
    },
    GT: {
        description: "Experience competitive Gran Turismo 7 racing.",
        imageWebp: "/leagues/gt7.webp"
    },
    "E-Series": {
        description: "E-Series is a PC team event bringing the biggest and best organisations together.",
        imageWebp: "/leagues/e-series-logo.png"
    }
};

export const PARTNERS: Affiliate[] = [];

export const AFFILIATE_LINKS: Affiliate[] = [];
