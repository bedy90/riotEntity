const path = require('path');
const fs = require('fs');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      if (stat && stat.isDirectory()) {
        results = results.concat(walk(filePath));
      } else if (file.endsWith('.ts') && file.startsWith('I')) {
        results.push(filePath);
      }
    });
    return results;
  }
  
  const baseDir = path.resolve(__dirname, '..');
  const interfaceDir = path.resolve(baseDir, 'src', 'interface');
  const interfaces = walk(interfaceDir).map(f => path.relative(interfaceDir, f));

  // const moduless = fs.readdirSync(interfaceDir).filter(f => fs.statSync(path.join(interfaceDir, f)).isDirectory());
  
  const config = interfaces.map(f => {
    // extraire module et version à partir du path type Account/v1/IAccountDTO.ts
    const parts = f.split(path.sep);
    const moduleName = parts[0];

    let version = parts[1];
    let fileName = "";
    let shortFileName = "";
    let data = {};

    if (version.startsWith("v")) {
      fileName = parts[2].replace(/^I/, '').replace(/DTO/, '').replace(/\.ts$/, 'Schema.zod.ts');
      shortFileName =  parts[2].replace(/^I/, '').replace(/DTO/, '').replace(/\.ts$/, 'Schema');

      data = {
        name: shortFileName,
        input: 'src/interface/' + f.replace(/\\/g, '/'),
        output:  `generate/schema/${moduleName}/${version}/${fileName}`
      };

    } else  {
      // Shared
      version = '';
      fileName = parts[1].replace(/^I/, '').replace(/DTO/, '').replace(/\.ts$/, 'Schema.zod.ts');
      shortFileName =  parts[1].replace(/^I/, '').replace(/DTO/, '').replace(/\.ts$/, 'Schema');

      data = {
        name: shortFileName,
        input: 'src/interface/' + f.replace(/\\/g, '/'),
        output:  `generate/schema/${moduleName}/${fileName}`
      };
    }
   
    // AccountSchema_v1
    // let data = {
    //   // name: `${moduleName}_${version}_${fileName}`,
    //   name: shortFileName,
    //   // input: '../src/interface/' + f.replace(/\\/g, '/'),
    //   // output:  `../generate/schema/${moduleName}/${version}/${fileName}`
    //   input: 'src/interface/' + f.replace(/\\/g, '/'),
    //   output:  `generate/schema/${moduleName}/${version}/${fileName}`
    // };

    return data;
  });
  
  // fs.writeFileSync(path.join(baseDir, 'scripts', 'ts-to-zod.config.json'), JSON.stringify(config, null, 2));
  // console.log('Config generated in scripts/ts-to-zod.config.json');

  const configContent = `/**
  * ts-to-zod configuration.
  *
  * @type {import("ts-to-zod").TsToZodConfig}
  */
 module.exports = ${JSON.stringify(config, null, 2)};
 `;

  fs.writeFileSync(path.join(baseDir, 'scripts', 'ts-to-zod.config.cjs'), configContent);
  console.log('Config generated in scripts/ts-to-zod.config.cjs');