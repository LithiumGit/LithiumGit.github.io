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

interface IDesktopCodeResult{
    code?:string;
}

export interface IDesktopBrowserAuth{
    state:string;
    challenge:string;
    callbackScheme:"lithiumgit"|"lithiumgit-dev";
}

const apiUrl=process.env.NEXT_PUBLIC_LITHIUMGIT_API_URL?.replace(/\/+$/,"")||"";

function getEnvelopeData<T>(envelope:IApiEnvelope<T>):T|undefined{
    return envelope.data;
}

function isSuccess<T>(envelope:IApiEnvelope<T>):boolean{
    return envelope.isSuccess??false;
}

async function readEnvelope<T>(response:Response):Promise<IApiEnvelope<T>>{
    return await response.json() as IApiEnvelope<T>;
}

export async function signInWithGoogle(credential:string){
    if(!apiUrl)
        throw new Error("Sign in is not configured yet.");

    const response=await fetch(`${apiUrl}/Auth/google`,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({credential}),
    });
    const envelope=await readEnvelope<ILoginResult>(response);
    const account=getEnvelopeData(envelope);
    const token=account?.token;
    if(!response.ok||!isSuccess(envelope)||!token)
        throw new Error(envelope.message||"Google sign-in failed.");

    const email=account?.emailAddress||"";
    const fullName=account?.fullName||"";
    sessionStorage.setItem("lithiumgit.accessToken",token);
    if(email)
        sessionStorage.setItem("lithiumgit.accountEmail",email);
    if(fullName)
        sessionStorage.setItem("lithiumgit.accountName",fullName);

    return {token,email,fullName};
}

export function getDesktopBrowserAuth(path:string):IDesktopBrowserAuth|null{
    if(!path.startsWith("/")||path.startsWith("//"))
        return null;
    const url=new URL(path,window.location.origin);
    if(url.origin!==window.location.origin||url.pathname!=="/sign-in"||url.searchParams.get("desktop")!=="1")
        return null;

    const state=url.searchParams.get("state")||"";
    const challenge=url.searchParams.get("code_challenge")||"";
    const callbackScheme=url.searchParams.get("callback_scheme")||"lithiumgit";
    if(!/^[A-Za-z0-9_-]{43}$/.test(state)||!/^[A-Za-z0-9_-]{43}$/.test(challenge)
        ||(callbackScheme!=="lithiumgit"&&callbackScheme!=="lithiumgit-dev"))
        return null;
    return {state,challenge,callbackScheme};
}

export async function createDesktopBrowserCallback(token:string,desktopAuth:IDesktopBrowserAuth){
    const response=await fetch(`${apiUrl}/Auth/desktop-code`,{
        method:"POST",
        headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
        body:JSON.stringify({codeChallenge:desktopAuth.challenge}),
    });
    const envelope=await readEnvelope<IDesktopCodeResult>(response);
    const codeData=getEnvelopeData(envelope);
    const code=codeData?.code;
    if(!response.ok||!isSuccess(envelope)||!code)
        throw new Error(envelope.message||"Could not complete desktop sign-in.");
    return `${desktopAuth.callbackScheme}://auth/callback?code=${encodeURIComponent(code)}&state=${encodeURIComponent(desktopAuth.state)}`;
}
