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
    statusCode: HttpStatus.OK,
    data: data,
    message,
  };
};

export const successWithNoData = (message = `Operation is Successfull`) => {
  return {
    statusCode: HttpStatus.OK,
    message,
  };
};

export const successWithPagination = (
  list: Array<any>,
  totalPages: number,
  currentPage: number,
  perPage: number,
  message = `Operation is Successfull`,
) => {
  return {
    statusCode: HttpStatus.OK,
    data: {
      list,
      totalPages,
      currentPage,
      perPage,
    },
    message,
  };
};

export const errorWithValidation = (list, msg=`Bad Request`) => {
  return {
    statusCode: HttpStatus.BAD_REQUEST,
    messages: list,
    error: msg,
  };
};

export const errorWithUnProcessable = (message) => {
  return {
    statusCode: HttpStatus.UNPROCESSABLE_ENTITY,
    message,
  };
};

export const errorNotFound = (error = '') => {
  return {
    statusCode: HttpStatus.NOT_FOUND,
    error,
    message: `Not Found`,
  };
};

export const errorUnAuthorized = (error = '') => {
  return {
    statusCode: HttpStatus.UNAUTHORIZED,
    error,
    message: `Not Authorized`,
  };
};

export const errorInternalServer = (error = '') => {
  return {
    statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
    error,
    message: `Insernal server error`,
  };
};
