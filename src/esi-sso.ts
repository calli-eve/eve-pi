import { AccessToken } from "./types";

export const refreshToken = async (
  character: AccessToken,
): Promise<AccessToken> => {
  return fetch(`api/refresh`, {
    method: "POST",
    mode: "cors",
    cache: "no-cache",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
    },
    redirect: "error",
    referrerPolicy: "no-referrer",
    body: JSON.stringify(character),
  }).then((res) => {
    if (res.ok) return res.json();
    else throw new Error("Could not refresh");
  });
};

export const revokeToken = async (
  character: AccessToken,
): Promise<Response> => {
  return fetch(`api/revoke`, {
    method: "POST",
    mode: "cors",
    cache: "no-cache",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
    },
    redirect: "error",
    referrerPolicy: "no-referrer",
    body: JSON.stringify(character),
  });
};

export const loginParameters = (
  selectedScopes: string[],
  EVE_SSO_CLIENT_ID: string,
  EVE_SSO_CALLBACK_URL: string,
) => {
  // crypto.randomUUID() only exists in secure contexts (HTTPS/localhost), so it breaks
  // when the app is opened over plain HTTP on the LAN. getRandomValues works everywhere.
  const state = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
  localStorage.setItem("oauth_state", state);
  return new URLSearchParams({
    response_type: "code",
    redirect_uri: EVE_SSO_CALLBACK_URL,
    client_id: EVE_SSO_CLIENT_ID,
    scope: selectedScopes.join(" "),
    state,
  }).toString();
};

export const eveSwagger = async () => {
  return fetch("https://esi.evetech.net/meta/openapi-3.0.json").then((res) =>
    res.json(),
  );
};
