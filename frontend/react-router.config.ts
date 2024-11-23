import { type Config } from "@react-router/dev/config";

export default {
  ssr: false,// harus false agar spa
  appDirectory: "src",
  buildDirectory: "dist",
  
} satisfies Config;
