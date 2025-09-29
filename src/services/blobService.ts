import { BlobItem } from "@azure/storage-blob";
import { CreateBlobServiceClient } from "../clients/blobClient";
import { v1 as uuidV1 } from "uuid";

export const createContainer = async (containerName: string) => {
//requirements
// Container names can be between 3 and 63 characters long.
// Container names must start with a letter or number, and can contain only lowercase letters, numbers, and the dash (-) character.
// Two or more consecutive dash characters aren't permitted in container names.
  const name = containerName + uuidV1();
  const client = GetContainerClient(containerName);
  let res = await client.createIfNotExists();

  if (!res.succeeded) {
    return { message: "Error creating container" };
  }

  console.log("res", res._response.parsedBody);
  return { message: `$Container ${name} created` };
};

export const GetContainerClient = (name: string) => {
  const client = CreateBlobServiceClient();
  return client.getContainerClient(name);
};

export const listContainers = async () => {
  const client = CreateBlobServiceClient();
  let resultSet = [];
  const containers = client.listContainers();
  for await (const container of containers) {
    resultSet.push(container);
  }
  return resultSet;
};

export const listBlobs = async (container: string) => {
  const client = GetContainerClient(container);
  let resultSet: Array<BlobItem> = [];
  const blobs = client.listBlobsFlat();
  for await (const blob of blobs) {
    resultSet.push(blob);
  }
  return resultSet;
};

export const getAccountInfo = async () => {
  const client = CreateBlobServiceClient();
  const response = await client.getAccountInfo();
  return response;
};

export const getStatistics = async () => {
  const client = CreateBlobServiceClient();
  const response = await client.getStatistics();
  return response;
};

export const uploadBlob = async (
  container: string,
  fileName: string,
  content: string
) => {
  const client = GetContainerClient(container);
};

export const deleteBlobs = async (container: string) => {
  const client = GetContainerClient(container);
};
