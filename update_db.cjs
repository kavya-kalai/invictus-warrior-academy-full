const fs = require('fs');
const path = require('path');

const dbJsonPath = path.join(__dirname, 'server', 'data', 'db.json');
const dbJsPath = path.join(__dirname, 'server', 'db.js');

if (fs.existsSync(dbJsonPath)) {
  const currentDb = JSON.parse(fs.readFileSync(dbJsonPath, 'utf8'));
  console.log("Found db.json at:", dbJsonPath);

  if (fs.existsSync(dbJsPath)) {
    let dbJsContent = fs.readFileSync(dbJsPath, 'utf8');
    const defaultDataRegex = /const defaultData = \{[\s\S]*?\};\n\nfunction readDb/m;
    const newDefaultData = `const defaultData = ${JSON.stringify(currentDb, null, 2)};\n\nfunction readDb`;
    dbJsContent = dbJsContent.replace(defaultDataRegex, newDefaultData);
    fs.writeFileSync(dbJsPath, dbJsContent);
    console.log("Updated db.js with current db.json data");
  }
}
