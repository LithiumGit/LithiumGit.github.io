"use client";

import { usePathname } from "next/navigation";
import { Constants } from "../../lib";
import { HtmlIds } from "../../lib/constants/HtmlIds";
import { Footer } from "./footer";
import { Nav } from "./nav";

interface IProps{
    children:React.ReactNode;
}

export function SiteChrome({children}:IProps){
    const pathname=usePathname();
    if(pathname==="/redirect")
        return <>{children}</>;

    return <>
        <Nav />
        <div id={HtmlIds.scrollContainer} className="overflow-auto" style={{height:`calc(100% - ${Constants.navHeight})`}}>
            {children}
            <Footer />
        </div>
    </>;
}
