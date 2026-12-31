import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { User } from '../Types/User';
import type { FormPostData } from '../Types/FormPostData';

export async function getToken(
  request: APIRequestContext,
  url: string,
): Promise<string> {
  const response = await getRequest(request, url);
  if (!response.ok()) {
    throw new Error(`GET ${url} failed with status ${response.status()}`);
  }
  const html = await response.text();
  const token = html.match(
    /name="__RequestVerificationToken"[^>]*value="([^"]+)"/i,
  )?.[1];
  if (!token) throw new Error('Anti-forgery token not found');
  return token;
}

export async function registerUser(
  request: APIRequestContext,
  url: string,
  user: User,
  token: string,
): Promise<number> {
  const response = await postRequest(request, url, {
    maxRedirects: 0,
    form: {
      __RequestVerificationToken: token,
      Gender: 'M',
      FirstName: user.firstName,
      LastName: user.lastName,
      Email: user.email,
      Password: user.password,
      ConfirmPassword: user.password,
      'register-button': 'Register',
    },
  });

  return response.status();
}

export async function getRequest(
  request: APIRequestContext,
  url: string,
  timeout = 30_000,
): Promise<APIResponse> {
  return request.get(url, { timeout });
}

export async function postRequest(
  request: APIRequestContext,
  url: string,
  data: FormPostData,
): Promise<APIResponse> {
  return request.post(url, data);
}

export async function checkFooterLinks(
  request: APIRequestContext,
  links: string[],
): Promise<string[]> {
  const failures: string[] = [];
  for (const url of links) {
    const response = await getRequest(request, url, 10_000);
    if (!response.ok()) failures.push(`(${url}): HTTP ${response.status()}`);
  }
  return failures;
}