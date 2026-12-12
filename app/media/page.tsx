import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import MediaWall from "@/components/MediaWall";

export const metadata: Metadata = {
  title: "Media",
  description:
    "Media by Wiremesh Design Studio — films and selected frames of the studio's Dhaka projects: residences, offices, showrooms, hotels and restaurants.",
};

export default function MediaPage() {
  return (
    <>
      <PageHero
        eyebrow="Media"
        title={
          <>
            The studio in <span className="serif-italic text-champagne">frame</span>
          </>
        }
        intro="Films and stills from the studio's commissions — walk-throughs of finished houses, and the frames that tell their stories."
        img="/images/living-arch.jpg"
        meta="Films · Frames — Dhaka"
      />

      <MediaWall />
    </>
  );
}
