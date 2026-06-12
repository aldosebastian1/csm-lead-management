import fs from 'fs';
import path from 'path';

const replacements = [
  { from: /@\/frontend\/components\/layout/g, to: '@/components/layout' },
  { from: /@\/frontend\/components\/ui/g, to: '@/components/ui' },
  { from: /@\/frontend\/components\/kanban/g, to: '@/features/kanban/components' },
  { from: /@\/frontend\/components\/lead/g, to: '@/features/leads/components' },
  { from: /@\/frontend\/components\/contacts/g, to: '@/features/contacts/components' },
  { from: /@\/backend\/actions\/auth/g, to: '@/features/auth/actions' },
  { from: /@\/backend\/actions\/kanban/g, to: '@/features/kanban/actions' },
  { from: /@\/backend\/actions\/lead/g, to: '@/features/leads/actions' },
  { from: /@\/backend\/actions\/cross-sell/g, to: '@/features/leads/cross-sell' },
  { from: /@\/backend\/data\/kanban/g, to: '@/features/kanban/data' },
  { from: /@\/backend\/data\/contacts/g, to: '@/features/contacts/data' },
  { from: /@\/backend\/data\/dashboard/g, to: '@/features/dashboard/data' },
  { from: /@\/backend\/utils/g, to: '@/lib/utils' },
  { from: /@\/backend\/supabase\/client/g, to: '@/lib/supabase/client' },
  { from: /@\/backend\/supabase\/server/g, to: '@/lib/supabase/server' }
];

function processDirectory(directory) {
  const files = fs.readdirSync(directory);
  for (const file of files) {
    const fullPath = path.join(directory, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let changed = false;
      for (const { from, to } of replacements) {
        if (content.match(from)) {
          content = content.replace(from, to);
          changed = true;
        }
      }
      if (changed) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated: ${fullPath}`);
      }
    }
  }
}

processDirectory('src');
console.log('Done replacement.');
