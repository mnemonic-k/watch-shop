import { PaginationComponent } from "@/components/Pagination";

describe("Pagination.cy.tsx", () => {
  it("renders correct number of pages", () => {
    const setPage = cy.stub();
    cy.mount(
      <PaginationComponent
        totalPages={5}
        currentPage={1}
        setPage={setPage}
        hasNextPage={true}
        hasPrevPage={false}
      />,
    );

    cy.contains("1").should("exist");
    cy.contains("2").should("exist");
    cy.contains("3").should("exist");
    cy.contains("4").should("exist");
    cy.contains("5").should("exist");
  });

  it("shows previous button when hasPrevPage is true", () => {
    const setPage = cy.stub();
    cy.mount(
      <PaginationComponent
        totalPages={3}
        currentPage={2}
        setPage={setPage}
        hasNextPage={true}
        hasPrevPage={true}
      />,
    );

    cy.contains("Previous").should("exist");
  });

  it("hides previous button when hasPrevPage is false", () => {
    const setPage = cy.stub();
    cy.mount(
      <PaginationComponent
        totalPages={3}
        currentPage={1}
        setPage={setPage}
        hasNextPage={true}
        hasPrevPage={false}
      />,
    );

    cy.contains("Previous").should("not.exist");
  });

  it("shows next button when hasNextPage is true", () => {
    const setPage = cy.stub();
    cy.mount(
      <PaginationComponent
        totalPages={3}
        currentPage={2}
        setPage={setPage}
        hasNextPage={true}
        hasPrevPage={true}
      />,
    );

    cy.contains("Next").should("exist");
  });

  it("calls setPage when page number clicked", () => {
    const setPage = cy.stub().as("setPage");
    cy.mount(
      <PaginationComponent
        totalPages={5}
        currentPage={1}
        setPage={setPage}
        hasNextPage={true}
        hasPrevPage={false}
      />,
    );

    cy.contains("3").click();

    cy.get("@setPage").should("have.been.calledWith", 3);
  });

  it("calls setPage with next page", () => {
    const setPage = cy.stub().as("setPage");
    cy.mount(
      <PaginationComponent
        totalPages={5}
        currentPage={2}
        setPage={setPage}
        hasNextPage={true}
        hasPrevPage={false}
      />,
    );
    cy.contains("Next").click();

    cy.get("@setPage").should("have.been.calledWith", 3);
  });

  it("calls setPage with previous page", () => {
    const setPage = cy.stub().as("setPage");
    cy.mount(
      <PaginationComponent
        totalPages={5}
        currentPage={3}
        setPage={setPage}
        hasNextPage={true}
        hasPrevPage={true}
      />,
    );

    cy.contains("Previous").click();

    cy.get("@setPage").should("have.been.calledWith", 2);
  });
});
