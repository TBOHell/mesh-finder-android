// M3 step 1: the message writer (encoder). Run: npm test
// Loads the app's core script from web/index.html and checks the bytes against values worked out by hand
// from the protobuf wire format and Meshtastic's field numbers. Recheck with the T1000-E's real answers.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { createHash } from 'node:crypto';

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
eq('hunt position config', hex(MF.pbEncode(hunt)), '10 01 28 0f 50 19 58 0f');
// set_config { position { ... } } with a passkey
eq('set config (hunt)', hex(MF.adminSetConfig(MF.CFG.POSITION, hunt, Uint8Array.from([1, 2]))),
  '92 02 0a 12 08 10 01 28 0f 50 19 58 0f aa 06 02 01 02');

// 3b. Heartbeat: Hunt with a 60 s broadcast (field 1) on top of the speed values
eq('hunt + heartbeat 60', hex(MF.pbEncode(MF.applySpeed({}, Object.assign({}, MF.SPEEDS.hunt, { broadcastSecs: 60 })))), '08 3c 10 01 28 0f 50 19 58 0f');
eq('calm heartbeat 900', hex(MF.pbEncode(MF.applySpeed({}, Object.assign({}, MF.SPEEDS.calm, { broadcastSecs: 900 })))), '08 84 07 10 01 28 3c 50 19 58 3c');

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

// 9. Channels (M3 tracker channel): get with index + 1; set a secondary "MF Trackers" with a key and exact position
eq('get channel 0 asks for 1', hex(MF.adminGetChannel(0)), '08 01');
const key = Uint8Array.from({ length: 32 }, (_, i) => i);
const setCh = MF.adminSetChannel({ index: 1, role: MF.CH_ROLE.SECONDARY, name: 'MF Trackers', psk: key, precision: 32 });
eq('set channel bytes', hex(setCh), '8a 02 39 08 01 12 33 12 20 ' + hex(key) + ' 1a 0b 4d 46 20 54 72 61 63 6b 65 72 73 3a 02 08 20 18 02');
// the radio answers get_channel with the same Channel message in field 2
const chMsg = MF.pb(MF.pb(setCh)[33][0].bytes);
const back = MF.parseAdmin(MF.pbEncode({ 2: [MF.W.msg(chMsg)] })).channel;
eq('channel read back', [back.index, back.role, back.name, back.psk.length, back.precision], [1, 2, 'MF Trackers', 32, 32]);
// precision 0 on the primary keeps its name and key (read-modify-write)
const prim = MF.adminSetChannel({ index: 0, role: MF.CH_ROLE.PRIMARY, precision: 0, raw: { settings: MF.pb(MF.pbEncode(MF.msg([2, MF.W.bytes([1])], [3, MF.W.str('')], [7, MF.W.msg(MF.msg([1, MF.W.varint(16)]))]))) } });
const pBack = MF.parseAdmin(MF.pbEncode({ 2: [MF.W.msg(MF.pb(MF.pb(prim)[33][0].bytes))] })).channel;
eq('primary: precision 0, key kept', [pBack.index, pBack.role, Array.from(pBack.psk), pBack.precision], [0, 1, [1], 0]);
// metadata and LoRa preset
const md = MF.parseAdmin(MF.pbEncode({ 13: [MF.W.msg(MF.msg([1, MF.W.str('2.7.15.567b8ea')], [9, MF.W.varint(71)], [11, MF.W.bool(true)]))] })).metadata;
eq('metadata', [md.firmware, MF.fwNum(md.firmware) >= MF.fwNum('2.7.1'), md.hasPKC, MF.fwNum('2.6.11') >= MF.fwNum('2.7.1')], ['2.7.15.567b8ea', true, true, false]);
const lora = MF.parseAdmin(MF.pbEncode({ 6: [MF.W.msg({ 6: [MF.W.msg(MF.msg([1, MF.W.bool(true)], [2, MF.W.varint(0)], [7, MF.W.varint(1)]))] })] })).lora;
eq('lora preset', [lora.usePreset, lora.presetName, lora.region], [true, 'LongFast', 1]);
eq('ping on channel 1', hex(MF.positionRequest(1, 2, 1)), '0a 16 15 01 00 00 00 18 01 22 06 08 03 12 00 18 01 35 02 00 00 00 48 03');

