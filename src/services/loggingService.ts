import {setLogLevel, AzureLogger} from "@azure/logger"

export const logger = ()=>{
     return AzureLogger.log = (...args:unknown[]):void=>{
        console.log(...args)
     }
}

logger()