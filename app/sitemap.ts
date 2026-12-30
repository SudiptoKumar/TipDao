import { readDb } from "@/lib/db";
export default async function sitemap(){const base=process.env.NEXT_PUBLIC_SITE_URL||"https://tipdao.vercel.app";const db=await readDb();return [{url:base},{url:base+"/explore"},...db.creators.filter(c=>!c.blocked).map(c=>({url:base+"/"+c.username}))]}