// 11. M6 encoder additions
eq('config reset (field 99)', hex(MF.adminFactoryResetConfig(Uint8Array.from([7]))), '98 06 01 aa 06 01 07');
eq('device wipe (94) can never be sent', [Object.values(MF.ADMIN).includes(94), 'adminFactoryResetDevice' in MF], [false, false]);
// LoRa: region and speed change, hop limit (8), tx enabled (9) and an unknown field stay
const loraRaw = MF.pb(MF.pbEncode(MF.msg([1, MF.W.bool(true)], [7, MF.W.varint(1)], [8, MF.W.varint(3)], [9, MF.W.bool(true)], [77, MF.W.varint(5)])));
eq('lora: MediumFast, EU_868, rest kept', hex(MF.pbEncode(MF.applyLora(loraRaw, { preset: 4, region: 3 }))), '08 01 10 04 38 03 40 03 48 01 e8 04 05');
eq('lora: back to LongFast drops field 2', hex(MF.pbEncode(MF.applyLora(MF.applyLora(loraRaw, { preset: 4 }), { preset: 0 }))), '08 01 38 01 40 03 48 01 e8 04 05');
eq('set lora config', hex(MF.adminSetConfig(MF.CFG.LORA, MF.applyLora({}, { preset: 4, region: 1 }), Uint8Array.from([2]))), '92 02 08 32 06 08 01 10 04 38 01 aa 06 01 02');
eq('region names', [MF.REGIONS[1], MF.REGIONS[3], MF.REGIONS[0]], ['US', 'EU_868', 'UNSET']);
// base64url: every byte value, all three tail lengths, both alphabets, padding
const all = Uint8Array.from({ length: 256 }, (_, i) => i);
eq('base64url round trip 256/255/254 bytes', [all, all.slice(1), all.slice(2)].map(b => hex(MF.unb64(MF.b64url(b))) === hex(b)), [true, true, true]);
eq('base64: known value, padded and standard alphabet', [MF.b64url(Uint8Array.from([0xfb, 0xff])), hex(MF.unb64('+/8=')), hex(MF.unb64('-_8'))], ['-_8', 'fb ff', 'fb ff']);
// The default channel link (LongFast, default key): recalled, not yet checked against the owner's Meshtastic app
const def = MF.parseChannelUrl('https://meshtastic.org/e/#CgMSAQESBggBQANIAQ');
eq('default link: one channel, default key, preset', [def.channels.length, def.channels[0].name, Array.from(def.channels[0].psk), def.lora.usePreset, def.lora.presetName, def.add], [1, '', [1], true, 'LongFast', false]);
eq('default link re-encodes identically', MF.channelUrl(def.channels.map(c => c.raw.settings), def.lora.raw), 'https://meshtastic.org/e/#CgMSAQESBggBQANIAQ');
// Our own share: two channels (one with an emoji name), MediumFast in the US, add mode; padded and unpadded both read
const st = (name, psk, prec) => MF.pb(MF.pbEncode(MF.msg([2, MF.W.bytes(psk)], [3, MF.W.str(name)], [7, MF.W.msg(MF.msg([1, MF.W.varint(prec)]))])));
const url = MF.channelUrl([st('Family 🐕', key, 13), st('MF Trackers', key.slice(0, 16), 32)], MF.applyLora({}, { preset: 4, region: 1 }), true);
const got = MF.parseChannelUrl(url), padded = MF.parseChannelUrl(url + '='.repeat((4 - url.split('#')[1].length % 4) % 4));
eq('share link round trip', [got.add, got.channels.map(c => c.name), got.channels.map(c => c.psk.length), got.channels.map(c => c.precision), got.lora.presetName, got.lora.regionName],
  [true, ['Family 🐕', 'MF Trackers'], [32, 16], [13, 32], 'MediumFast', 'US']);
