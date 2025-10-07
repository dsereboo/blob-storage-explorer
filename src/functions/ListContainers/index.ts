import {app, HttpResponse} from "@azure/functions"
import { FunctionNames, ResponseStatuses } from "../../utils/constants"
import { listContainers } from "../../services/blobService"

app.http(
    FunctionNames.LIST_CONTAINERS,
    {
        methods:['GET'],
        authLevel:'function',
        handler:async(req)=>{
            try{
                const result = await listContainers()
                const response = new HttpResponse({jsonBody:{
                    status:ResponseStatuses.SUCCESS
                }})
                return response
            } catch(error){
                const response = new HttpResponse({
                    jsonBody:{
                        status:ResponseStatuses.INTERNAL_SERVER_ERROR
                    }
                })
            }
        }
    }
)