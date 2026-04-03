import { handleApiManifestRequest } from "../server/apiManifest.js";

export default async function handler(request, response) {
  await handleApiManifestRequest(request, response);
}
