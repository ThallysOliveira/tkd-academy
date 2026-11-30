import pathlib, tempfile, subprocess, shutil, json, re, sys
ROOT=pathlib.Path(__file__).resolve().parent
PIN="56f5a3dedb2949a91a9f9eefe3ae58c5650a2f0c"
with tempfile.TemporaryDirectory() as tmp:
    src=pathlib.Path(tmp)/"upstream"
    subprocess.run(["git","init",str(src)],check=True)
    subprocess.run(["git","-C",str(src),"fetch","--depth=1","https://github.com/bgovanlu/visualtkd.git",PIN],check=True)
    subprocess.run(["git","-C",str(src),"checkout","--detach","FETCH_HEAD"],check=True)
    cat=src/"data/catalog.json"
    d=json.loads(cat.read_text()); d["itf"]=[]; d["kicho"]=[]; d["itfRefs"]=[]
    cat.write_text(json.dumps(d,ensure_ascii=False))
    for p in (src/"forms").glob("*.json"):
        if json.loads(p.read_text()).get("slug","").startswith(("itf/","kicho/")): p.unlink()
    lib=src/"data/techniques.json"
    d=json.loads(lib.read_text())
    for group in ("stances","techniques"):
        for item in d[group].values(): item.pop("itf",None)
    lib.write_text(json.dumps(d,ensure_ascii=False))
    subprocess.run([sys.executable,str(src/"tools/build_site.py")],cwd=src,check=True)
    dest=ROOT/"visualtkd"
    dest.mkdir(exist_ok=True)
    slugs=["taegeuk/"+str(i) for i in range(1,9)]+["koryo","keumgang","taebaek","pyongwon","sipjin","jitae","cheonkwon","hansu","ilyeo"]
    for slug in slugs+["library","how-to-read"]:
        shutil.copytree(src/"site"/slug,dest/slug,dirs_exist_ok=True)
    for p in dest.rglob("*.html"):
        h=p.read_text()
        h=re.sub(r'((?:href|src)=["\x27])/(?!/)',r'\1/visualtkd/',h)
        h=h.replace('"/library/','"/visualtkd/library/').replace("'/library/","'/visualtkd/library/")
        h=h.replace('/visualtkd/forms/','/visualtkd/').replace('/visualtkd/history/','/visualtkd/how-to-read/')
        h=h.replace('</body>','<p style="padding:16px;text-align:center"><a href="/">TKD Academy</a> · VisualTKD / bgovanlu · reprodução autorizada pelo proprietário, conforme informado por Thallys Oliveira.</p></body>')
        p.write_text(h)
    links="".join('<li><a href="/visualtkd/'+s+'/">'+s+'</a></li>' for s in slugs)
    (dest/"index.html").write_text('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>VisualTKD | TKD Academy</title><h1>VisualTKD · WT/Kukkiwon</h1><p><a href="/">Voltar à TKD Academy</a> · <a href="/visualtkd/library/">Biblioteca original</a> · <a href="/visualtkd/how-to-read/">Guia</a></p><ul>'+links+'</ul><p>VisualTKD / bgovanlu · reprodução autorizada.</p></html>')
    print("VisualTKD WT: 17 formas e biblioteca geradas")

    # Native data and renderer, derived from authorized upstream.
    source=(src/"site/library/blocks/index.html").read_text()
    scripts=re.findall(r"<script[^>]*>([\s\S]*?)</script>",source)
    renderer=next(s for s in scripts if "function figure(m" in s)
    renderer=renderer[:renderer.rfind("})();")]+"window.TKDFigures={figure,feet};\n})();"
    (dest/"renderer.js").write_text(renderer)
    forms=[json.loads(p.read_text()) for p in (src/"forms").glob("*.json")]
    forms=[f for f in forms if f["slug"] in slugs]
    forms.sort(key=lambda f:slugs.index(f["slug"]))
    data=json.loads(lib.read_text())
    (dest/"native.json").write_text(json.dumps({"forms":forms,"library":data},ensure_ascii=False))
