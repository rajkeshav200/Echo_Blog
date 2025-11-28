import config from "../config/config.js";
import { Client, Storage, ID, Databases, Query, Account } from "appwrite";

class Service {
    client = new Client()
    databases
    bucket
    Account;
    constructor() {
        this.client
            .setProject(config.appwriteprojectId)
            .setEndpoint(config.appwriteurl)
        this.databases = new Databases(this.client)
        this.bucket = new Storage(this.client)
        this.Account = new Account(this.client)
    }

    async createPost({ title, slug, featuredImage, content, status, userId }) {
        try {
            return await this.databases.createDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId
                }
            )
        } catch (error) {
            console.log("Appwrite serive :: createPost :: error", error);
        }
    }

    async updatePost(slug, { title, featuredImage, status, userId }) {
        try {
            return await this.databases.updateDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,

                }
            )
        } catch (error) {
            console.log("Appwrite serive :: updatePost :: error", error);
        }
    }

    async deletePost(slug) {
        try {
            await this.databases.deleteDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug

            )
            return true
        } catch (error) {
            console.log("Appwrite serive :: deletePost :: error", error);
            return false
        }
    }

    async getPost(slug) {
        try {
            return await this.databases.getDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug

            )
        } catch (error) {
            console.log("Appwrite serive :: getPost :: error", error);
            return false
        }
    }

    async getposts(queries = [Query.equal("status", "active")]) {
        try {
            const response = await this.databases.listDocuments(
                config.appwriteDatabaseId,     // ✅ Database ID
                config.appwriteCollectionId,   // ✅ Collection ID
                queries                        // ✅ Query for filtering
            );
            console.log("✅ getposts success:", response);
            return response;
        } catch (error) {
            console.log("Appwrite servive :: uploadFile :: error", error);
            return false
        }
    }


    // file upload services
    async uploadFile(file) {
        try {
            return await this.bucket.createFile(
                config.appwriteBucketId,
                ID.unique(),
                file,
                console.log("working2")
            )
        } catch (error) {
            console.log("Appwrite serive :: uploadFile :: error", error);
            return false
        }
    }

    async deletefile(fileId) {
        try {
            await this.bucket.deleteFile(
                config.appwriteBucketId,
                fileId
            )
            return true;
        } catch (error) {
            console.log("Appwrite serive :: deleteFile :: error", error);
            return false
        }
    }

    getFilePreview(fileId) {
        return this.bucket.getFileView(
            config.appwriteBucketId,
            fileId
        )
    }
}
const service = new Service();
export default service;