export function makeStore(db,bucket){
  const query=(sql,...values)=>db.prepare(sql).bind(bucket,...values);
  const getWithMetadata=async id=>{
    const row=await query('SELECT value,etag FROM records WHERE bucket=? AND id=?',id).first();
    return row ? {data:JSON.parse(row.value),etag:row.etag}:null;
  };
  return {
    getWithMetadata,
    async get(id){return (await getWithMetadata(id))?.data??null},
    async setJSON(id,data,{onlyIfMatch,onlyIfNew}={}){
      const value=JSON.stringify(data),etag=crypto.randomUUID();
      const stmt=onlyIfMatch!=null
        ? query('UPDATE records SET value=?2,etag=?3 WHERE bucket=?1 AND id=?4 AND etag=?5',value,etag,id,onlyIfMatch)
        : query('INSERT INTO records VALUES (?,?,?,?) ON CONFLICT(bucket,id) DO '+(onlyIfNew?'NOTHING':'UPDATE SET value=excluded.value,etag=excluded.etag'),id,value,etag);
      const {meta}=await stmt.run();
      return {modified:meta.changes===1,etag};
    },
    delete(id){return query('DELETE FROM records WHERE bucket=? AND id=?',id).run()},
    async *list(){
      let cursor='';
      for(;;){
        const {results}=await query('SELECT id AS key FROM records WHERE bucket=? AND id>? ORDER BY id LIMIT 500',cursor).all();
        yield {blobs:results};
        if(results.length<500)return;
        cursor=results.at(-1).key;
      }
    }
  };
}
