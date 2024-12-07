/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UpdateProfileBodyRes = {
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
};

