import { WatchSearch } from "@/components/WatchSearch";

describe("WatchSearch.cy.tsx", () => {
  it("shows total watches count", () => {
    cy.mount(
      <WatchSearch value="" onChange={() => {}} total={100} filtered={20} />,
    );

    cy.contains("100 watches").should("exist");
  });

  it("shows filtered count when value exists", () => {
    cy.mount(
      <WatchSearch
        value="Rolex"
        onChange={() => {}}
        total={100}
        filtered={5}
      />,
    );

    cy.contains("5 of 100").should("exist");
  });

  it("calls onChange when typing", () => {
    const onChange = cy.stub().as("onChange");
    cy.mount(
      <WatchSearch value="" onChange={onChange} total={100} filtered={100} />,
    );

    cy.get("input").type("Rolex");

    cy.get("@onChange").should("have.callCount", 5);
  });

  it("shows clear button when value is not empty", () => {
    cy.mount(
      <WatchSearch
        value="Rolex"
        onChange={() => {}}
        total={100}
        filtered={5}
      />,
    );

    cy.get("button").should("exist");
  });

  it("hides clear button when value is empty", () => {
    cy.mount(
      <WatchSearch value="" onChange={() => {}} total={100} filtered={100} />,
    );

    cy.get("button").should("not.exist");
  });

  it("clears search", () => {
    const onChange = cy.stub().as("onChange");
    cy.mount(
      <WatchSearch
        value="Rolex"
        onChange={onChange}
        total={100}
        filtered={5}
      />,
    );

    cy.get("button").click();

    cy.get("@onChange").should("have.been.calledWith", "");
  });

  it("shows total count for whitespace value", () => {
    cy.mount(
      <WatchSearch value="   " onChange={() => {}} total={100} filtered={5} />,
    );

    cy.contains("100 watches").should("exist");
  });
});
