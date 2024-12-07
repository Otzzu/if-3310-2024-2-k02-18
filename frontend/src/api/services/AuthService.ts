/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ErrBodyRes } from '../models/ErrBodyRes';
import type { LoginBodyReq } from '../models/LoginBodyReq';
import type { LoginBodyRes } from '../models/LoginBodyRes';
import type { RegisterBodyReq } from '../models/RegisterBodyReq';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class AuthService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns LoginBodyRes Login successful
   * @throws ApiError
   */
  public login({
    requestBody,
  }: {
    requestBody?: LoginBodyReq,
  }): CancelablePromise<LoginBodyRes> {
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
   * @returns LoginBodyRes Register successful and auto login
   * @throws ApiError
   */
  public register({
    requestBody,
  }: {
    requestBody?: RegisterBodyReq,
  }): CancelablePromise<LoginBodyRes> {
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
  /**
   * @returns ErrBodyRes Success logout user
   * @throws ApiError
   */
  public logout(): CancelablePromise<ErrBodyRes> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/logout',
      errors: {
        400: `Logout failed no cookie`,
      },
    });
  }
}
