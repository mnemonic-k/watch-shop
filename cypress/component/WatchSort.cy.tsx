import { WatchSort } from "@/components/WatchSort";

describe("WatchSort.cy.tsx", () => {
  it("renders sort select", () => {
    const onChange = cy.stub();
    cy.mount(<WatchSort value="price-asc" onChange={onChange} />);

    cy.contains("Price: Low to High").should("exist");
  });

  it("opens dropdown and shows options", () => {
    const onChange = cy.stub();
    cy.mount(<WatchSort value="price-asc" onChange={onChange} />);

    cy.get("button").click();

    cy.contains("Price: High to Low").should("exist");
    cy.contains("Newest First").should("exist");
    cy.contains("Oldest First").should("exist");
    cy.contains("Name: A-Z").should("exist");
  });

  it("calls onChange when selecting option", () => {
    const onChange = cy.stub().as("onChange");
    cy.mount(<WatchSort value="price-asc" onChange={onChange} />);

    cy.get("button").click();

    cy.contains("Price: High to Low").click();

    cy.get("@onChange").should("have.been.calledWith", "price-desc");
  });

  it("shows selected value", () => {
    const onChange = cy.stub();
    cy.mount(<WatchSort value="year-newest" onChange={onChange} />);

    cy.contains("Newest First").should("exist");
  });
});
