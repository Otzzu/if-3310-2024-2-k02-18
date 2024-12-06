/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChatHistoryBodyRes } from '../models/ChatHistoryBodyRes';
import type { ListChatBodyRes } from '../models/ListChatBodyRes';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class ChatService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns ListChatBodyRes Success get list chat data
   * @throws ApiError
   */
  public getListChat(): CancelablePromise<ListChatBodyRes> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/chat/list',
      errors: {
        404: `User not found`,
        500: `Failed get list chat data`,
      },
    });
  }
  /**
   * @returns ChatHistoryBodyRes Success get chat history data
   * @throws ApiError
   */
  public getChatHistory({
    toId,
  }: {
    toId: number,
  }): CancelablePromise<ChatHistoryBodyRes> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/chat/{to_id}',
      path: {
        'to_id': toId,
      },
      errors: {
        400: `Invalid given url`,
        404: `User not found`,
        500: `Failed get chat history data`,
      },
    });
  }
}
