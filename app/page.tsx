import { HomeContent } from "@/components/HomeContent";

type PageProps = {
  searchParams: Promise<{ place?: string | string[] }>;
};

function getPlaceName(place: string | string[] | undefined): string | null {
  if (!place) {
    return null;
  }

  const value = Array.isArray(place) ? place[0] : place;
  const trimmed = value.trim();

  return trimmed || null;
}

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams;
  const place = getPlaceName(params.place);

  return <HomeContent place={place} />;
}
