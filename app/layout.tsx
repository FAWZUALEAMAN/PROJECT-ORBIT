import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"ProjectOrbit — Find your next project",description:"Explore academic projects, enquire directly, and register."};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
