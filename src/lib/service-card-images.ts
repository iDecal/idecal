import sharp from 'sharp';
import { resolve } from 'node:path';

const dimensions = new Map<string, Promise<{width:number;height:number}>>();
/** Read the intrinsic dimensions of the existing local service photograph at build time. */
export async function serviceCardImage(src:string, alt:string) {
  let size=dimensions.get(src);
  if(!size) {
    size=sharp(resolve('public', '.'+src)).metadata().then(metadata=>{
      if(!metadata.width || !metadata.height)throw new Error(`Missing image dimensions for ${src}`);
      return {width:metadata.width,height:metadata.height};
    });
    dimensions.set(src,size);
  }
  return {src,alt,...await size};
}
