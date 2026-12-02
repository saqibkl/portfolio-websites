import { useState } from 'react';
export default function FlipCard({label,children}) {
 const [flipped,setFlipped]=useState(false);
 return <button type="button" className="flip" aria-expanded={flipped} aria-label={flipped?'Turn back to product image':label} onClick={()=>setFlipped(v=>!v)}>{children}</button>;
}

