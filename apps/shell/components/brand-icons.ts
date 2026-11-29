// Explicit imports keep simple-icons tree-shaken (the full set is ~3 MB). Add a line per new icon.
import {
  siClaude,
  siDocker,
  siDotnet,
  siFacebook,
  siGithub,
  siFilament,
  siGit,
  siGithubactions,
  siGo,
  siGrafana,
  siLaravel,
  siLinux,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siObsidian,
  siPhp,
  siPostgresql,
  siPostman,
  siReact,
  siRedis,
  siSqlite,
  siSvelte,
  siTailwindcss,
  siTypescript,
  siWebassembly,
  type SimpleIcon,
} from 'simple-icons';

export const icons: Record<string, SimpleIcon> = Object.fromEntries(
  [
    siClaude,
    siDocker,
    siDotnet,
    siFacebook,
    siFilament,
    siGit,
    siGithub,
    siGithubactions,
    siGo,
    siGrafana,
    siLaravel,
    siLinux,
    siMysql,
    siNestjs,
    siNextdotjs,
    siNginx,
    siNodedotjs,
    siObsidian,
    siPhp,
    siPostgresql,
    siPostman,
    siReact,
    siRedis,
    siSqlite,
    siSvelte,
    siTailwindcss,
    siTypescript,
    siWebassembly,
  ].map((i) => [i.slug, i]),
);

// simple-icons has no C#, Windows or PubNub marks, so they get plain generic glyphs.
// ponytail: hand-drawn 24×24 paths, same filled style as the brand set.
icons.csharp = {
  path: 'M12 1.5 21.5 7v10L12 22.5 2.5 17V7zm0 2.3L4.5 8.1v7.8L12 20.2l7.5-4.3V8.1zM12 7a5 5 0 0 1 4.3 2.5l-1.7 1A3 3 0 1 0 14.6 13.5l1.7 1A5 5 0 1 1 12 7z',
} as SimpleIcon;
icons.winapp = {
  path: 'M3 4.5 10.5 3.5v8H3zm8.5-1.1L21 2v9.5h-9.5zM3 12.5h7.5v8L3 19.5zm8.5 0H21V22l-9.5-1.4z',
} as SimpleIcon;
icons.pubnub = {
  path: 'M12 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm3.9-1.7 1.3-1.3a7.8 7.8 0 0 1 0 11l-1.3-1.3a6 6 0 0 0 0-8.4zm-7.8 0L6.8 6.5a7.8 7.8 0 0 0 0 11l1.3-1.3a6 6 0 0 1 0-8.4zm11-3.2 1.3-1.3a12.3 12.3 0 0 1 0 17.4l-1.3-1.3a10.5 10.5 0 0 0 0-14.8zm-14.2 0L3.6 3.3a12.3 12.3 0 0 0 0 17.4l1.3-1.3a10.5 10.5 0 0 1 0-14.8z',
} as SimpleIcon;
