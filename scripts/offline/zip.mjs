// A ZIP file with a fixed time and a fixed order, so that the same files give the same bytes.
import { Buffer } from 'node:buffer'
import { crc32, deflateRawSync } from 'node:zlib'

/** @param {[name: string, content: Buffer][]} files  @param {string} date YYYY-MM-DD */
export function zip(files, date) {
  const [year, month, day] = date.split('-').map(Number)
  const dosDate = ((year - 1980) << 9) | (month << 5) | day
  const parts = []
  const directory = []
  let offset = 0
  for (const [name, content] of files) {
    const path = Buffer.from(name)
    const packed = deflateRawSync(content, { level: 9 })
    // Version, flags (UTF-8 names), deflate, time, date, checksum and sizes: the same in both headers.
    const common = Buffer.alloc(26)
    common.writeUInt16LE(20, 0)
    common.writeUInt16LE(0x0800, 2)
    common.writeUInt16LE(8, 4)
    common.writeUInt16LE(dosDate, 8)
    common.writeUInt32LE(crc32(content), 10)
    common.writeUInt32LE(packed.length, 14)
    common.writeUInt32LE(content.length, 18)
    common.writeUInt16LE(path.length, 22)
    const central = Buffer.alloc(14)
    central.writeUInt32LE((0o100644 << 16) >>> 0, 6)
    central.writeUInt32LE(offset, 10)
    const local = Buffer.concat([Buffer.from('PK\x03\x04', 'latin1'), common, path, packed])
    directory.push(Buffer.concat([Buffer.from('PK\x01\x02\x14\x03', 'latin1'), common, central, path]))
    parts.push(local)
    offset += local.length
  }
  const central = Buffer.concat(directory)
  const end = Buffer.alloc(22)
  end.write('PK\x05\x06', 0, 'latin1')
  end.writeUInt16LE(files.length, 8)
  end.writeUInt16LE(files.length, 10)
  end.writeUInt32LE(central.length, 12)
  end.writeUInt32LE(offset, 16)
  return Buffer.concat([...parts, central, end])
}
