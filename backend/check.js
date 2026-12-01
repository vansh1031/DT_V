const fs = require('fs');
const path = require('path');
const files = ['robotic-arm.glb', 'industrial-milling-machine.glb'];
let out = {};
for(let f of files) {
  try {
    let data = fs.readFileSync(path.join(__dirname, '../frontend/public/assets/models', f));
    let length = data.readUInt32LE(12);
    let chunk = data.slice(20, 20 + length);
    let json = JSON.parse(chunk.toString('utf-8'));
    out[f] = json.nodes.filter(n => n.mesh !== undefined).map(n => n.name);
  } catch(e) { out[f] = e.toString(); }
}
fs.writeFileSync(path.join(__dirname, 'out.json'), JSON.stringify(out, null, 2));
