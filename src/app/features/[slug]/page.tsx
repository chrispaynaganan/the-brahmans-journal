import { articleRoute } from "@/lib/articleRoute";

const route = articleRoute("features");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
