declare namespace NodeJS {
    interface ProcessEnv {
        AZURE_STORAGE_CONNECTION_STRING:string
        AZURE_STORAGE_ACCOUNT_NAME:string
        AZURE_CLIENT_ID: string
        LOG_LEVEL:string
        AZURE_LOG_LEVEL:string
    }
}