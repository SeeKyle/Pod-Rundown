import sys;sys.path.insert(0,'/home/claude/work')
from h import *
async def lab_page(p):
    b,pg,errs=await open_page(p,'l',700,500);await pg.evaluate('()=>{'+open('/home/claude/work/lab.js').read()+'}');return b,pg,errs
