'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),source=fs.readFileSync(path.join(root,'src/index.template.html'),'utf8');
const version=JSON.parse(fs.readFileSync(path.join(root,'app.config.json'),'utf8')).version;
test('app information is the unique final Help body item, with no header version',()=>{
 assert.match(version,/^\d+\.\d+\.\d+$/);
 assert.doesNotMatch(source,/version-badge|helpVersion/);
 assert.equal((source.match(/class="build-details"/g)||[]).length,1);
 assert.match(source,/<details data-bk-about class="build-details">[\s\S]*?<\/details>\s*<\/details>\s*<!-- APP:HELP:END -->\s*<\/div>\s*<\/dialog>/);
 for(const id of ['buildVersion','builtAt','appLicenseText','footerVersion'])assert.equal((source.match(new RegExp('id="'+id+'"','g'))||[]).length,1);
 assert.match(source,/buildInfo:"アプリ情報"/);
 assert.match(source,/buildInfo:"About this app"/);
 const footer=source.match(/<footer data-bk-footer>[\s\S]*?<\/footer>/)[0];
 assert.ok(footer.includes('<span id="footerVersion">v'+version+'</span>'));
 assert.match(footer,/(?:MIT License|<!--BK:LICENSE-->)/);
 assert.match(footer,/https:\/\/github\.com\/ttomohisa\/htmlapps-practice-mirror/);
 assert.ok(source.includes(fs.readFileSync(path.join(root,'LICENSE'),'utf8').trimEnd()));
});
test('compact and Review states hide only footer metadata, not Help app information',()=>{
 assert.match(source,/@media \(max-width:760px\), \(orientation:landscape\) and \(max-height:620px\) and \(pointer:coarse\)\{\s*:root\{[^}]*\}footer\[data-bk-footer\]\{display:none\}/);
 assert.match(source,/body\.review-active footer\{display:none\}/);
 // Only match rules targeting the disclosure itself, not its native summary marker.
 for (const rule of source.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
   if (rule[1].split(',').some(selector=>/\.build-details\s*$/.test(selector.trim()))) {
     assert.doesNotMatch(rule[2],/display\s*:\s*none\b/);
   }
 }
});

test('the footer identifies the main license', () => {
  const dir = require('node:path').join(__dirname, '..');
  const read = f => require('node:fs').readFileSync(require('node:path').join(dir,f), 'utf8');
  assert.equal(JSON.parse(read('src/app-info.json')).license, 'MIT License');
  const footer = read('src/index.template.html').match(/<footer\b[\s\S]*?<\/footer>/)[0];
  assert.ok(footer.includes('<!--BK:LICENSE-->') || footer.includes('MIT License'));
  assert.ok(read('LICENSE').includes('MIT License'));
});
