import { PublicClientApplication } from "@azure/msal-browser";

interface IApiEnvelope<T>{
    isSuccess?:boolean;
    data?:T;
    message?:string;
}

interface ILoginResult{
    token?:string;
    emailAddress?:string;
    fullName?:string;
}

const clientId=process.env.NEXT_PUBLIC_MICROSOFT_CLIENT_ID?.trim()||"";
const apiUrl=process.env.NEXT_PUBLIC_LITHIUMGIT_API_URL?.replace(/\/+$/,"")||"";
let microsoftClientPromise:Promise<PublicClientApplication>|undefined;

function getRedirectUri():string{
    return `${window.location.origin}/redirect`;
}

function getMicrosoftClient():Promise<PublicClientApplication>{
    if(!clientId)
        return Promise.reject(new Error("Microsoft sign-in is not configured yet."));
    if(!microsoftClientPromise){
        const client=new PublicClientApplication({
            auth:{
                clientId,
                authority:"https://login.microsoftonline.com/common",
                redirectUri:typeof window!=="undefined"?getRedirectUri():"",
            },
        });
        microsoftClientPromise=client.initialize().then(()=>client).catch(error=>{
            microsoftClientPromise=undefined;
            throw error;
        });
    }
    return microsoftClientPromise;
}

async function readEnvelope<T>(response:Response):Promise<IApiEnvelope<T>>{
    return await response.json() as IApiEnvelope<T>;
}

export async function getMicrosoftCredential():Promise<string>{
    const client=await getMicrosoftClient();
    const result=await client.loginPopup({
        scopes:["openid","profile","email"],
        prompt:"select_account",
        redirectUri:getRedirectUri(),
    });
    if(!result.idToken)
        throw new Error("Microsoft sign-in did not return an identity token.");
    return result.idToken;
}

export async function signInWithMicrosoft(credential:string){
    if(!apiUrl)
        throw new Error("Sign in is not configured yet.");

    const response=await fetch(`${apiUrl}/Auth/microsoft`,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({credential}),
    });
    const envelope=await readEnvelope<ILoginResult>(response);
    const account=envelope.data;
    const token=account?.token;
    if(!response.ok||!envelope.isSuccess||!token)
        throw new Error(envelope.message||"Microsoft sign-in failed.");

    const email=account.emailAddress||"";
    const fullName=account.fullName||"";
    sessionStorage.setItem("lithiumgit.accessToken",token);
    if(email)
        sessionStorage.setItem("lithiumgit.accountEmail",email);
    if(fullName)
        sessionStorage.setItem("lithiumgit.accountName",fullName);

    return {token,email,fullName};
}

