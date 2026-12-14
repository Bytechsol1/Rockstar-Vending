import { build } from 'esbuild';
import { spawnSync } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
await mkdir('.tools', { recursive: true });
await build({ entryPoints:['tests/unit.test.ts'], outfile:'.tools/unit-tests.cjs', bundle:true, platform:'node', format:'cjs', packages:'external', tsconfig:'tsconfig.json' });
const result=spawnSync(process.execPath,['--test','.tools/unit-tests.cjs'],{stdio:'inherit',env:{...process.env,NODE_ENV:'test'}});
process.exitCode=result.status??1;