/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { GetProfileBodyRes } from '../models/GetProfileBodyRes';
import type { UpdateProfileBodyReq } from '../models/UpdateProfileBodyReq';
import type { UpdateProfileBodyRes } from '../models/UpdateProfileBodyRes';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class ProfileService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns GetProfileBodyRes Login successful
   * @throws ApiError
   */
  public getProfile({
    userId,
  }: {
    userId: number,
  }): CancelablePromise<GetProfileBodyRes> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/profile/{user_id}',
      path: {
        'user_id': userId,
      },
      errors: {
        400: `Invalid input data`,
        401: `Unauthorized invalid jwt`,
        404: `User not found`,
        500: `Failed get profile data`,
      },
    });
  }
  /**
   * @returns UpdateProfileBodyRes Update profile successfull
   * @throws ApiError
   */
  public updateProfile({
    userId,
    formData,
  }: {
    userId: number,
    formData?: UpdateProfileBodyReq,
  }): CancelablePromise<UpdateProfileBodyRes> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/profile/{user_id}',
      path: {
        'user_id': userId,
      },
      formData: formData,
      mediaType: 'multipart/form-data',
      errors: {
        400: `Input data not valid`,
        401: `Cannot update profile for unauthorized user or trying to update a profile that doesn't belong to him/her`,
        404: `No user found with the id given`,
        500: `Failed update profile`,
      },
    });
  }
}
