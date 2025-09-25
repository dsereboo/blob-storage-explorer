import { AzureCliCredential, ChainedTokenCredential, DefaultAzureCredential, ManagedIdentityCredential } from "@azure/identity";
import { BlobServiceClient} from "@azure/storage-blob";


/*
    Singleton for blob service client
*/
let blobServiceClient: BlobServiceClient|null = null


export const CreateBlobServiceClient = ():BlobServiceClient=>{
    try{
        if(!blobServiceClient){
            const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING
            if(!connectionString){
                throw new Error("Azure storage connection not found")
            }
            blobServiceClient = BlobServiceClient.fromConnectionString(connectionString)
        }
        return blobServiceClient
    }catch(error){

    }
}

export const CreateBlobServiceClientWithIdentity = ():BlobServiceClient=>{
    try{
        if(!blobServiceClient){
            const storageAccountName= process.env.AZURE_STORAGE_ACCOUNT_NAME
            if(!storageAccountName){
                throw new Error("Azure storage connection not found")
            }
            const accountUrl=`https://${storageAccountName}.blob.core.windows.net`

            /*
            A combination of the strategy and chain of responsibility pattern.

            For strategy, multiple options provided here all use a common auth stratgy

            For chain of responsibility, one is tried after the other respectively until one succeeds 
            */
            const credential = new ChainedTokenCredential(
               new ManagedIdentityCredential({clientId:process.env.AZURE_CLIENT_ID}),
               new AzureCliCredential()
            )

            blobServiceClient = new BlobServiceClient(accountUrl, credential)
        }
        return blobServiceClient
    }catch(error){

    }
}


export const CreateBlobStorageClientWithDefaultCredential=()=>{
    try{
        const storageAccountName= process.env.AZURE_STORAGE_ACCOUNT_NAME
            if(!storageAccountName){
                throw new Error("Azure storage connection not found")
            }
            const accountUrl=`https://${storageAccountName}.blob.core.windows.net`

        const credential = new DefaultAzureCredential()

        blobServiceClient = new BlobServiceClient(accountUrl, credential)
    }catch(error){

    }
}

export const GetContainerClient=(name:string)=>{
    return CreateBlobServiceClient().getContainerClient(name)
}
