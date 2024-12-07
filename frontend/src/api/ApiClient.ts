/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BaseHttpRequest } from './core/BaseHttpRequest';
import type { OpenAPIConfig } from './core/OpenAPI';
import { AxiosHttpRequest } from './core/AxiosHttpRequest';
import { AuthService } from './services/AuthService';
import { ChatService } from './services/ChatService';
import { ConnectionService } from './services/ConnectionService';
import { FeedService } from './services/FeedService';
import { ProfileService } from './services/ProfileService';
import { PushService } from './services/PushService';
import { UsersService } from './services/UsersService';
type HttpRequestConstructor = new (config: OpenAPIConfig) => BaseHttpRequest;
export class ApiClient {
  public readonly auth: AuthService;
  public readonly chat: ChatService;
  public readonly connection: ConnectionService;
  public readonly feed: FeedService;
  public readonly profile: ProfileService;
  public readonly push: PushService;
  public readonly users: UsersService;
  public readonly request: BaseHttpRequest;
  constructor(config?: Partial<OpenAPIConfig>, HttpRequest: HttpRequestConstructor = AxiosHttpRequest) {
    this.request = new HttpRequest({
      BASE: config?.BASE ?? '',
      VERSION: config?.VERSION ?? '1.0.0',
      WITH_CREDENTIALS: config?.WITH_CREDENTIALS ?? false,
      CREDENTIALS: config?.CREDENTIALS ?? 'include',
      TOKEN: config?.TOKEN,
      USERNAME: config?.USERNAME,
      PASSWORD: config?.PASSWORD,
      HEADERS: config?.HEADERS,
      ENCODE_PATH: config?.ENCODE_PATH,
    });
    this.auth = new AuthService(this.request);
    this.chat = new ChatService(this.request);
    this.connection = new ConnectionService(this.request);
    this.feed = new FeedService(this.request);
    this.profile = new ProfileService(this.request);
    this.push = new PushService(this.request);
    this.users = new UsersService(this.request);
  }
}

