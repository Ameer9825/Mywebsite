export default function MetricsSection(){
const items=[["4+","Years Experience"],["20+","Projects"],["100%","Data Integrity"],["24/7","Support"]];
return <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-10">{items.map(i=><div key={i[1]} className="text-center p-4 rounded-xl border"><div className="text-3xl font-bold">{i[0]}</div><div>{i[1]}</div></div>)}</div>}
