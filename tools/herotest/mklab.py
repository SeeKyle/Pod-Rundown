# lab build: a copy of the game with a one-panel test arena. Never published.
s=open('/home/claude/cdw/crawl.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
r("const scroll=this.pvp||this.exiting?0:","const scroll=this.lab||this.pvp||this.exiting?0:")
r("const stageDone=this.dist>=this.st.len;\n","const stageDone=this.dist>=this.st.len;if(this.lab)this.labSpawn(dt);\n")
r("else if(!stageDone&&!this.exiting){\n      // 0.12.6","else if(!this.lab&&!stageDone&&!this.exiting){\n      // 0.12.6")
r("    if(!stageDone&&!this.demo){if(!this.demo&&!this.bossFormDone)","    if(this.lab){}else if(!stageDone&&!this.demo){if(!this.demo&&!this.bossFormDone)")
r("if(!this.demo&&!this.pvp&&!this.exiting&&this.dist<this.st.len&&!this.st.boss){if(this.pushAt==null)","if(!this.lab&&!this.demo&&!this.pvp&&!this.exiting&&this.dist<this.st.len&&!this.st.boss){if(this.pushAt==null)")
exp=open('/home/claude/work/exp.js').read()+r"""
{const tb0=tbuff;tbuff=function(o,B,dur){const n=(o.tb||[]).length;tb0(o,B,dur);const g=CURG;if(g&&g.lab&&g.lab.tb)g.lab.tb(o,o.tb[o.tb.length-1],B,CUR_ACTOR);};window.T.actor=()=>CUR_ACTOR;}
"""
i=s.rindex('})();');open('/tmp/site/crawl_l.js','w').write(s[:i]+exp+s[i:])
h=open('/tmp/site/t.html').read();assert 'crawl_t.js' in h;open('/tmp/site/l.html','w').write(h.replace('crawl_t.js','crawl_l.js'))
