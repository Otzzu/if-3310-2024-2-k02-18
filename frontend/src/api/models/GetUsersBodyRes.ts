/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type GetUsersBodyRes = {
  success: boolean;
  message: string;
  body: Array<{
    id: number;
    username: string;
    email: string;
    fullName: string | null;
    profilePhotoPath: string;
  }>;
};

