import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentDetail } from "@/components/content/ContentDetail";
import { loadPublicContent } from "@/lib/content/loader";
export async function generateStaticParams(){const {records}=await loadPublicContent();const matches=records.filter(i=>i.record.type=== "research").map(i=>({slug:i.record.slug}));return matches.length?matches:[{slug:"__empty__"}];} export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const {records}=await loadPublicContent();const i=records.find(e=>e.record.type==="research"&&e.record.slug===slug);return i?{title:i.record.title,description:i.record.summary}:{title:"Research not found"}}
export default async function ResearchDetail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const {records}=await loadPublicContent();const item=records.find(e=>e.record.type==="research"&&e.record.slug===slug);if(!item)notFound();return <ContentDetail item={item} all={records} sectionLabel="Research" sectionHref="/research/"/>}
