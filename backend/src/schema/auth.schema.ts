import { z } from "zod";

export const LoginReqSchema = z.object({
  identifier: z.string().min(1, "identifier is required"),
  password: z.string().min(8).max(10),
}).openapi("LoginBodyReq");

export const LoginResSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  body: z.object({
    token: z.string(),
  }),
}).openapi("LoginBodyRes");

export const HeaderSetCookieSchema = z.object({
  "set-cookie": z.string().openapi({
    example:
      "auth_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InVzZXIiLCJpYXQiOjE2NzQ0MDQwNjAsImV4cCI6MTY3NDQwNzY2MH0.m0FjKPrtbHJmQW8MSF5BGLOHkh6XqkfhXtFP5IwPXzI; SameSite=Strict; Max-Age=3600",
  }),
}).openapi("HeaderSetCookie");

export const RegisterReqSchema = z.object({
  username: z.string().min(1, "Username is required"),
  email: z.string().email("Invalid email address"),
  name: z.string().min(1, "Name is required"),
  password: z.string().min(8).max(10),
}).openapi("RegisterBodyReq");