eq('padded link reads the same', JSON.stringify(padded.channels.map(c => c.name)), JSON.stringify(got.channels.map(c => c.name)));
eq('no scheme, extra spaces', MF.parseChannelUrl('  meshtastic.org/e/#CgMSAQESBggBQANIAQ \n').channels.length, 1);
// A contact link from the owner's Meshtastic app (2026-12-05, the T1000-E): /v/ is SharedContact, not channels. Public key only.
const contact = 'https://meshtastic.org/v/#COL950oSVAoJITA5NTlmZWUyEhFNZXNodGFzdGljIHRlc3QgMRoEdHN0MSIGzlEJWf7iKEc4BUIgPXw5RQlilZj1uxhKCwscvdHEyNVhbO3wgpynooQGnlBIASAB';
const cm = MF.pb(MF.unb64(contact.split('#')[1])), cu = MF.pb(cm[2][0].bytes);
eq('contact link is not read as channels', MF.parseChannelUrl(contact), null);
eq('contact link decodes: node, names, T1000-E, tracker role', [cm[1][0].n.toString(16), new TextDecoder().decode(cu[2][0].bytes), new TextDecoder().decode(cu[3][0].bytes), cu[5][0].n, cu[7][0].n, cu[8][0].bytes.length],
  ['959fee2', 'Meshtastic test 1', 'tst1', 71, 5, 32]);
eq('contact link re-encodes identically', MF.b64url(MF.pbEncode(cm)), contact.split('#')[1]);
// The config stream: FromRadio config (5), channel (10), metadata (13) read like admin answers
const fr = (f, inner) => MF.parseFromRadio(MF.pbEncode({ [f]: [MF.W.msg(inner)] }));
const frL = fr(5, { 6: [MF.W.msg(MF.applyLora({}, { preset: 4, region: 1 }))] }), frC = fr(10, chMsg), frM = fr(13, MF.msg([1, MF.W.str('2.7.15')]));
eq('config stream: lora, channel, metadata', [frL.type, frL.admin.lora.presetName, frL.admin.lora.regionName, frC.admin.channel.name, frC.admin.channel.index, frM.admin.metadata.firmware],
  ['config', 'MediumFast', 'US', 'MF Trackers', 1, '2.7.15']);
// The channel a packet or node was heard on
const onCh = MF.parseFromRadio(MF.pbEncode({ 2: [MF.W.msg({ 1: [MF.W.fixed32(9)], 3: [MF.W.varint(2)], 4: [MF.W.msg({ 1: [MF.W.varint(1)], 2: [MF.W.bytes([104, 105])] })] })] }));
const niCh = MF.parseFromRadio(MF.pbEncode({ 4: [MF.W.msg(MF.msg([1, MF.W.varint(9)], [7, MF.W.varint(3)]))] }));
eq('heard on channel', [onCh.channel, onCh.pki, niCh.channel], [2, false, 3]);
// set_owner keeps the radio's other User fields (is_licensed 6 here)
const ownRaw = MF.pb(MF.pbEncode(MF.msg([1, MF.W.str('!abc')], [2, MF.W.str('Old')], [3, MF.W.str('OL')], [6, MF.W.bool(true)])));
eq('set owner keeps other fields', hex(MF.adminSetOwner('Tim', 'TP', null, ownRaw)), '82 02 11 0a 04 21 61 62 63 12 03 54 69 6d 1a 02 54 50 30 01');

// Not channel links: nothing, wrong site, empty, not base64, no channels
eq('rejects junk', ['', 'hello', 'https://example.com/e/#CgMSAQE', 'https://meshtastic.org/e/#', 'https://meshtastic.org/e/#!!!', 'https://meshtastic.org/e/#EgA', null].map(MF.parseChannelUrl), [null, null, null, null, null, null, null]);

