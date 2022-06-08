import { HttpStatus } from '@nestjs/common';
// interface successWithData1 {
//   isSuccess: boolean;
//   status: number;
//   data: any;
//   message: string;
// }
export const successWithData = (
  data: any,
  message = `Operation is Successfull`,
) => {
  return {
    status: HttpStatus.OK,
    data: data,
    message,
  };
};

export const successWithNoData = (message = `Operation is Successfull`) => {
  return {
    status: HttpStatus.OK,
    message,
  };
};

export const successWithPagination = (
  list,
  totalPages,
  currentPage,
  perPage,
  message = `Operation is Successfull`,
) => {
  return {
    status: HttpStatus.OK,
    data: {
      list,
      totalPages,
      currentPage,
      perPage,
    },
    message,
  };
};

export const errorWithValidation = (list) => {
  return {
    status: HttpStatus.BAD_REQUEST,
    message: list,
    error: `Bad Request`,
  };
};

export const errorWithUnProcessable = (message) => {
  return {
    status: HttpStatus.UNPROCESSABLE_ENTITY,
    message,
  };
};

export const errorNotFound = (error = '') => {
  return {
    status: HttpStatus.NOT_FOUND,
    error,
    message: `Not Found`,
  };
};

export const errorUnAuthorized = (error = '') => {
  return {
    status: HttpStatus.UNAUTHORIZED,
    error,
    message: `Not Authorized`,
  };
};

export const errorInternalServer = (error = '') => {
  return {
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    error,
    message: `Insernal server error`,
  };
};
