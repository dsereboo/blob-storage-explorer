export const FunctionNames ={
    CREATE_CONTAINER:"createcontainer",
    LIST_CONTAINERS:"containers",
    LIST_BLOBS: "blobs",
    UPLOAD_BLOB:"upload",
    DELETE_BLOB:"delete"
} as const

export const ResponseStatuses ={
    SUCCESS:200,
    INTERNAL_SERVER_ERROR:500
}