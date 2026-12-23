import LinkTreeView from "@/components/LinkTreeView";
import { constructMetadata } from "@/config/site";

export const metadata = constructMetadata({
  title: "Links | E-Cell SVNIT",
  description:
    "All official E-Cell SVNIT links in one place — events, YouTube channel, Google Drive event galleries, podcasts, opportunities, and socials.",
  url: "https://www.ecellsvnit.vercel.app/links",
});

export default function LinksPage() {
  return <LinkTreeView />;
}
