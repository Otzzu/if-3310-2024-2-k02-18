/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ErrBodyRes } from '../models/ErrBodyRes';
import type { PushLogoutBodyRe } from '../models/PushLogoutBodyRe';
import type { PushSubscriptionBodyReq } from '../models/PushSubscriptionBodyReq';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PushService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns ErrBodyRes Push subscription registered
   * @throws ApiError
   */
  public registerPush({
    requestBody,
  }: {
    requestBody: PushSubscriptionBodyReq,
  }): CancelablePromise<ErrBodyRes> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/push/register',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Validation error`,
      },
    });
  }
  /**
   * @returns ErrBodyRes Push subscription logged out
   * @throws ApiError
   */
  public logoutPush({
    requestBody,
  }: {
    requestBody: PushLogoutBodyRe,
  }): CancelablePromise<ErrBodyRes> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/push/logout',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Validation error`,
      },
    });
  }
}
