/// <reference types="@solidjs/start/env" />

// Read by the "yaml" plugin of app.config.ts. The types are given in src/lib/content.ts
declare module "*.yaml" {
  const content: any;
  export default content;
}
