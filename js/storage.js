const KEY='myNewTabV01';
export async function loadState(fallback){
  if(globalThis.chrome?.storage?.local){const data=await chrome.storage.local.get(KEY);return data[KEY]??fallback;}
  try{return JSON.parse(localStorage.getItem(KEY))??fallback;}catch{return fallback;}
}
export async function saveState(state){
  if(globalThis.chrome?.storage?.local) await chrome.storage.local.set({[KEY]:state});
  else localStorage.setItem(KEY,JSON.stringify(state));
}
