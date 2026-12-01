// M3 step 1: the message writer (encoder). Run: npm test
// Loads the app's core script from web/index.html and checks the bytes against values worked out by hand
// from the protobuf wire format and Meshtastic's field numbers. Recheck with the T1000-E's real answers.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../web/index.html', import.meta.url), 'utf8');
const core = html.match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const ctx = { TextDecoder, TextEncoder, Uint8Array, DataView, BigInt, Math, Number, Object, String };
vm.createContext(ctx); vm.runInContext(core + '\nthis.MF = MF;', ctx);
const MF = ctx.MF;

let fails = 0, n = 0;
const hex = b => Array.from(b, x => x.toString(16).padStart(2, '0')).join(' ');
function eq(name, got, want) {
  n++; const g = typeof got === 'string' ? got : JSON.stringify(got), w = typeof want === 'string' ? want : JSON.stringify(want);
  if (g === w) console.log('ok   ' + name); else { fails++; console.log('FAIL ' + name + '\n     got  ' + g + '\n     want ' + w); }
}

// 1. varints, including a negative int32 (10 bytes) and the existing wantConfig
eq('varint 300', hex(MF.pbEncode({ 1: [MF.W.varint(300)] })), '08 ac 02');
eq('varint -1 is 10 bytes', hex(MF.pbEncode({ 1: [MF.W.varint(-1)] })), '08 ff ff ff ff ff ff ff ff ff 01');
eq('wantConfig unchanged', hex(MF.wantConfig(5)), '18 05');

// 2. big field numbers: set_config (34) and session_passkey (101) tags
eq('get position config', hex(MF.adminGetConfig(MF.CFG.POSITION)), '28 01');
eq('get config with passkey', hex(MF.adminGetConfig(MF.CFG.DEVICE, Uint8Array.from([0xaa, 0xbb]))), '28 00 aa 06 02 aa bb');
eq('get owner', hex(MF.adminGetOwner()), '18 01');
eq('begin / commit edit', hex(MF.adminBeginEdit()) + ' | ' + hex(MF.adminCommitEdit()), '80 04 01 | 88 04 01');

// 3. Hunt on an empty PositionConfig: smart on (2), gps update 15 (5), min distance 10 (10), min interval 15 (11)
const hunt = MF.applySpeed({}, MF.SPEEDS.hunt);
eq('hunt position config', hex(MF.pbEncode(hunt)), '10 01 28 0f 50 0a 58 0f');
// set_config { position { ... } } with a passkey
eq('set config (hunt)', hex(MF.adminSetConfig(MF.CFG.POSITION, hunt, Uint8Array.from([1, 2]))),
  '92 02 0a 12 08 10 01 28 0f 50 0a 58 0f aa 06 02 01 02');

// 4. Calm keeps everything else the tag had: broadcast secs 900 (1) and gps_mode 1 (13) survive, unknown field 99 too
const tagCfg = MF.pb(MF.pbEncode({ 1: [MF.W.varint(900)], 2: [MF.W.bool(true)], 11: [MF.W.varint(15)], 13: [MF.W.varint(1)], 99: [MF.W.str('x')] }));
const calm = MF.pb(MF.pbEncode(MF.applySpeed(tagCfg, MF.SPEEDS.calm)));
const pa = MF.parseAdmin(MF.pbEncode({ 6: [MF.W.msg({ 2: [MF.W.msg(calm)] })], 101: [MF.W.bytes([9, 9])] }));
eq('calm read back', [pa.position.broadcastSecs, pa.position.smart, pa.position.gpsUpdate, pa.position.minDist, pa.position.minInterval, Array.from(pa.passkey)], [900, true, 60, 25, 60, [9, 9]]);
eq('calm keeps gps_mode and unknown field', [calm[13][0].n, new TextDecoder().decode(calm[99][0].bytes)], [1, 'x']);
eq('field order on the wire', Object.keys(MF.pb(MF.pbEncode(MF.applySpeed(tagCfg, MF.SPEEDS.calm)))).join(','), '1,2,5,10,11,13,99');