// 10. Trails: impossible jumps and smoothing (owner requests 2026-12-01)
const R = 6371008.8, mLat = Math.PI * R / 180, at = (m, t, gt) => ({ lat: 43 + m / mLat, lon: -89.5, t: t * 1000, ...(gt ? { gt: gt * 1000 } : {}) });
eq('2 km in 10 s from the last point: held', MF.trailStep(at(0, 0), null, at(2000, 10), 15), 'pend');
eq('then a fix near the jump: real move', MF.trailStep(at(0, 0), at(2000, 10), at(2010, 20), 15), 'real');
eq('then a fix near the old trail: glitch', MF.trailStep(at(0, 0), at(2000, 10), at(5, 20), 15), 'glitch');
eq('dog sprinting 12 m/s for 10 s: normal', MF.trailStep(at(0, 0), null, at(120, 10), 15), 'add');
eq('5 min GPS gap, 400 m away: joins', MF.trailStep(at(0, 0), null, at(400, 300), 15), 'add');
eq('friend 30 m/s (car): normal at 45 limit', MF.trailStep(at(0, 0), null, at(300, 10), 45), 'add');
eq('GPS times win over heard times', MF.trailStep(at(0, 0, 1000), null, at(1500, 10, 1100), 15), 'add');
// smoothing: a 5 min sniffing stop (30 fixes within 5 m) becomes one point; ends never move
const sniff = [at(0, 0)]; for (let i = 1; i <= 30; i++) sniff.push(at(100 + (i % 3) * 2, i * 10)); sniff.push(at(200, 320));
const sm = MF.smoothTrail(sniff);   /* thin: start, the stop (one point), the newest = 3; rounding x2: 3 -> 6 -> 12 */
eq('sniff stop: 32 fixes thin to 3 (12 after rounding), ends kept', [sm.length, sm[0].lat === sniff[0].lat, sm[sm.length - 1].lat === sniff[sniff.length - 1].lat], [3 * 4, true, true]);

// 8. A message read from the radio and written back is byte-identical (decode -> encode round trip)
const sample = MF.pbEncode({ 1: [MF.W.varint(-5)], 2: [MF.W.sfixed32(-890000000)], 3: [MF.W.float(1.5)], 4: [MF.W.str('héllo')], 8: [MF.W.bytes([0, 255])], 8: [MF.W.bytes([1]), MF.W.bytes([2])] });
eq('round trip identical', hex(MF.pbEncode(MF.pb(sample))), hex(sample));

// M6 QR: the default-channel link as a QR, module for module the same as the reference encoder (npm qrcode, level M, same mask),
// and decoded by jsQR (both checked by hand in a scratch folder, 2026-12-05; neither is a dependency)
const qr = MF.qrMatrix('https://meshtastic.org/e/#CgMSAQESBggBQANIAQ');
eq('QR default link: version 4', qr.length, 33);
eq('QR default link: modules match the reference', createHash('sha1').update(qr.map(r => r.map(b => b ? 1 : 0).join('')).join('/')).digest('hex').slice(0, 16), '9be488b12220cb09');
eq('QR one letter: version 1', MF.qrMatrix('A').length, 21);
eq('QR too long for any version', MF.qrMatrix('x'.repeat(2400)), null);

// Guest pass [slot]: frequency slot as the firmware hashes it (bench, 2026-12-07: 7498 blank = 20 at 906.875 MHz, "Bench" = 62 at 917.375 MHz)
eq('slot: US Long Fast, blank main', MF.loraSlot(1, 0, ''), 20);
eq('slot: US Long Fast, "Bench"', MF.loraSlot(1, 0, 'Bench'), 62);
eq('slot: untested region gives null', MF.loraSlot(3, 0, ''), null);
eq('slot: custom speed gives null', MF.loraSlotOf({ usePreset: false, region: 1, preset: 0, slot: 0 }, ''), null);
eq('slot: a set channel_num wins over the hash', MF.loraSlotOf({ usePreset: true, region: 1, preset: 0, slot: 20 }, 'Bench'), 20);
eq('applyLora writes channel_num (field 11)', hex(MF.pbEncode(MF.applyLora({}, { region: 1, preset: 0, slot: 20 }))), '08 01 38 01 58 14');
eq('applyLora slot 0 leaves field 11 off', hex(MF.pbEncode(MF.applyLora(MF.applyLora({}, { slot: 20 }), { slot: 0 }))), '08 01');

