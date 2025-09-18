import cn from "clsx";

type PaginationProps = {
  currentPage: string;
  totalPages: string;
  onPageChange: (page: string) => void;
};

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  return (
    <div className={cn("flex flex-wrap gap-4 justify-center")}>
      {[...Array(Number(totalPages))].map((_, index) => (
        <button
          key={index}
          className={cn({
            "cursor-pointer": index + 1 !== Number(currentPage),
            "cursor-not-allowed opacity-40": index + 1 === Number(currentPage),
          })}
          onClick={() => {
            if (index + 1 === Number(currentPage)) return;
            onPageChange(String(index + 1));
          }}
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
};

export default Pagination;
