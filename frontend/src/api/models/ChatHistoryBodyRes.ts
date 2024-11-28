/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ChatHistoryBodyRes = {
  success: boolean;
  message: string;
  body: {
    data: Array<{
      fromId: number;
      toId: number;
      message: string;
      timestamp: string;
      id: number;
    }>;
    nextCursor: string;
  };
};