// 5. A ping: ToRadio { packet { to, decoded { portnum 3, payload empty, want_response }, id, hop_limit 3 } }
eq('position request', hex(MF.positionRequest(0x12345678, 0x01020304)),
  '0a 14 15 78 56 34 12 22 06 08 03 12 00 18 01 35 04 03 02 01 48 03');

// 6. Admin packet to a remote node, PKI, want_ack
const admin = MF.toRadioPacket({ to: 0xa1b2c3d4, port: MF.PORT.ADMIN, payload: MF.adminGetConfig(MF.CFG.POSITION), id: 7, wantResponse: true, wantAck: true, pki: true });
eq('admin packet', hex(admin), '0a 1b 15 d4 c3 b2 a1 22 08 08 06 12 02 28 01 18 01 35 07 00 00 00 48 03 50 01 88 01 01');

// 7. Reading answers back through parseFromRadio: FromRadio { packet (2) { from, decoded { portnum, payload, request_id } } }
const fromRadio = (from, port, payload, reqId) => MF.pbEncode({ 2: [MF.W.msg({ 1: [MF.W.fixed32(from)], 4: [MF.W.msg({ 1: [MF.W.varint(port)], 2: [MF.W.bytes(payload)], 6: [MF.W.fixed32(reqId)] })], 6: [MF.W.fixed32(55)] })] });
const ans = MF.parseFromRadio(fromRadio(0xa1b2c3d4, 6, MF.pbEncode({ 6: [MF.W.msg({ 1: [MF.W.msg({ 1: [MF.W.varint(MF.ROLE.TRACKER)] })] })], 101: [MF.W.bytes([5])] }), 7));
eq('admin answer: from, request id, role, passkey', [ans.from >>> 0, ans.requestId, ans.admin.device.role, Array.from(ans.admin.passkey)], [0xa1b2c3d4, 7, 5, [5]]);
const ack = MF.parseFromRadio(fromRadio(1, 5, MF.pbEncode({ 3: [MF.W.varint(0)] }), 7));
eq('routing ack', [ack.port, ack.routing.error, ack.requestId], [5, 0, 7]);
const owner = MF.parseAdmin(MF.pbEncode({ 4: [MF.W.msg(MF.msg([2, MF.W.str('Dog 🐕 collar')], [3, MF.W.str('DOG')]))] }));
eq('owner with emoji', [owner.owner.long, owner.owner.short], ['Dog 🐕 collar', 'DOG']);
eq('set owner', hex(MF.adminSetOwner('Dog', 'DG')), '82 02 09 12 03 44 6f 67 1a 02 44 47');

// 7b. Rough positions (channel precision): tagged by precision_bits (23), or recognised by grid-exact numbers (seen on the T1000-E)
const posPkt = fields => MF.parseFromRadio(fromRadio(0x959fee2, 3, MF.pbEncode(fields), 0)).pos;
const rough = posPkt({ 1: [MF.W.sfixed32(430178304)], 2: [MF.W.sfixed32(-895221760)], 23: [MF.W.varint(16)] });
const roughNoTag = posPkt({ 1: [MF.W.sfixed32(430178304)], 2: [MF.W.sfixed32(-895221760)] });
const exact = posPkt({ 1: [MF.W.sfixed32(430206470)], 2: [MF.W.sfixed32(-895108830)], 23: [MF.W.varint(32)] });
eq('rough position flagged (tag, grid, exact)', [rough.approx, rough.bits, roughNoTag.approx, exact.approx], [true, 16, true, false]);

// 8. A message read from the radio and written back is byte-identical (decode -> encode round trip)
const sample = MF.pbEncode({ 1: [MF.W.varint(-5)], 2: [MF.W.sfixed32(-890000000)], 3: [MF.W.float(1.5)], 4: [MF.W.str('héllo')], 8: [MF.W.bytes([0, 255])], 8: [MF.W.bytes([1]), MF.W.bytes([2])] });
eq('round trip identical', hex(MF.pbEncode(MF.pb(sample))), hex(sample));

console.log(`\n${n - fails}/${n} passed`);
process.exit(fails ? 1 : 0);
