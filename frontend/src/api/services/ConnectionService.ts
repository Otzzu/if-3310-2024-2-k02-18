/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class ConnectionService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns any Success make request connection data
   * @throws ApiError
   */
  public makeConnection({
    requestBody,
  }: {
    requestBody?: {
      conn_user_id: number;
    },
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: {
      fromId: number;
      toId: number;
      createdAt: string;
    };
  }> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/connection',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Invalid body request`,
        404: `User not found`,
        500: `Failed make request connection data`,
      },
    });
  }
  /**
   * @returns any Success delete connection data
   * @throws ApiError
   */
  public deleteConnection({
    requestBody,
  }: {
    requestBody?: {
      from_id: number;
    },
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: boolean;
  }> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/connection',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Invalid body request`,
        404: `Connection not found`,
        500: `Failed delete connection data`,
      },
    });
  }
  /**
   * @returns any Success accept connection request data
   * @throws ApiError
   */
  public acceptConnection({
    requestBody,
  }: {
    requestBody?: {
      from_id: number;
    },
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: boolean;
  }> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/connection/accept',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Invalid body request`,
        404: `Connection request not found`,
        500: `Failed accept connection request data`,
      },
    });
  }
  /**
   * @returns any Success reject connection request data
   * @throws ApiError
   */
  public rejectConnection({
    requestBody,
  }: {
    requestBody?: {
      from_id: number;
    },
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: boolean;
  }> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/connection/reject',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Invalid body request`,
        404: `Connection request not found`,
        500: `Failed reject connection request data`,
      },
    });
  }
  /**
   * @returns any Success check connection
   * @throws ApiError
   */
  public checkConnection({
    requestBody,
  }: {
    requestBody?: {
      from_id: number;
    },
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: string;
  }> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/connection/check',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Invalid body request`,
        500: `Failed check connection`,
      },
    });
  }
}
