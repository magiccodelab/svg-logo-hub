// 仅声明 Vite 的 raw 导入类型：把源文件内容作为字符串内联进产物。
// /ai/skills/SKILL.md 路由据此注入当前环境的站点根地址。
declare module '*?raw' {
  const content: string;
  export default content;
}

// astro.config.mjs 在 vite.define 中注入的站点规范根地址（dev 用开发地址，build 用生产权威域名）。
declare const __SITE_URL__: string;
