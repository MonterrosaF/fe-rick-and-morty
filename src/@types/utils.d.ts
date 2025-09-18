declare global {
  type Optional<T> = T | undefined;
  type Nullable<T> = T | null;

  type TPagination = {
    count: number;
    pages: number;
    next: Nullable<string>;
    prev: Nullable<string>;
  };
}
export {};
