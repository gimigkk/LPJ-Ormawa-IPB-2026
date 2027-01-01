import { chapterPage } from "@/views/pages";

const page = chapterPage("en");

export const dynamicParams = false;
export const generateStaticParams = page.params;
export const generateMetadata = page.metadata;
export default page.Page;