// Guest pass: what a scanned code becomes (docs/guest-pass.md, What a pass holds)
const chs = (...names) => names.map(nm => ({ 3: [MF.W.str(nm)], 2: [MF.W.bytes(Uint8Array.from([1]))] }));
const code = (names, lora) => MF.parseChannelUrl(MF.channelUrl(chs(...names), MF.applyLora({}, lora)));
const usLF = { usePreset: true, region: 1, preset: 0, slot: 0 };
const kind = (p, my = usLF, prim = '') => { const r = MF.passFromCode(p, my, prim); return r.kind + (r.why ? ':' + r.why : ''); };
eq('pass: same speed, same blank main is the channel list', kind(code(['', 'Sam'], { region: 1, preset: 0 })), 'same');
eq('pass: Medium Fast friend makes a pass', kind(code(['', 'Sam'], { region: 1, preset: 4 })), 'pass');
eq('pass: same speed, other main name is a pass (the bench find)', kind(code(['Bench', 'Sam'], { region: 1, preset: 0 })), 'pass');
eq('pass: other main name but the same set slot is the channel list', kind(code(['Bench'], { region: 1, preset: 0, slot: 20 })), 'same');
eq('pass: a code with no region is read as yours', kind(code(['Sam'], { preset: 4 })), 'pass');
eq('pass: another region gives no pass', kind(code(['Sam'], { region: 3, preset: 4 })), 'no:region');
eq('pass: custom speed gives no pass', kind(MF.parseChannelUrl(MF.channelUrl(chs('Sam'), { 1: [MF.W.bool(false)], 7: [MF.W.varint(1)] }))), 'no:custom');
eq('pass: untested region gives no pass', kind(code(['Sam'], { region: 3, preset: 4 }), { ...usLF, region: 3 }), 'no:slot');
eq('pass: code without LoRa is the channel list', kind(MF.parseChannelUrl('https://meshtastic.org/e/#' + MF.b64url(MF.channelSet(chs('Sam'))))), 'same');
const sam = MF.passFromCode(code(['', 'Sam', 'Hike'], { region: 1, preset: 4 }), usLF, '').pass;
eq('pass: name is the first named channel, slot hashed from the blank main', [sam.name, sam.preset, sam.slot, sam.channels.join(',')], ['Sam', 4, MF.loraSlot(1, 4, ''), 'Sam,Hike']);
eq('pass: no named channel is "Friend"', MF.passFromCode(code([''], { region: 1, preset: 4 }), usLF, '').pass.name, 'Friend');
const up1 = MF.passUpsert([], { ...sam, at: 1 }), up2 = MF.passUpsert(up1.list, { ...sam, slot: 7, at: 2 });
eq('pass: a new friend goes on the wheel', [up1.list.length, up1.i, up1.updated], [1, 0, false]);
eq('pass: the same friend again updates the card', [up2.list.length, up2.updated, up2.list[0].slot, up1.list[0].slot], [1, true, 7, sam.slot]);
const anon = MF.passFromCode(code([''], { region: 1, preset: 4 }), usLF, '').pass, up3 = MF.passUpsert(MF.passUpsert([], anon).list, anon);
eq('pass: a code with no named channel is always a new card', [anon.key, up3.list.length], ['', 2]);
eq('pass: another friend is a second card', MF.passUpsert(up2.list, MF.passFromCode(code(['', 'Ann'], { region: 1, preset: 4 }), usLF, '').pass).list.length, 2);

// Guest pass: the home record (docs/guest-pass.md, Home)
const home = MF.homeFrom({ usePreset: true, region: 1, preset: 0, slot: 0 }, sam, ['Sam', 'Hike'], [0x9e757498]);
eq('home: saves region, speed, slot 0, the pass, its channels and trackers', [home.region, home.preset, home.slot, home.pass.name, home.channels.join(','), home.trackers[0].at], [1, 0, 0, 'Sam', 'Sam,Hike', 'came']);
const lo = (preset, slot, region = 1) => ({ usePreset: true, region, preset, slot });
eq('home: on home settings is home', MF.homeWhere(home, lo(0, 0)), 'home');
eq('home: on the pass shows as on', MF.homeWhere(home, lo(4, sam.slot)), 'pass');
eq('home: a hashed slot that happens to match is still not home (0 stays 0)', MF.homeWhere(home, lo(0, MF.loraSlot(1, 0, ''))), 'neither');
eq('home: anything else is neither', [MF.homeWhere(home, lo(3, 0)), MF.homeWhere(home, lo(0, 0, 3)), MF.homeWhere(home, { usePreset: false, region: 1 })], ['neither', 'neither', 'neither']);
eq('home: no record is none', MF.homeWhere(null, lo(0, 0)), 'none');
eq('home: settled only when no tracker is still away', [MF.homeSettled(home), MF.homeSettled({ ...home, trackers: [{ at: 'home' }, { at: 'left' }] }), MF.homeSettled(MF.homeFrom(lo(0, 0), sam, [], []))], [false, true, true]);

