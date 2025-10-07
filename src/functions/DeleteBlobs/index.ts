import {app, HttpResponse} from "@azure/functions"
import { FunctionNames, ResponseStatuses } from "../../utils/constants"

app.http(FunctionNames.DELETE_BLOB,{
    methods:['POST'],
    authLevel: "function",
    handler:async(req)=>{
        try{
            const request = (await req.json())
            const response = new HttpResponse({
                jsonBody:{ status: ResponseStatuses.SUCCESS}
            })
            return response

        }catch(error){
            const response = new HttpResponse({
                jsonBody:{status: ResponseStatuses.INTERNAL_SERVER_ERROR, body:{success:false, data:null, error}}
            })
            return response
        }
    }
})