import { MemoryRouter } from "react-router-dom";
import { WatchCard } from "../../src/components/ProductCard";
import { Watch } from "../../src/types/watch/product";

describe("ProductCard.cy.tsx", () => {
  const watch: Watch = {
    id: 1,
    coreInfo: {
      brand: "Rolex",
      collection: "Submariner",
      model: "126610LN",
      name: "Submariner Date",
      year: 2023,
      description:
        "The Rolex Submariner Date 126610LN is the quintessential diver's watch. Featuring a 41mm Oystersteel case and a black Cerachrom bezel, it is powered by the calibre 3235 movement. It's waterproof to 300 meters and remains a symbol of robustness and reliability.",
      imageUrl:
        "https://images.pexels.com/photos/364822/rolex-watch-time-luxury-364822.jpeg?auto=compress&cs=tinysrgb&w=1000",
    },
    commercialInfo: {
      price: 15000,
      currency: "USD",
      condition: "New",
      isLimitedEdition: false,
    },
  };

  it("renders watch details", () => {
    cy.mount(
      <MemoryRouter>
        <WatchCard watch={watch} />
      </MemoryRouter>,
    );

    cy.contains("Submariner Date").should("exist");
    cy.contains("Rolex").should("exist");
    cy.contains("2023").should("exist");
  });

  it("displays formatted price", () => {
    cy.mount(
      <MemoryRouter>
        <WatchCard watch={watch} />
      </MemoryRouter>,
    );

    cy.contains("15,000 USD").should("exist");
  });

  it("renders image", () => {
    cy.mount(
      <MemoryRouter>
        <WatchCard watch={watch} />
      </MemoryRouter>,
    );

    cy.get("img")
      .should("have.attr", "src", watch.coreInfo.imageUrl)
      .and("have.attr", "alt", watch.coreInfo.name);
  });

  it("shows limited edition badge", () => {
    const limitedWatch = {
      ...watch,
      commercialInfo: {
        ...watch.commercialInfo,
        isLimitedEdition: true,
      },
    };

    cy.mount(
      <MemoryRouter>
        <WatchCard watch={limitedWatch} />
      </MemoryRouter>,
    );

    cy.get('[data-cy="limited-edition-badge"]').should("exist");
  });
});
