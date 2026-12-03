"""Run with temporary client/outsider browser states and a temporary matter only.

python3 src/test/portalAccess.e2e.py --client-state /tmp/browser/client.json \
  --outsider-state /tmp/browser/outsider.json --matter-id <temporary-matter-id>
"""
import argparse
import asyncio
from playwright.async_api import async_playwright


async def main(args):
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True)
        client = await browser.new_context(storage_state=args.client_state)
        outsider = await browser.new_context(storage_state=args.outsider_state)
        page = await client.new_page()
        await page.goto("http://localhost:8080/portal")
        result = await page.evaluate("""async (matterId) => {
          const {supabase:s} = await import('/src/integrations/supabase/client.ts');
          const {data:{user}} = await s.auth.getUser();
          if (!user) throw Error('Client must be signed in');
          const own = await s.from('client_matters').select('id').eq('id',matterId);
          const spoof = await s.from('matter_messages').insert({matter_id:matterId,sender_id:'00000000-0000-0000-0000-000000000001',body:'test sender spoof'});
          const event = await s.from('matter_events').insert({matter_id:matterId,title:'test forbidden client event',starts_at:'2026-12-10T06:30:00Z'});
          const otherProfile = await s.from('profiles').select('id').neq('id',user.id);
          const message = await s.from('matter_messages').insert({matter_id:matterId,sender_id:user.id,body:'test protected sender label',sender_is_firm:true}).select('sender_is_firm');
          return {ownCount:own.data?.length,spoofDenied:!!spoof.error,eventDenied:!!event.error,otherProfiles:otherProfile.data?.length,firmImpersonationPrevented:message.data?.[0]?.sender_is_firm===false};
        }""", args.matter_id)
        assert result["ownCount"] == 1, "Clients can read their own matter"
        assert result["spoofDenied"], "Messages must use the signed-in sender"
        assert result["eventDenied"], "Only admins can schedule matter dates"
        assert result["otherProfiles"] == 0, "Contact details must stay private"
        assert result["firmImpersonationPrevented"], "Clients cannot label themselves as advocates"
        page = await outsider.new_page()
        await page.goto("http://localhost:8080/portal")
        result = await page.evaluate("""async (matterId) => {
          const {supabase:s} = await import('/src/integrations/supabase/client.ts');
          const {data:{user}} = await s.auth.getUser();
          if (!user) throw Error('Outsider must be signed in');
          const matter = await s.from('client_matters').select('id').eq('id',matterId);
          const messages = await s.from('matter_messages').select('id').eq('matter_id',matterId);
          const dates = await s.from('matter_events').select('id').eq('matter_id',matterId);
          const send = await s.from('matter_messages').insert({matter_id:matterId,sender_id:user.id,body:'test forbidden outsider message'});
          return {matter: matter.data?.length,messages:messages.data?.length,dates:dates.data?.length,sendDenied:!!send.error};
        }""", args.matter_id)
        assert result["matter"] == 0, "Unrelated clients cannot read another client's matter"
        assert result["messages"] == 0, "Unrelated clients cannot read private messages"
        assert result["dates"] == 0, "Unrelated clients cannot read private dates"
        assert result["sendDenied"], "Unrelated clients cannot send messages to a matter"
        await browser.close()
        print("Portal private-access checks passed.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--client-state", required=True)
    parser.add_argument("--outsider-state", required=True)
    parser.add_argument("--matter-id", required=True)
    asyncio.run(main(parser.parse_args()))