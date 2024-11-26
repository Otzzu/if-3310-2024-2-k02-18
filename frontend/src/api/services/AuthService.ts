/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class AuthService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns any Login successful
   * @throws ApiError
   */
  public login({
    requestBody,
  }: {
    requestBody?: {
      identifier: string;
      password: string;
    },
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: {
      token: string;
    };
  }> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/login',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Identifer or password empty`,
        401: `Invalid credentials`,
      },
    });
  }
  /**
   * @returns any Register successful and auto login
   * @throws ApiError
   */
  public register({
    requestBody,
  }: {
    requestBody?: {
      username: string;
      email: string;
      name: string;
      password: string;
    },
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: {
      token: string;
    };
  }> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/register',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `There some input data that not valid`,
        500: `Error create user`,
      },
    });
  }
}
