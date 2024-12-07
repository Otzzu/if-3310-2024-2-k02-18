/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type GetFeedsBodyRes = {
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
    cursor: number | null;
  };
};

