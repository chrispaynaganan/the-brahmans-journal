import { articleRoute } from "@/lib/articleRoute";

const route = articleRoute("sports");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
