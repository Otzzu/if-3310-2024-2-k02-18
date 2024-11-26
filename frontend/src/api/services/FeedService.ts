/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class FeedService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns any Create feed successfull
   * @throws ApiError
   */
  public createFeed({
    requestBody,
  }: {
    requestBody?: {
      content: string;
    },
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: {
      id: number;
      createdAt: string;
      updatedAt: string;
      content: string;
      userId: number;
    };
  }> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/feed',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Input data not valid`,
        401: `Cannot create feed for unauthorized user`,
        500: `Failed create feed`,
      },
    });
  }
  /**
   * @returns any Get feed successfull
   * @throws ApiError
   */
  public getFeeds({
    limit,
    cursor,
  }: {
    limit: number,
    cursor?: number,
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: {
      data: Array<{
        id: number | null;
        content: string | null;
        createdAt: string | null;
        updatedAt: string | null;
        userId: number | null;
        userFullName: string | null;
        userUsername: string | null;
        userEmail: string | null;
        userProfile: string | null;
      }>;
      nextCursor?: number;
    };
  }> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/feed',
      query: {
        'limit': limit,
        'cursor': cursor,
      },
      errors: {
        400: `Input url not valid`,
        401: `Cannot update feed for unauthorized user or trying to update a feed that doesn't belong to him`,
        500: `Failed get feed`,
      },
    });
  }
  /**
   * @returns any Update feed successfull
   * @throws ApiError
   */
  public updateFeed({
    postId,
    requestBody,
  }: {
    postId: number,
    requestBody?: {
      content: string;
    },
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: {
      id: number;
      createdAt: string;
      updatedAt: string;
      content: string;
      userId: number;
    };
  }> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/feed/{post_id}',
      path: {
        'post_id': postId,
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Input data not valid`,
        401: `Cannot update feed for unauthorized user or trying to update a feed that doesn't belong to him/her`,
        404: `No feed found with the id given`,
        500: `Failed update feed`,
      },
    });
  }
  /**
   * @returns any Delete feed successfull
   * @throws ApiError
   */
  public deleteFeed({
    postId,
  }: {
    postId: number,
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: {
      id: number;
      createdAt: string;
      updatedAt: string;
      content: string;
      userId: number;
    };
  }> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/feed/{post_id}',
      path: {
        'post_id': postId,
      },
      errors: {
        400: `Input url not valid`,
        401: `Cannot update feed for unauthorized user or trying to update a feed that doesn't belong to him`,
        404: `No feed found with the id given`,
        500: `Failed update feed`,
      },
    });
  }
}
