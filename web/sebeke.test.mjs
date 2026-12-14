import {test} from "node:test";
import assert from "node:assert/strict";
import {hesapla} from "./src/sebeke.ts";

function yakin(a,b) {
  assert.ok(Math.abs(a-b)<1e-7, `${a} ≠ ${b}`);
}

test("288 senaryoda enerji dengesi ve kaydırma sınırları",()=>{
  for(const ev of [1000,10000]) for(const katilim of [0,5,60,100])
  for(const esnek of [0,30,100]) for(const panel of [0,.1,.45,1]) for(const turbin of [0,.2,1]) {
    const {gun,kayan,once,sonra}=hesapla(ev,katilim,esnek,panel,turbin);
    for(const x of [once,sonra]){
      yakin(x.gunes+x.ruzgar+x.termik,gun);
      assert.equal(x.saatler.length,24);
      for(const h of x.saatler){
        yakin(h.ihtiyac,h.gunes+h.ruzgar+h.termik);
        assert.ok(Object.values(h).every(y=>y>=-1e-9));
      }
    }
    yakin(once.termik-sonra.termik,kayan);
    yakin(once.kalan-sonra.kalan,kayan);
    if(!katilim||!esnek||(!panel&&!turbin)) yakin(kayan,0);
  }
});

test("varsayılan örnekte ölçek büyüyünce yüzdeler korunur",()=>{
  const a=hesapla(1000,60,30,.45,.2), b=hesapla(10000,60,30,.45,.2);
  assert.ok(a.kayan>0);
  yakin(a.kayan*10,b.kayan);
  yakin(a.sonra.pay,b.sonra.pay);
});
