import { app, HttpResponse } from "@azure/functions";
import { FunctionNames } from "../../utils/constants";
import { createContainer } from "../../services/blobService";

//add zod validation
interface CreateContainerRq {
  name: string;
}

app.http(FunctionNames.CREATE_CONTAINER, {
  methods: ["POST"],
  authLevel: "function",
  handler: async (req) => {
    try {
      const request = (await req.json()) as CreateContainerRq;
      const result = await createContainer(request.name);
      const response = new HttpResponse({
        jsonBody: { body: { sucess: true, data: result, error: null } },
      });
      return response;
    } catch (error) {
      const response = new HttpResponse({
        jsonBody: { status: 500, body: { success: false, data: null, error } },
      });
      return response;
    }
  },
});
