import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { syncContent } from './scripts/sync-content.mjs';

function gitFolderSyncPlugin() {
  return {
    name: 'git-folder-content-sync',
    configureServer(server) {
      const watchDirs = [
        path.resolve('projects'),
        path.resolve('certificates'),
      ];
      server.watcher.add(watchDirs);

      const handleFsChange = (filePath) => {
        if (
          filePath.includes(`${path.sep}projects${path.sep}`) ||
          filePath.includes(`${path.sep}certificates${path.sep}`)
        ) {
          syncContent();
        }
      };

      server.watcher.on('add', handleFsChange);
      server.watcher.on('change', handleFsChange);
      server.watcher.on('unlink', handleFsChange);
      server.watcher.on('addDir', handleFsChange);
      server.watcher.on('unlinkDir', handleFsChange);
    },
  };
}

export default defineConfig({
  plugins: [react(), gitFolderSyncPlugin()],
});
