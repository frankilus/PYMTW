if(/^#[a-f0-9]{64}$/.test(location.hash)){
 try{sessionStorage.setItem('pilot-invite',location.hash.slice(1))}catch{}
}
location.replace('/')
