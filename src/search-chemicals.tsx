import { getPreferenceValues } from "@raycast/api";
import { ChemicalSearchCommand } from "./components/chemical-search-command";
import { ALL_VENDORS, searchChemicalProviders } from "./core/search-providers";

const searchAllProviders = (rawQuery: string) => searchChemicalProviders(rawQuery, ALL_VENDORS);

export default function SearchChemicalsCommand() {
  const preferences = getPreferenceValues<Preferences.SearchChemicals>();

  return (
    <ChemicalSearchCommand
      vendors={ALL_VENDORS}
      preferences={preferences}
      search={searchAllProviders}
      emptyTitle="Search Korean chemical catalogs"
      emptyDescription="Enter an English chemical name or CAS number to query Daejung, Samchun, and Sigma-Aldrich."
    />
  );
}
