"""Temporary build-only audio synthesis for original Spotlight cards."""
import hashlib, io, json, os, pathlib, re, struct, sys, zipfile, zlib, subprocess
P=pathlib.Path
root=P(".")
parts=sorted((root/"app/voice-assets-parts").glob("part-*.bin"))
base=b"".join(p.read_bytes() for p in parts)
assert hashlib.sha256(base).hexdigest()==(root/"app/voice-assets.sha256").read_text().strip()
with zipfile.ZipFile(io.BytesIO(base)) as z: old=set(z.namelist())
key=lambda x: re.sub(r"[^\w']+"," ",x.lower().replace("’","'").replace("ё","е").replace("_"," ")).strip()
voices=(root/"app/src/main/assets/www/voices.js").read_text()
maps={lang.lower():json.loads(s) for lang,s in re.findall(r"const NEURAL_(EN|RU)\s*=\s*(\{.*?\});",voices,re.S)}
texts={"en":{},"ru":{}}
for l in (root/"docs/spotlight/word-cards.tsv").read_text().splitlines():
    if not l or l.startswith("#"): continue
    _,word,syl,ipa,ru,ex,exru=l.split("|")
    for t in [word,ex,*syl.split("·"),*ex.split()]:
        k=key(t)
        if k: texts["en"].setdefault(k,t)
    for t in [ru,exru]:
        texts["ru"].setdefault(key(t.replace("+","")),t)
tasks={}
for lang in ("en","ru"):
    tasks[lang]=[(p,texts[lang][k]) for k,p in maps[lang].items() if p not in old]
    assert len(tasks[lang])=={"en":724,"ru":577}[lang],(lang,len(tasks[lang]))
clip_dir=P("clips")
def out(path): return clip_dir/path
def recover():
    # Recover complete local ZIP records; the final record may be cut off.
    partial=b"".join(p.read_bytes() for p in parts[:8])+b"".join(p.read_bytes() for p in sorted(P("tools/spotlight/recovered").glob("*.bin")))
    wanted={p for p,_ in tasks["ru"]}
    off=0;count=0
    while off+30<=len(partial):
        sig,ver,flag,method,tm,dt,crc,cs,us,nl,xl=struct.unpack_from("<I5H3I2H",partial,off)
        if sig!=0x04034b50 or flag&8: break
        pos=off+30+nl+xl
        if pos+cs>len(partial): break
        name=partial[off+30:off+30+nl].decode("utf-8")
        if name in wanted:
            data=partial[pos:pos+cs]
            data=zlib.decompress(data,-15) if method==8 else data
            assert len(data)==us and zlib.crc32(data)==crc,name
            dest=out(name);dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(data);count+=1
        off=pos+cs
    print("Recovered",count,"Russian clips",flush=True)
def synth(lang,shard=0,shards=1):
    import numpy as np
    if lang=="ru":
        recover()
        import torch
        torch.set_num_threads(2);torch.set_num_interop_threads(1)
        engine=torch.package.PackageImporter("silero.pt").load_pickle("tts_models","model")
    else:
        import onnxruntime as ort
        from kokoro_onnx import Kokoro
        so=ort.SessionOptions();so.intra_op_num_threads=2;so.inter_op_num_threads=1
        engine=Kokoro.from_session(ort.InferenceSession("kokoro.onnx",sess_options=so,providers=["CPUExecutionProvider"]),"kokoro-voices.bin")
    for i,(path,text) in enumerate(tasks[lang][shard::shards]):
        dest=out(path)
        if dest.is_file(): continue
        dest.parent.mkdir(parents=True,exist_ok=True)
        if lang=="ru":
            wav=engine.apply_tts(text=text,speaker="ru_oksana",sample_rate=24000,put_accent=True,put_yo=True)
            sr=24000;af=["-af","atempo=0.93"]
        else:
            wav,sr=engine.create(text.strip(".,!?;:"),voice="af_heart",lang="en-gb",speed=1.0)
            af=[]
        wave=np.asarray(wav,dtype=np.float32)
        assert np.isfinite(wave).all() and wave.size>2400 and float(np.max(np.abs(wave)))>.005,(path,text,wave.size)
        subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(sr),"-ac","1","-i","pipe:0",*af,"-ar","24000","-ac","1","-b:a","96k",str(dest)],input=wave.astype("<f4").tobytes(),check=True)
        if i%10==0: print(lang,shard,i,path,flush=True)
def pack():
    p=P("spotlight-voice-pack.zip");p.write_bytes(base)
    with zipfile.ZipFile(p,"a",compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
        for lang in ("ru","en"):
            for path,_ in tasks[lang]:
                f=out(path);assert f.is_file() and f.stat().st_size>0,path
                z.write(f,path)
    with zipfile.ZipFile(p) as z:
        expected={p for m in maps.values() for p in m.values()}
        assert set(z.namelist())==expected and len(z.namelist())==2293 and z.testzip() is None
    print(p.stat().st_size,hashlib.sha256(p.read_bytes()).hexdigest(),flush=True)
if sys.argv[1]=="pack": pack()
else: synth(sys.argv[1],*(int(x) for x in sys.argv[2:]))
