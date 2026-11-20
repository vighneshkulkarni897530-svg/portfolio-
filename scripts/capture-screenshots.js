const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const targets = [
  {
    name: 'restaurant-portal',
    url: 'https://restaurant-frontend-7pedn4in2-vb-developer.vercel.app/'
  },
  {
    name: 'wepsun-engineering',
    url: 'https://wepsun-am2ofsfwk-vb-developer.vercel.app/'
  },
  {
    name: 'railway-train-schedule',
    url: 'https://railwaytrainschedule.vercel.app/'
  },
  {
    name: 'finnews-ai',
    url: 'https://financial-news-simplifier-frontend-pgg6efhzo-vb-developer.vercel.app/'
  },
  {
    name: 'promptshield',
    url: 'https://vortexa-3-0-yz3k-1hjxga0mo-vb-developer.vercel.app/'
  },
  {
    name: 'renthub',
    url: 'https://rent-hub2-0.vercel.app/'
  },
  {
    name: 'digital-twin-ulpin',
    url: 'https://3-d-ulpin-generation-and-vertical-p-ten.vercel.app/'
  },
  {
    name: 'microprocessor-8086',
    url: 'https://8086-microprocessor-architecture.vercel.app/'
  },
  {
    name: 'voice-of-village',
    url: 'https://voice-of-village123.vercel.app/'
  }
];

const outDir = path.join(__dirname, '..', 'public', 'images', 'projects');

for (const target of targets) {
  const outFile = path.join(outDir, `${target.name}.png`);
  console.log(`Capturing ${target.name} from ${target.url}...`);
  
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-extensions',
    '--window-size=1280,800',
    `--screenshot=${outFile}`,
    target.url
  ];

  const result = spawnSync(chromePath, args, { timeout: 30000 });
  if (fs.existsSync(outFile)) {
    const stats = fs.statSync(outFile);
    console.log(`✓ Saved ${target.name}.png (${stats.size} bytes, modified: ${stats.mtime})`);
  } else {
    console.log(`✗ Failed to save ${target.name}.png`);
    if (result.error) console.error(result.error);
    if (result.stderr) console.error(result.stderr.toString());
  }
}
