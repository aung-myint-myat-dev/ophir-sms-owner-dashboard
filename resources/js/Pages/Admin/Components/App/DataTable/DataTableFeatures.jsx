import { createFilteredRowModel, filterFn_includesString, tableFeatures } from "@tanstack/react-table";
import {
  columnFilteringFeature,
  globalFilteringFeature,
} from "@tanstack/react-table";

export const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: {
    includesString: filterFn_includesString,
  }
})