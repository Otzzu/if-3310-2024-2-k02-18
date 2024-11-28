/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChatHistoryBodyRes } from '../models/ChatHistoryBodyRes';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class ChatService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns ChatHistoryBodyRes Success get chat history data
   * @throws ApiError
   */
  public getChatHistory({
    toId,
    limit,
    cursor,
  }: {
    toId: number,
    limit: number,
    cursor?: string,
  }): CancelablePromise<ChatHistoryBodyRes> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/chat/{to_id}',
      path: {
        'to_id': toId,
      },
      query: {
        'limit': limit,
        'cursor': cursor,
      },
      errors: {
        400: `Invalid given url`,
        404: `User not found`,
        500: `Failed get chat history data`,
      },
    });
  }
}
