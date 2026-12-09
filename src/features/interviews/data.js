const pending = new Map();

export function fileHref(path) {
  return `${import.meta.env.BASE_URL}interviews/${path}`;
}

export function loadPublic(path) {
  if (!pending.has(path)) {
    pending.set(path, fetch(fileHref(path), { cache: 'no-cache' }).then(async response => {
      if (response.status === 404) throw Object.assign(new Error('missing'), { missing: true });
      if (!response.ok) throw new Error('request');
      if (response.headers.get('content-type')?.includes('text/html')) {
        if (path === 'manifest.json') throw new Error('unexpected document');
        throw Object.assign(new Error('missing'), { missing: true });
      }
      if (path.endsWith('.md')) {
        const body = await response.text();
        if (!body.trim()) throw new Error('empty');
        return body;
      }
      return response.json();
    }).catch(error => {
      pending.delete(path);
      throw error;
    }));
  }
  return pending.get(path);
}

export async function loadManifest() {
  const manifest = await loadPublic('manifest.json');
  if (manifest.schemaVersion !== 2 || !manifest.files?.records || !manifest.files?.search) {
    pending.delete('manifest.json');
    throw new Error('version');
  }
  return manifest;
}
