import { app, HttpResponse } from "@azure/functions";
import { FunctionNames, ResponseStatuses } from "../../utils/constants";
import { createContainer } from "../../services/blobService";
import z from "zod"

const nameRegex = /^[a-z0-9](?:[a-z0-9]|-(?!-)){2,62}$/;

const CreateContainerRqSchema = z.object({
  name:z.string()
    .min(3, {message:"Must be at least 3 characters"})
    .max(63, {message: "Must be at most 63 characters"})
    .regex(nameRegex, {message:"Must start with a letter or number"})
})

type CreateContainerRq = z.infer<typeof CreateContainerRqSchema>

app.http(FunctionNames.CREATE_CONTAINER, {
  methods: ["POST"],
  authLevel: "function",
  handler: async (req) => {
    try {
      const requestbody =await req.json()
      const request:CreateContainerRq = CreateContainerRqSchema.parse(requestbody);
      const result = await createContainer(request.name);
      const response = new HttpResponse({
        status: ResponseStatuses.SUCCESS,
        jsonBody: { success:true, body: { sucess: true, data: result, error: null } },
      });
      return response;
    } catch (error) {
      const response = new HttpResponse({
        status: ResponseStatuses.INTERNAL_SERVER_ERROR,
        jsonBody: { success:false, body: { success: false, data: null, error } },
      });
      return response;
    }
  },
});
