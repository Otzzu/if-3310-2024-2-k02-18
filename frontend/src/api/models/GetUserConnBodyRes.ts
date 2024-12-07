/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type GetUserConnBodyRes = {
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
};

