const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(const v of [2,3,4,5,6]){await p.goto('file://'+process.cwd()+'/car.html?'+v);await p.waitForTimeout(600);await p.screenshot({path:`muro-${v}.jpg`,type:'jpeg',quality:92});}await b.close();})();
