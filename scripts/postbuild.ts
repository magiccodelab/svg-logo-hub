// 构建尾声预烘焙脚本：
// 1. 确保 data/logos.db 就绪；
// 2. 在 dist/client/_prebaked/ 中预生成全站确定性开放索引文件（llms.txt、llms-full.txt、sitemap.xml、各分类子地图）及其 .gz 压缩副本，
//    使生产容器冷启动后首跳爬虫请求即享受 0 堆内存与微秒级零拷贝响应。
import { ensureDatabase } from './ensure-db';
import { prebakeAllBulkArtifacts } from '../src/server/bulk-artifacts';
import { closeDb } from '../src/server/db';

const t0 = performance.now();
ensureDatabase();
prebakeAllBulkArtifacts();
closeDb();
console.log(`[postbuild] 开放索引与压缩副本预烘焙完成（${(performance.now() - t0).toFixed(0)}ms）`);
