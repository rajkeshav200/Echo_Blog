import { Client, Account, ID } from "appwrite";
import config from "../config/config.js";

class Authservice{
    client = new Client();
    account;

    //constructor for using appwrite by using appwrite configuration
    //if we want to switch to other backend services, we just apply its configuration
    constructor(){
        this.client
            .setProject(config.appwriteprojectId)
            .setEndpoint(config.appwriteurl)
            this.account = new Account(this.client)
    }

    async createaccount({email,password,name}){
        try {
            const useraccount= await this.account.create(ID.unique(),email,password,name)
            if(useraccount){
                // call another method from here
                return this.login({email,password})
            }else{
                return useraccount;
            }
        } catch (error) {
            throw error;
        }
    }

    async login({email,password}){
        try {
            //first delete the existing
            await this.account.deleteSessions().catch(()=>{})

            // now login
            return await this.account.createEmailPasswordSession(email,password)
        } catch (error) {
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite serive :: getCurrentUser :: error", error);
        }

        return null;
    }

    async logout(){
        try {
            return await this.account.deleteSession('current');
        } catch (error) {
            console.log("Appwrite serive :: getCurrentUser :: error", error);
        }
    }
}
const authservice = new Authservice();

export default authservice