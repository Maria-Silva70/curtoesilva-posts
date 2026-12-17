const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(const v of ['v1','v2','v3']){await p.goto('file://'+process.cwd()+'/p.html?'+v);await p.waitForTimeout(700);await p.screenshot({path:`exemplo-${v}.jpg`,type:'jpeg',quality:92});}await b.close();})();
