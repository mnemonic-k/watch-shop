import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type Props = {
  totalPages: number;
  currentPage: number;
  setPage: (page: number) => void;
  hasPrevPage: boolean;
  hasNextPage: boolean;
};

export function PaginationComponent({
  totalPages,
  currentPage,
  setPage,
  hasNextPage,
  hasPrevPage,
}: Props) {
  return (
    <Pagination>
      <PaginationContent>
        {hasPrevPage && (
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={() => setPage(currentPage - 1)}
            />
          </PaginationItem>
        )}

        {Array.from({ length: totalPages }).map((_, index) => {
          const pageNumber = index + 1;
          return (
            <PaginationItem key={index}>
              <PaginationLink
                href="#"
                isActive={currentPage === pageNumber}
                onClick={() => setPage(pageNumber)}
              >
                {pageNumber}
              </PaginationLink>
            </PaginationItem>
          );
        })}

        {hasNextPage && (
          <PaginationItem>
            <PaginationNext href="#" onClick={() => setPage(currentPage + 1)} />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}
