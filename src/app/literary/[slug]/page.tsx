import { articleRoute } from "@/lib/articleRoute";

const route = articleRoute("literary");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
