import {app, HttpResponse} from "@azure/functions"
import { FunctionNames, ResponseStatuses } from "../../utils/constants"

app.http(FunctionNames.LIST_BLOBS, {
    methods:['POST'],
    authLevel:'function',
    handler: async (req)=>{
        try{
            const response = new HttpResponse({
                jsonBody:{ status:ResponseStatuses.SUCCESS}
            })
            return response

        }catch(error){
            const response = new HttpResponse({
                jsonBody:{status:ResponseStatuses.INTERNAL_SERVER_ERROR}
            })
        }
    }
})