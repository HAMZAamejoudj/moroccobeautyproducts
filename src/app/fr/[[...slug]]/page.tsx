import { makeMetadata, makePage } from "@/lib/site";
import { staticParams } from "@/lib/routes";

export const dynamicParams = false;
export const generateStaticParams = staticParams;
export const generateMetadata = makeMetadata("fr");
export default makePage("fr");
