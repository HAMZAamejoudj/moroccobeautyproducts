import next from "eslint-config-next";
const config = [...next, { ignores: ["out/**", ".next/**"] }, { rules: { "@next/next/no-img-element": "off" } }];
export default config;
