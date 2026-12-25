set -e
cd /home/claude/cdw && python3 build_crawl.py >/dev/null && node --check crawl.js
python3 - <<'PY'
exp=open('/home/claude/work/exp.js').read()
s=open('/home/claude/cdw/crawl.js').read();i=s.rindex('})();');open('/tmp/site/crawl_t.js','w').write(s[:i]+exp+s[i:])
PY
