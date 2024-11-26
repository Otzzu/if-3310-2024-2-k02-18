/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class UsersService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns any Success get connection data
   * @throws ApiError
   */
  public getUserConnections({
    userId,
  }: {
    userId: number,
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: {
      user_connection: Array<{
        id: number;
        username: string;
        email: string;
        fullName: string | null;
        profilePhotoPath: string;
        fromId: number;
        toId: number;
        connCreatedAt: string;
      }>;
      id: number;
      fullName: string | null;
      profilePhotoPath: string;
      username: string;
      email: string;
    };
  }> {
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
   * @returns any Success get users data
   * @throws ApiError
   */
  public getUsers({
    query,
  }: {
    query?: string,
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: Array<{
      id: number;
      username: string;
      email: string;
      fullName: string | null;
      profilePhotoPath: string;
    }>;
  }> {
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
   * @returns any Success get connection request data
   * @throws ApiError
   */
  public getUserConnectionReqs(): CancelablePromise<{
    success: boolean;
    message: string;
    body: {
      connection_req: Array<{
        id: number;
        username: string;
        email: string;
        fullName: string | null;
        profilePhotoPath: string;
      }>;
      id: number;
      username: string;
      email: string;
      fullName: string | null;
      profilePhotoPath: string;
    };
  }> {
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
   * @returns any Success get users data
   * @throws ApiError
   */
  public self(): CancelablePromise<{
    success: boolean;
    message: string;
    body: {
      id?: number;
      username: string;
      email: string;
      fullName?: string | null;
      profilePhotoPath: string;
    };
  }> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/user/self',
      errors: {
        404: `Failed get users data`,
      },
    });
  }
}
