/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type GetProfileBodyRes = {
  success: boolean;
  message: string;
  body: {
    id: number;
    username?: string;
    fullName?: string | null;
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
};

