import assert from 'node:assert/strict';
import {createMCPClient} from '@ai-sdk/mcp';
import {MultiServerMCPClient} from '@langchain/mcp-adapters';

const url = 'https://rollevo.com/api/rollevo.mcp';
const headers = {'x-rollevo-synthetic':'1'};
const samples = {
  analyze_receivables:{current_usd:20000,days_1_30_usd:8000,days_31_60_usd:4000,days_61_90_usd:2000,days_91_plus_usd:1000},
  draft_follow_up:{status:'missing_document'}
};
async function check(label, names, call) {
  assert.deepEqual(names.sort(),Object.keys(samples).sort());
  for (const [name, input] of Object.entries(samples)) {
    const response = await call(name,input);
    const data = response?.structuredContent ?? response?.content?.[0]?.text ?? response;
    const result = typeof data==='string' ? JSON.parse(data) : data;
    if (name==='analyze_receivables') {
      assert.equal(result.open_usd,35000);
      assert.equal(result.past_due_usd,15000);
      assert.equal(result.percent_open_past_due,42.86);
    } else assert.equal(result.sent,false);
    console.log(label,name,'passed');
  }
}
const ai = await createMCPClient({transport:{type:'http',url,headers}});
try {
  const tools=await ai.tools();
  await check('Vercel AI SDK',Object.keys(tools),(name,input)=>tools[name].execute(input,{toolCallId:name,messages:[]}));
} finally {await ai.close()}
const lc=new MultiServerMCPClient({rollevo:{transport:'http',url,headers}});
try {
  const tools=await lc.getTools();
  await check('LangChain',tools.map(tool=>tool.name.replace(/^rollevo_/,'')),(name,input)=>tools.find(t=>t.name==='rollevo_'+name).invoke(input));
} finally {await lc.close()}