// Adopt, tag on another speed (docs/milestone-3.md, Adopt table)
const LF = (slot = 0, region = 1) => ({ usePreset: true, region, preset: 0, slot });
eq('match: same speed, slot 0, same primary name: nothing to write', MF.tagLoraMatch(LF(), '', LF(), ''), null);
eq('match: Medium Fast tag, same name: speed set, slot field copied (0 stays 0)', MF.tagLoraMatch(LF(), '', { ...LF(), preset: 4 }, '').want, { preset: 0, slot: 0 });
eq('match: Long Turbo tag is not "slot only"', MF.tagLoraMatch(LF(), '', { ...LF(), preset: 9 }, '').slotOnly, false);
eq('sameLora: same speed, slot 0 and unset slot match', MF.sameLora(LF(), { ...LF(), slot: undefined }), true);
eq('sameLora: another speed is a speed-matched tag', MF.sameLora(LF(), { ...LF(), preset: 4 }), false);
eq('sameLora: another region or slot differs; missing settings never match', [MF.sameLora(LF(), { ...LF(), region: 3 }), MF.sameLora(LF(), { ...LF(), slot: 5 }), MF.sameLora(null, LF())], [false, false, false]);
const nm = MF.tagLoraMatch(LF(), '', LF(), 'Bench');
eq('match: same speed, other primary name: your worked-out slot is written', [nm.want.slot, nm.slotOnly, nm.was, nm.now], [MF.loraSlot(1, 0, ''), true, MF.loraSlot(1, 0, 'Bench'), MF.loraSlot(1, 0, '')]);
eq('match: other name but a channel_num landing on your slot: nothing to write', MF.tagLoraMatch(LF(), '', LF(MF.loraSlot(1, 0, '')), 'Bench'), null);
eq('match: custom-speed tag is set to your preset', MF.tagLoraMatch(LF(), '', { usePreset: false, region: 1, preset: 0, slot: 0 }, '').want, { preset: 0, slot: 0 });
eq('match: region set when asked, slot copied', MF.tagLoraMatch(LF(), '', LF(0, 3), '', true).want, { preset: 0, slot: 0, region: 1 });
eq('match: region outside the slot table, other name: cannot work it out', MF.tagLoraMatch(LF(0, 3), '', { ...LF(0, 3), preset: 4 }, 'X'), { no: 'slot' });
eq('match: region outside the slot table, same name: copied', MF.tagLoraMatch(LF(0, 3), 'A', { ...LF(0, 3), preset: 4 }, 'A').want, { preset: 0, slot: 0 });

// v91: add_contact (66) for a node the radio never heard; bytes from meshtastic 2.7.11 (Python), read-back owner fields kept
{ const u = MF.pb(MF.pbEncode({ 2: [MF.W.str('Neo')], 3: [MF.W.str('NEO')], 5: [MF.W.varint(71)] })), key = Uint8Array.from({ length: 32 }, (_, i) => i);
  eq('add contact', hex(MF.adminAddContact(0x4bc6e588, u, key, Uint8Array.from([1, 2]))),
    '92 04 43 08 88 cb 9b de 04 12 39 0a 09 21 34 62 63 36 65 35 38 38 12 03 4e 65 6f 1a 03 4e 45 4f 28 47 42 20 00 01 02 03 04 05 06 07 08 09 0a 0b 0c 0d 0e 0f 10 11 12 13 14 15 16 17 18 19 1a 1b 1c 1d 1e 1f 20 01 aa 06 02 01 02'); }

console.log(`\n${n - fails}/${n} passed`);
process.exit(fails ? 1 : 0);
