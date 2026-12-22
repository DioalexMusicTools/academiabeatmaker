import {cpSync,existsSync} from 'node:fs'
for (const path of ['artist-lab/index.html','producerlab/index.html']) {
  if (!existsSync('out/'+path)) throw Error('Missing export: '+path)
}
cpSync('home','out',{recursive:true})
