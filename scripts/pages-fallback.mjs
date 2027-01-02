import { copyFileSync, mkdirSync } from 'node:fs';
mkdirSync('dist/exam-questions-2027', { recursive: true });
copyFileSync('dist/index.html', 'dist/exam-questions-2027/index.html');
copyFileSync('dist/index.html', 'dist/404.html');
