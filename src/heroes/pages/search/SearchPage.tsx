import { Navigate, useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";

import { searchHeroesAction } from "@/heroes/actions/search-heroes.action";

import { CustomJumbotron } from "@/components/custom/CustomJumbotron";
import { HeroStats } from "@/heroes/components/HeroStats";
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs";
import { HeroGrid } from "@/heroes/components/HeroGrid";
import { SearchControls } from "./ui/SearchControls";

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const name = searchParams.get("name") ?? "";
  const strength = searchParams.get("strength") ?? "";

  const { data: superheroData, isError } = useQuery({
    queryKey: ["searchedHeroes", { name, strength }],
    queryFn: () =>
      searchHeroesAction({
        name,
        strength,
      }),
    staleTime: 1000 * 60 * 5, // 5 minutos.
    enabled: name !== "" || strength !== "",
  });

  if (isError) return <Navigate to="/" />;

  return (
    <>
      <CustomJumbotron
        title="Universo de SuperHéroes"
        description="Descubre, explora y administra super héroes y villanos"
      />
      <CustomBreadcrumbs currentPage="Búsqueda" breadcrumbs={[]} />
      {/* Stats Dashboard */}
      <HeroStats />
      {/* Filter and search */}
      <SearchControls />
      {/* Heroes Buscados */}
      {superheroData ? (
        <HeroGrid heroes={superheroData} />
      ) : (
        <h3>Aquí aparecerán los personajes que busques.</h3>
      )}
    </>
  );
};

export default SearchPage;
