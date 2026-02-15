import type { SignaturePadInstance, SendToAPIOptions } from "./types";

export async function sendToAPI(
  pad: SignaturePadInstance,
  options: SendToAPIOptions
): Promise<Response> {
  const {
    url,
    method = "POST",
    format = "png",
    headers = {},
    metadata = {},
  } = options;

  let data: string;
  switch (format) {
    case "jpeg":
      data = pad.toJPEG();
      break;
    case "svg":
      data = pad.toSVG();
      break;
    case "base64":
      data = pad.toBase64();
      break;
    case "png":
    default:
      data = pad.toPNG();
      break;
  }

  return fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: JSON.stringify({
      signature: data,
      format,
      timestamp: new Date().toISOString(),
      ...metadata,
    }),
  });
}
