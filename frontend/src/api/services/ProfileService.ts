/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class ProfileService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns any Login successful
   * @throws ApiError
   */
  public getProfile({
    userId,
  }: {
    userId: number,
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: {
      id: number;
      username?: string;
      name?: string | null;
      work_history?: string | null;
      skills?: string | null;
      profile_photo?: string;
      connection_count: number;
      relevant_posts: Array<{
        id: number;
        createdAt: string;
        updatedAt: string;
        content: string;
        userId: number;
      }>;
    };
  }> {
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
   * @returns any Update profile successfull
   * @throws ApiError
   */
  public updateProfile({
    userId,
    formData,
  }: {
    userId: number,
    formData?: {
      username: string;
      name: string;
      profile_photo: (Blob | string);
      work_history: string;
      skills: string;
    },
  }): CancelablePromise<{
    success: boolean;
    message: string;
    body: {
      id: number;
      username: string;
      email: string;
      fullName: string | null;
      workHistory: string | null;
      skills: string | null;
      profilePhotoPath: string;
      createdAt: string;
      updatedAt: string;
    };
  }> {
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
