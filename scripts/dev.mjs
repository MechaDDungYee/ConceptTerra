import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {mkdir,readFile,stat,writeFile} from 'node:fs/promises';
import {Readable} from 'node:stream';
import {resolve,sep} from 'node:path';
import {pathToFileURL} from 'node:url';
import {pipeline} from 'node:stream/promises';
import {execFileSync} from 'node:child_process';
import {localDb} from './local-db.mjs';
execFileSync(process.execPath,['scripts/build.mjs']);
const {default: worker} = await import('../dist/server/index.js');
const option=name=>{
  const index=process.argv.indexOf(name);
  return index<0?undefined:process.argv[index+1];
};
const dataDir=option('--data-dir');
if(dataDir)await mkdir(dataDir,{recursive:true});
const DB=localDb(dataDir?resolve(dataDir,'game.sqlite'):'preview.sqlite');
const bucketDirectory=dataDir?pathToFileURL(resolve(dataDir,'uploads')+sep):new URL('../dist/preview-bucket/',import.meta.url);
await mkdir(new URL('standing/',bucketDirectory),{recursive:true});
await mkdir(new URL('card-gif/',bucketDirectory),{recursive:true});
const BUCKET={
  async put(key,bytes,{httpMetadata}){
    await writeFile(new URL(key,bucketDirectory),bytes);
    await writeFile(new URL(key+'.type',bucketDirectory),httpMetadata.contentType);
  },
  async head(key){
    try{return await stat(new URL(key,bucketDirectory));}
    catch(error){if(error.code==='ENOENT')return null;throw error;}
  },
  async get(key,{range}={}){
    const path=new URL(key,bucketDirectory);
    try{
      const [{size},contentType]=await Promise.all([stat(path),readFile(new URL(key+'.type',bucketDirectory),'utf8')]);
      return {size,httpMetadata:{contentType},body:Readable.toWeb(createReadStream(path,range?{start:range.offset,end:range.offset+range.length-1}:{}))};
    }catch(error){
      if(error.code==='ENOENT')return null;
      throw error;
    }
  }
};
const port=Number(option('--port')??process.env.PORT??3000);
const host=option('--host')??'0.0.0.0';
createServer(async (req,res) => {
  const options = {method:req.method, headers:req.headers};
  if (!['GET','HEAD'].includes(req.method)) {
    options.body = req;
    options.duplex = 'half';
  }
  const origin = (req.headers['x-forwarded-proto'] || 'http') + '://' + req.headers.host;
  const response = await worker.fetch(new Request(new URL(req.url, origin), options),{DB,BUCKET});
  const headers=Object.fromEntries(response.headers);
  const cookies=response.headers.getSetCookie();
  if(cookies.length)headers['set-cookie']=cookies;
  res.writeHead(response.status,headers);
  if(response.body)await pipeline(Readable.fromWeb(response.body),res);
  else res.end();
}).listen(port,host,()=>{
  const urlHost=host==='0.0.0.0'?'localhost':host.includes(':')?'['+host+']':host;
  console.log('콘셉트테라 TRPG · http://'+urlHost+':'+port);
});
