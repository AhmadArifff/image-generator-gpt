/**
 * Result Pattern standard implementation for safe logic flow.
 * Prevents throwing arbitrary exceptions and allows explicit success/failure handling.
 */
export type Result<T, E = string> = 
  | { isSuccess: true; isFailure: false; data: T; error?: never }
  | { isSuccess: false; isFailure: true; data?: never; error: E };

export const Result = {
  ok<T>(data: T): Result<T, never> {
    return {
      isSuccess: true,
      isFailure: false,
      data
    };
  },

  fail<E = string>(error: E): Result<never, E> {
    return {
      isSuccess: false,
      isFailure: true,
      error
    };
  }
};
