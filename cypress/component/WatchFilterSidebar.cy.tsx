import { WatchFilterSidebar } from "@/components/filters/WatchFilterSidebar";
import { defaultFilters } from "@/data/filters";

describe("WatchFilterSidebar.cy.tsx", () => {
  const filters = {
    brands: new Set(),
    collections: new Set(),
    conditions: new Set(),
    movements: new Set(),
    caseMaterials: new Set(),
    caseDiameter: [20, 55],
    priceRange: [0, 500000],
    yearRange: [1950, 2024],
    currency: "USD",
    limitedEdition: false,
  };

  it("renders filter sidebar", () => {
    const onChange = cy.stub().as("onChange");
    cy.mount(
      <WatchFilterSidebar
        filters={defaultFilters}
        onChange={onChange}
        totalCount={100}
        filteredCount={20}
      />,
    );

    cy.contains("Filters").should("exist");
  });

  it("shows active filter count badge", () => {
    const onChange = cy.stub().as("onChange");
    cy.mount(
      <WatchFilterSidebar
        filters={{
          ...defaultFilters,
          brands: new Set(["Rolex"]),
        }}
        onChange={onChange}
      />,
    );

    cy.get('[data-cy="active-filters-count"]')
      .should("exist")
      .and("contain", "1");
  });

  it("clears filters", () => {
    const onChange = cy.stub().as("onChange");
    cy.mount(
      <WatchFilterSidebar
        filters={{
          ...defaultFilters,
          brands: new Set(["Rolex"]),
        }}
        onChange={onChange}
      />,
    );

    cy.contains("Clear").click();

    cy.get("@onChange").should("have.been.calledWith", filters);
  });
});
