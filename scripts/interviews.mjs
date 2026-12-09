import { existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { approved, candidate, loadTracker, localReading, readJson } from './interviews/source.mjs';
import { canonical, hash, ID, requireThat } from './interviews/format.mjs';
import { buildSnapshot } from './interviews/snapshot.mjs';
import { archiveMedia, archiveOriginals, archiveStatus } from './interviews/archive.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

function publicFiles(directory, prefix = '') {
  requireThat(lstatSync(directory).isDirectory(), '公开快照目录无效');
  const paths = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const relative = `${prefix}${entry.name}`;
    requireThat(entry.isFile() || entry.isDirectory(), `公开目录不允许符号链接或特殊文件 ${relative}`);
    if (entry.isDirectory()) paths.push(...publicFiles(join(directory, entry.name), `${relative}/`));
    else paths.push(relative);
  }
  return paths;
}

export function verifySnapshot(directory, expected) {
  const paths = publicFiles(directory);
  if (!expected) {
    const details = {};
    for (const type of ['records', 'jobs']) {
      details[type] = paths.filter(path => path.startsWith(`${type}/`) && path.endsWith('.json')
        && path !== `${type}/index.json`).map(path => {
        const row = readJson(join(directory, path));
        requireThat(ID[type].test(row?.id) && path === `${type}/${row.id}.json`, '公开详情路径或 ID 无效');
        return row;
      });
    }
    expected = buildSnapshot(details, directory);
  }
  requireThat(paths.length === expected.size && paths.every(path => expected.has(path)), '公开目录存在缺失或额外文件');
  for (const [path, body] of expected) {
    requireThat(readFileSync(join(directory, path)).equals(Buffer.from(body)), `公开数据不一致 ${path}`);
  }
  return JSON.parse(expected.get('manifest.json'));
}

export function generate(rootDir = root, trackerDir = join(rootDir, 'interview-tracker')) {
  const output = join(rootDir, 'public/interviews');
  const scratch = join(rootDir, '.interviews-build');
  const previous = join(scratch, 'previous');
  const staged = join(scratch, 'staged');
  const lock = join(scratch, 'lock');
  mkdirSync(scratch, { recursive: true });
  try {
    mkdirSync(lock);
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error('已有公开生成任务运行，或上次运行意外中止。请检查 .interviews-build/lock。');
    throw error;
  }
  try {
    // Recover the previous snapshot if an interrupted swap left the output absent.
    if (existsSync(previous) && !existsSync(output)) renameSync(previous, output);
    const snapshot = buildSnapshot(approved(loadTracker(trackerDir)), join(trackerDir, 'data'));
    if (existsSync(output)) {
      try {
        return { changed: false, manifest: verifySnapshot(output, snapshot) };
      } catch {
        // A changed or outdated snapshot will be replaced after staging is verified.
      }
    }
    rmSync(staged, { recursive: true, force: true });
    for (const [path, body] of snapshot) {
      const destination = join(staged, path);
      mkdirSync(dirname(destination), { recursive: true });
      writeFileSync(destination, body, { flag: 'wx' });
    }
    const manifest = verifySnapshot(staged, snapshot);
    mkdirSync(dirname(output), { recursive: true });
    rmSync(previous, { recursive: true, force: true });
    if (existsSync(output)) renameSync(output, previous);
    try {
      renameSync(staged, output);
    } catch (error) {
      if (existsSync(previous)) renameSync(previous, output);
      throw error;
    }
    return { changed: true, manifest };
  } finally {
    rmSync(staged, { recursive: true, force: true });
    rmSync(lock, { recursive: true, force: true });
  }
}

function main([command, arg, id]) {
  const trackerRoot = join(root, 'interview-tracker');
  if (command === 'archive') {
    if (arg === 'media' && id) console.log(archiveMedia(trackerRoot, id));
    else {
      requireThat(['post', 'job'].includes(arg) && id, '用法：archive post|job|media 文件');
      console.log(`已核验并保存 ${archiveOriginals(trackerRoot, arg, readJson(id))} 条原文记录`);
    }
    return;
  }
  if (command === 'status') {
    console.log(JSON.stringify(archiveStatus(trackerRoot, loadTracker(trackerRoot)), null, 2));
    return;
  }
  if (command === 'review') {
    requireThat(['interviews', 'jobs'].includes(arg) && id, '用法：review interviews|jobs ID');
    const tracker = loadTracker(trackerRoot);
    const { identity, ...view } = candidate(tracker, arg, id);
    const reviewed = { ...view, reviewedOn: tracker.publication[arg][id].reviewedOn };
    console.log(JSON.stringify({ digest: hash(reviewed), payload: canonical(reviewed) }, null, 2));
    return;
  }
  if (command === 'check') {
    const trackerExists = existsSync(trackerRoot);
    const tracker = arg === '--public' || !trackerExists ? null : loadTracker(trackerRoot);
    const data = join(trackerRoot, 'data');
    if (tracker) buildSnapshot(localReading(tracker), data, { isPublic: false });
    const expected = tracker ? buildSnapshot(approved(tracker), data) : null;
    const manifest = verifySnapshot(join(root, 'public/interviews'), expected);
    console.log(`面试公开快照校验通过 ${manifest.version}${expected ? '，已与本地审核投影对照' : ''}`);
    return;
  }
  requireThat(command === 'generate', '用法：generate | check [--public] | status | archive post|job|media 文件 | review interviews|jobs ID');
  const { changed, manifest } = generate();
  console.log(`${changed ? '已更新' : '无变更'} ${manifest.version} · ${manifest.counts.records} 条独立面经`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(`面试数据处理失败：${error.message}`);
    process.exitCode = 1;
  }
}
