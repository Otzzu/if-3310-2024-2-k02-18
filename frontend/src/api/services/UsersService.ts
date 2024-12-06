/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { GetUserConnBodyRes } from '../models/GetUserConnBodyRes';
import type { GetUserConnReqBodyRes } from '../models/GetUserConnReqBodyRes';
import type { GetUsersBodyRes } from '../models/GetUsersBodyRes';
import type { SelfBodyRes } from '../models/SelfBodyRes';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class UsersService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns GetUserConnBodyRes Success get connection data
   * @throws ApiError
   */
  public getUserConnections({
    userId,
  }: {
    userId: number,
  }): CancelablePromise<GetUserConnBodyRes> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/user/{user_id}/connection',
      path: {
        'user_id': userId,
      },
      errors: {
        400: `Invalid given url`,
        404: `User not found`,
        500: `Failed get connection data`,
      },
    });
  }
  /**
   * @returns GetUsersBodyRes Success get users data
   * @throws ApiError
   */
  public getUsers({
    query,
  }: {
    query?: string,
  }): CancelablePromise<GetUsersBodyRes> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/user',
      query: {
        'query': query,
      },
      errors: {
        500: `Failed get users data`,
      },
    });
  }
  /**
   * @returns GetUserConnReqBodyRes Success get connection request data
   * @throws ApiError
   */
  public getUserConnectionReqs(): CancelablePromise<GetUserConnReqBodyRes> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/user/connection_req',
      errors: {
        400: `Invalid given url`,
        404: `User not found`,
        500: `Failed get connection request data`,
      },
    });
  }
  /**
   * @returns SelfBodyRes Success get users data
   * @throws ApiError
   */
  public self(): CancelablePromise<SelfBodyRes> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/user/self',
      errors: {
        401: `Unauthorized`,
        404: `Failed get users data`,
      },
    });
  }
}
