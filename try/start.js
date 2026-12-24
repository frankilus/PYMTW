// Older invitations may still open /try/. Pass their fragment directly
// to the invitation page, never to ordinary page links or storage.
const key=location.hash
try{sessionStorage.removeItem('pilot-invite')}catch{}
location.replace(/^#[a-f0-9]{64}$/.test(key)?'https://app.pymtw.com/feedback/'+key:'/')
