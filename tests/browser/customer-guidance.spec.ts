import {test,expect} from '@playwright/test';
import {createRequire} from 'node:module';
test.beforeEach(async({page})=>{await page.addInitScript(()=>sessionStorage.setItem('takween-entry-seen','1'));await page.emulateMedia({reducedMotion:'reduce'});});

test('material guide updates its suggestion and does not oversell hot or food-contact uses',async({page})=>{
 await page.goto('/#materials');
 const guide=page.getByRole('group',{name:'My part needs to…'});const answer=guide.locator('.material-answer-name');
 await expect(answer).toHaveText('PLA');
 const knocks=guide.getByRole('button',{name:'Take knocks or flex a little'});
 await knocks.focus();await page.keyboard.press('Enter');
 await expect(answer).toHaveText('PETG');await expect(knocks).toHaveAttribute('aria-pressed','true');
 for(const name of ['Sit somewhere hot','Touch food or keep someone safe']){await guide.getByRole('button',{name}).click();await expect(answer).toHaveText('Ask first');}
});

test('email outline copies locally, and falls back when the clipboard is blocked',async({page})=>{
 const writes:string[]=[];page.on('request',r=>{if(r.method()!=='GET')writes.push(r.url());});
 await page.addInitScript(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async(t:string)=>{(window as unknown as {copied:string}).copied=t;}}});});
 await page.goto('/#quote');const button=page.getByRole('button',{name:'Copy outline'});
 await button.click();await expect(page.getByText('Copied. Paste it into your email.')).toBeVisible();
 expect(await page.evaluate(()=>(window as unknown as {copied:string}).copied)).toContain('Rough size (mm):');
 await page.evaluate(()=>{navigator.clipboard.writeText=async()=>{throw Error('blocked');};});
 await button.click();await expect(page.getByText('Copying is blocked here.',{exact:false})).toBeVisible();
 expect(writes).toEqual([]);
});

test('questions open from navigation and the homepage has no automated accessibility violations',async({page})=>{
 await page.goto('/#questions');
 await page.locator('summary',{hasText:'Are you open for orders?'}).click();
 await expect(page.getByText('Not yet. Our status is: preparing to launch.',{exact:false})).toBeVisible();
 await page.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
 const violations=await page.evaluate(async()=>(await window.axe.run('main',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>`${v.id}: ${v.nodes.map(n=>n.target).join()}`));
 expect(violations).toEqual([]);
});
