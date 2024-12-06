/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FeedBodyReq } from '../models/FeedBodyReq';
import type { GetFeed2BodyRes } from '../models/GetFeed2BodyRes';
import type { GetFeedBodyRes } from '../models/GetFeedBodyRes';
import type { GetFeedsBodyRes } from '../models/GetFeedsBodyRes';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class FeedService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns GetFeedBodyRes Create feed successfull
   * @throws ApiError
   */
  public createFeed({
    requestBody,
  }: {
    requestBody?: FeedBodyReq,
  }): CancelablePromise<GetFeedBodyRes> {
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
   * @returns GetFeedsBodyRes Get feed successfull
   * @throws ApiError
   */
  public getFeeds({
    limit,
    cursor,
  }: {
    limit: number,
    cursor?: number,
  }): CancelablePromise<GetFeedsBodyRes> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/feed',
      query: {
        'limit': limit,
        'cursor': cursor,
      },
      errors: {
        400: `Input url not valid`,
        401: `Unauthorized`,
        500: `Failed get feed`,
      },
    });
  }
  /**
   * @returns GetFeedBodyRes Update feed successfull
   * @throws ApiError
   */
  public updateFeed({
    postId,
    requestBody,
  }: {
    postId: number,
    requestBody?: FeedBodyReq,
  }): CancelablePromise<GetFeedBodyRes> {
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
   * @returns GetFeedBodyRes Delete feed successfull
   * @throws ApiError
   */
  public deleteFeed({
    postId,
  }: {
    postId: number,
  }): CancelablePromise<GetFeedBodyRes> {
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
  /**
   * @returns GetFeed2BodyRes Get feed successfull
   * @throws ApiError
   */
  public getFeed({
    postId,
  }: {
    postId: number,
  }): CancelablePromise<GetFeed2BodyRes> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/feed/{post_id}',
      path: {
        'post_id': postId,
      },
      errors: {
        400: `Input url not valid`,
        401: `Unauthorized`,
        404: `Feed not found`,
      },
    });
  }
}
