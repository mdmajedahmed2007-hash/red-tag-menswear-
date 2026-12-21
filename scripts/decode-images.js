// Images are committed as .b64 text (GitHub connector pushes UTF-8 only).
// Decode them into public/images/ before dev/build. No-op when already decoded.
const fs=require("fs"),path=require("path");
const dir=path.join(__dirname,"..","public","images");
if(fs.existsSync(dir)){
  for(const f of fs.readdirSync(dir)){
    if(f.endsWith(".b64")){
      const out=path.join(dir,f.slice(0,-4));
      if(!fs.existsSync(out)) fs.writeFileSync(out,Buffer.from(fs.readFileSync(path.join(dir,f),"utf8"),"base64"));
    }
  }
}
