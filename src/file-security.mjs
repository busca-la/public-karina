// Defense in depth. Storage metadata alone is not proof of file contents.
export async function checkFile(blob, mime = blob.type) {
  if (!blob.size || blob.size > 5 * 1024 * 1024 || blob.type !== mime) throw Error('FILE_TYPE')
  const bytes = new Uint8Array(await blob.arrayBuffer())
  const at = (i, ...values) => values.every((v, n) => bytes[i + n] === v)
  const text = (a, b) => new TextDecoder('latin1').decode(bytes.subarray(a,b))
  switch (mime) {
    case 'image/jpeg':
      if (at(0,255,216,255) && at(bytes.length-2,255,217)) return
      break
    case 'image/png':
      if (at(0,137,80,78,71,13,10,26,10) && text(12,16)==='IHDR' && text(-8,-4)==='IEND') return
      break
    case 'image/webp':
      if (text(0,4)==='RIFF' && text(8,15)==='WEBPVP8' && new DataView(bytes.buffer).getUint32(4,true)===bytes.length-8) return
      break
    case 'application/pdf': {
      if (!/^%PDF-[12]\.\d/.test(text(0,8)) || !/%%EOF\s*$/.test(text(-1024))) break
      const pdf = text(0).replace(/#([a-f\d]{2})/gi,(_,hex)=>String.fromCharCode(parseInt(hex,16)))
      if (!/\/(JavaScript|JS|Launch|EmbeddedFile|RichMedia|XFA)\b/i.test(pdf)) return
    }
  }
  throw Error('FILE_TYPE')
}
