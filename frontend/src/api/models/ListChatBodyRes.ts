/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ListChatBodyRes = {
  success: boolean;
  message: string;
  body: Array<{
    user_data: {
      id: number;
      username: string;
      fullName: string | null;
      profilePhotoPath: string | null;
    };
    message: string;
    fromId: number;
    toId: number;
    timestamp: string;
    id: number;
  }>;
};

