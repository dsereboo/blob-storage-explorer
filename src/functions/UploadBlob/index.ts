import { app, HttpResponse } from "@azure/functions";
import { FunctionNames, ResponseStatuses } from "../../utils/constants";

app.http(FunctionNames.UPLOAD_BLOB, {
  methods: ["POST"],
  authLevel: "function",
  handler: async (req) => {
    try {
      const response = new HttpResponse({
        jsonBody: {
            status: ResponseStatuses.SUCCESS
        },
      });
      return response;
    } catch (error) {
      const response = new HttpResponse({
        jsonBody: {
            status:ResponseStatuses.INTERNAL_SERVER_ERROR
        },
      });
      return response;
    }
  },
});
