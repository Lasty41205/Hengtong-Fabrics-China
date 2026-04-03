import { handleHealthRequest } from "../server/healthApi.js";

export default async function handler(request, response) {
  await handleHealthRequest(request, response);
}
