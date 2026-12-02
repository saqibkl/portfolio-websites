import React from 'react';
export const A='/assets/';
export function Button({children,onClick,href,className=''}){const props={className:`button ${className}`,onClick};return href?<a {...props} href={href}>{children}<span>↗</span></a>:<button {...props}>{children}<span>↗</span></button>}
export function Count({to,suffix=''}){return <span><span data-count={to} aria-hidden="true">{to}</span><span className="sr-only">{to}</span>{suffix}</span>}
export function Sun({className=''}){return <span aria-hidden="true" className={`sun ${className}`}>☼</span>}
