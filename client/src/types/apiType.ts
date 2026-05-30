export type SimpleApiResult = {
  success: boolean;
  message: string;
};

export type DynamicApiResult<T> =
  | {
      success: true;
      message: T;
    }
  | {
      success: false;
      message: string;
    };
