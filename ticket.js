(function(){
var ADMIN_WA='62881025751375',KEY='bap_ticket';   // nomor WA admin (format 62...), ganti bila perlu
function $(i){return document.getElementById(i)}
function rp(n){return 'Rp'+n.toLocaleString('id-ID')}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function wrap(c,t,maxW){var w=String(t).split(' '),L=[],l='';w.forEach(function(s){var n=l?l+' '+s:s;if(c.measureText(n).width>maxW&&l){L.push(l);l=s}else l=n});L.push(l);return L}
function render(tk){
 var cv=$('tkc'),img=document.querySelector('.tk'),W=1100,P=44,ok=img&&img.naturalWidth,bh=ok?Math.round(W*img.naturalHeight/img.naturalWidth):360;
 var m=document.createElement('canvas').getContext('2d');m.font='700 40px system-ui,sans-serif';
 var rows=[['NAMA',tk.name],['JADWAL',tk.jd+' WIB'],['KURSI',tk.seats.join(', ')],['PAKET',tk.pkg+' · '+rp(tk.total)]],
 lay=rows.map(function(r){return [r[0],wrap(m,r[1],W-2*P-80)]}),
 H=bh+160+lay.reduce(function(s,r){return s+54+r[1].length*50},0)+230;
 cv.width=W;cv.height=H;var c=cv.getContext('2d');
 c.fillStyle='#0b0c0f';c.fillRect(0,0,W,H);if(ok)c.drawImage(img,0,0,W,bh);
 var top=bh+10;c.fillStyle='#f4efe3';rr(c,P/2,top,W-P,H-top-P/2,28);c.fill();
 c.textBaseline='alphabetic';c.fillStyle='#6b655b';c.font='700 24px system-ui,sans-serif';c.fillText('TIKET MASUK',P+20,top+64);
 c.textAlign='right';c.fillStyle='#b3121b';c.font='400 48px "Bowlby One",Impact,sans-serif';c.fillText(tk.code,W-P-20,top+68);c.textAlign='left';
 c.strokeStyle='#bfb8a8';c.setLineDash([10,10]);c.lineWidth=3;c.beginPath();c.moveTo(P+20,top+96);c.lineTo(W-P-20,top+96);c.stroke();c.setLineDash([]);
 var y=top+146;
 lay.forEach(function(r){c.fillStyle='#6b655b';c.font='700 22px system-ui,sans-serif';c.fillText(r[0],P+20,y);y+=44;c.fillStyle='#17140f';c.font='700 40px system-ui,sans-serif';r[1].forEach(function(l){c.fillText(l,P+20,y);y+=50});y+=10});
 var x=P+20,bw=W-2*P-40,s=0,i;for(i=0;i<tk.code.length;i++)s=(s*31+tk.code.charCodeAt(i))>>>0;
 c.fillStyle='#17140f';while(x<P+20+bw){s=(s*1103515245+12345)>>>0;var w=2+(s>>>16)%6;if((s>>>8)%4)c.fillRect(x,y+4,w,70);x+=w+2}
 c.fillStyle='#6b655b';c.font='400 21px system-ui,sans-serif';c.textAlign='center';
 c.fillText('Tunjukkan kartu ini ke panitia saat masuk · Atmakala Pictures · @atmakala_pictures',W/2,y+112);
 c.fillText('Bukti bayar sudah dikirim dan akan diverifikasi admin',W/2,y+144);
}
function wa(tk){return 'https://wa.me/'+ADMIN_WA+'?text='+encodeURIComponent('Halo admin Atmakala Pictures, saya '+tk.name+' sudah mengunduh tiket '+tk.code+'. Kursi '+tk.seats.join(', ')+', '+tk.jd+' WIB, Paket '+tk.pkg+'. Gambar tiket saya lampirkan di chat ini.')}
var tkNow=null;
function build(){if($('tkm'))return;var d=document.createElement('div');d.className='modal';d.id='tkm';
d.innerHTML='<div class="box" style="max-width:520px"><h3>Tiketmu sudah jadi</h3><p style="color:var(--mut);font-size:15px;margin:6px 0 12px">Simpan atau tunjukkan kartu ini saat menonton.</p><canvas id="tkc" style="width:100%;height:auto;border-radius:12px"></canvas><p style="color:var(--mut);font-size:14px;margin:12px 0">Tekan tombol di bawah: tiket terunduh dan WhatsApp admin terbuka. <b>Lampirkan gambar tiket</b> yang baru diunduh ke chat. Kalau tidak terunduh (iPhone), tekan lama gambar tiket lalu Simpan.</p><button class="btn" id="tkd" style="width:100%;margin-bottom:8px">Unduh tiket dan kirim ke admin</button><button class="btn ghost" id="tkx" style="width:100%">Tutup</button></div>';
document.body.appendChild(d);
$('tkx').onclick=function(){d.classList.remove('on')};
$('tkd').onclick=function(){var a=document.createElement('a');a.href=$('tkc').toDataURL('image/png');a.download='tiket-'+tkNow.code+'.png';document.body.appendChild(a);a.click();a.remove();window.open(wa(tkNow),'_blank','noopener')}}
function fab(){if($('tkf'))return;var b=document.createElement('button');b.id='tkf';b.className='btn';b.type='button';b.textContent='🎟 Tiketku';
b.style.cssText='position:fixed;top:calc(12px + env(safe-area-inset-top,0px));right:12px;z-index:40;padding:8px 16px;box-shadow:0 4px 14px #000';
b.onclick=function(){window.showTicket(tkNow)};document.body.appendChild(b)}
window.showTicket=function(tk){tkNow=tk;try{localStorage.setItem(KEY,JSON.stringify(tk))}catch(e){}build();fab();
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){render(tk);$('tkm').classList.add('on')})};
document.addEventListener('DOMContentLoaded',function(){try{var t=JSON.parse(localStorage.getItem(KEY)||'null');if(t&&t.seats){tkNow=t;fab()}}catch(e){}});
})();
