// Keep customer task guidance separate from the developer reference.
// Founder decision (Dec 30, 2026): help/account-settings/developer-api stays in the
// Help Center sidebar as the sanctioned account-access bridge to the developer
// reference; the earlier URL-only rule for that page is superseded.
export function validateHelpBoundaries(config, documents) {
  const errors=[];
  const pages=groups=>(groups || []).flatMap(group=>(group.pages || []).flatMap(page=>typeof page==='string'?[page]:pages([page])));
  const help=config.navigation?.tabs?.find(tab=>tab.tab==='Help Center');
  const developer=config.navigation?.tabs?.find(tab=>tab.tab==='API & Developers');
  for(const page of pages(help?.groups)) {
    if(!page.startsWith('help/'))errors.push('Customer Help navigation cannot contain developer or release pages: '+page);
  }
  for(const page of pages(developer?.groups))if(!page.startsWith('developers/'))errors.push('API & Developers must keep its own reference: '+page);
  for(const [name,source] of documents)if(name.startsWith('help/') && /<(?:ParamField|ResponseField|RequestExample|ResponseExample|CodeGroup)\b/.test(source))errors.push(name+': API reference components belong under developers/.');
  return errors;
}
