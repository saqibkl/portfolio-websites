import { useState } from 'react';
export default function Signup(){
 const [email,setEmail]=useState(''),[joined,setJoined]=useState(false),[message,setMessage]=useState('Preview signup only. Your email stays in this browser and is not sent.');
 function submit(event){event.preventDefault();let saved=false;try{localStorage.setItem('gildcrow-launch-email',email.trim());saved=true}catch{}setJoined(true);setMessage(saved?"You're on this browser's preview list. Nothing has been sent. Watch this space for the live launch.":'Thanks for joining the flock. This preview cannot save your email in this browser. Nothing has been sent.')}
 return <div id="signup" className="signup"><div><h3>GET THE FIRST CALL.</h3><p>Leave your email for the launch list.</p></div><form onSubmit={submit}><label htmlFor="email">Your email address</label><div className="input-row"><input type="email" id="email" name="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={e=>{setEmail(e.target.value);setJoined(false)}} /><button className="button dark" type="submit"><span>{joined?"You're in \u2713":"Count me in"}</span><span aria-hidden="true">&#8599;</span></button></div><p className="micro" role="status">{message}</p></form></div>
}

