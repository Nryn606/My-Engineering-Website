/* Transverse Mercator, same formulas as the Excel workbook */
const EV=[6377276.345,6356075.41314],WG=[6378137,6378137*(1-1/298.257223563)];
const SYS={'MUTM-81CM':[EV,81,.9999],'MUTM-84CM':[EV,84,.9999],'MUTM-87CM':[EV,87,.9999],'WGS84 Geographic':null,'UTM Zone 44N':[WG,81,.9996],'UTM Zone 45N':[WG,87,.9996]};
const RAD=Math.PI/180;
function inverse(N,E,[[a,b],cm,k]){
  const e=(a*a-b*b)/(a*a),ep=e/(1-e),mu=N/k/a/(1-e/4-3*e**2/64-5*e**3/256),n=(1-Math.sqrt(1-e))/(1+Math.sqrt(1-e));
  const p=mu+(1.5*n-27*n**3/32)*Math.sin(2*mu)+(21*n**2/16-55*n**4/32)*Math.sin(4*mu)+151*n**3/96*Math.sin(6*mu)+1097*n**4/512*Math.sin(8*mu);
  const s=1-e*Math.sin(p)**2,V=a/Math.sqrt(s),R=a*(1-e)/s**1.5,T=Math.tan(p)**2,C=ep*Math.cos(p)**2,D=(E-500000)/(V*k);
  const lat=p-V*Math.tan(p)/R*(D*D/2-(5+3*T+10*C-4*C*C-9*ep)*D**4/24+(61+90*T+298*C+45*T*T-252*ep-3*C*C)*D**6/720);
  const lon=cm*RAD+(D-(1+2*T+C)*D**3/6+(5-2*C+28*T-3*C*C+8*ep+24*T*T)*D**5/120)/Math.cos(p);
  return [lat/RAD,lon/RAD];
}
function forward(lat,lon,[[a,b],cm,k]){
  const p=lat*RAD,e=(a*a-b*b)/(a*a),ep=e/(1-e),V=a/Math.sqrt(1-e*Math.sin(p)**2),T=Math.tan(p)**2,C=ep*Math.cos(p)**2,A=Math.cos(p)*(lon-cm)*RAD;
  const M=a*((1-e/4-3*e**2/64-5*e**3/256)*p-(3*e/8+3*e**2/32+45*e**3/1024)*Math.sin(2*p)+(15*e**2/256+45*e**3/1024)*Math.sin(4*p)-35*e**3/3072*Math.sin(6*p));
  const E=k*V*(A+(1-T+C)*A**3/6+(5-18*T+T*T+72*C-58*ep)*A**5/120)+500000;
  const N=k*(M+V*Math.tan(p)*(A*A/2+(5-T+9*C+4*C*C)*A**4/24+(61-58*T+T*T+600*C-330*ep)*A**6/720));
  return [N,E];
}
function convert(x,y,from,to){
  const [lat,lon]=SYS[from]?inverse(x,y,SYS[from]):[x,y];
  return SYS[to]?forward(lat,lon,SYS[to]):[lat,lon];
}
if(typeof module!=='undefined')module.exports={convert};
