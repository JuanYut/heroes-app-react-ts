import { use, useMemo } from "react";
import { useSearchParams } from "react-router";
import useHeroSummary from "@/heroes/hooks/useHeroSummary";

import { Heart } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CustomJumbotron } from "@/components/custom/CustomJumbotron";
import { HeroStats } from "@/heroes/components/HeroStats";
import { HeroGrid } from "@/heroes/components/HeroGrid";
import { SearchControls } from "../search/ui/SearchControls";
import { CustomPagination } from "@/components/custom/CustomPagination";
import usePaginateHero from "@/heroes/hooks/usePaginateHero";
import { FavoriteHeroContext } from "@/heroes/context/FavoriteHeroContext";

export const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab = searchParams.get("tab") ?? "all";
  const page = searchParams.get("page") ?? "1";
  const limit = searchParams.get("limit") ?? "6";
  const category = searchParams.get("category") ?? "all";

  const selectedTab = useMemo(() => {
    const validTabs = ["all", "favorites", "hero", "villain"];
    return validTabs.includes(activeTab) ? activeTab : "all";
  }, [activeTab]);

  // Custom Hooks
  const { data: heroesResponse } = usePaginateHero(+page, +limit, category);
  const { data: summary } = useHeroSummary();
  // Hooks
  const { favoriteCount, favorites } = use(FavoriteHeroContext);

  console.log({ heroesResponse });

  return (
    <>
      <>
        {/* Header */}
        <CustomJumbotron
          title="Universo de SuperHéroes"
          description="Descubre, explora y administra super héroes y villanos"
        />

        {/* Stats Dashboard */}
        <HeroStats />

        {/* Filter and search */}
        <SearchControls />

        {/* Tabs */}
        <Tabs
          value={selectedTab}
          onValueChange={(value) =>
            setSearchParams((prev) => {
              prev.set("tab", value);
              prev.set("category", value);
              prev.set("page", "1");
              return prev;
            })
          }
          className="mb-8"
        >
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">
              All Characters ({summary?.totalHeroes})
            </TabsTrigger>
            <TabsTrigger value="favorites" className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              {`Favorites (${favoriteCount})`}
            </TabsTrigger>
            <TabsTrigger value="hero">
              Heroes ({summary?.heroCount})
            </TabsTrigger>
            <TabsTrigger value="villain">
              Villains ({summary?.villainCount})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            {/* Mostrar todos los personajes */}
            <HeroGrid heroes={heroesResponse?.heroes ?? []} />
          </TabsContent>
          <TabsContent value="favorites">
            {/* Mostrar todos los favoritos */}
            <HeroGrid heroes={favorites} />
          </TabsContent>
          <TabsContent value="hero">
            {/* Mostrar todos los héroes */}
            <HeroGrid heroes={heroesResponse?.heroes ?? []} />
          </TabsContent>
          <TabsContent value="villain">
            {/* Mostrar todos los villanos */}
            <HeroGrid heroes={heroesResponse?.heroes ?? []} />
          </TabsContent>
        </Tabs>

        {/* Pagination */}
        {selectedTab !== "favorites" && (
          <CustomPagination totalPages={heroesResponse?.pages ?? 0} />
        )}
      </>
    </>
  );
};
