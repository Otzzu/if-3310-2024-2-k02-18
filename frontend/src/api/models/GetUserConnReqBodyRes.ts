/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type GetUserConnReqBodyRes = {
  success: boolean;
  message: string;
  body: {
    connection_req: Array<{
      id: number;
      username: string;
      email: string;
      fullName: string | null;
      profilePhotoPath: string;
      connReqCreatedAt: string;
    }>;
    id: number;
    username: string;
    email: string;
    fullName: string | null;
    profilePhotoPath: string;
  };
};

