import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Music2, Users, MessageCircle, Heart, ThumbsDown, Plus, ArrowLeft, ExternalLink, Send, Headphones, Radio, Sparkles, X } from "lucide-react";
import "./style.css";

const adjectives = ["Çılgın", "Sivri", "Uykusuz", "Neşeli", "Gizemli", "Turbo", "Mor", "Gezgin"];
const nouns = ["Domates", "Gaga", "Karpuz", "Martı", "Patates", "Penguen", "Limon", "Kaktüs"];
const makeName = () => `${adjectives[Math.floor(Math.random()*adjectives.length)]} ${nouns[Math.floor(Math.random()*nouns.length)]}`;
const initialRooms = [
  { id: 1, name: "Gece Vardiyası", genre: "Her telden", cap: 10, users: 7, song: "Midnight City", artist: "M83", color: "purple", people: ["Çılgın Domates","Sakin Martı","Turbo Limon","Mor Kaktüs"] },
  { id: 2, name: "Türkçe Alternatif", genre: "Alternatif / Indie", cap: 20, users: 13, song: "Bir Derdim Var", artist: " mor ve ötesi", color: "orange", people: ["Sivri Gaga","Gezgin Patates","Uykusuz Penguen"] },
  { id: 3, name: "Yumuşak Geçiş", genre: "Chill / Lo-fi", cap: 5, users: 3, song: "Sunset Lover", artist: "Petit Biscuit", color: "blue", people: ["Neşeli Karpuz","Mor Martı"] },
  { id: 4, name: "Bass Club", genre: "Elektronik", cap: 10, users: 10, song: "Innerbloom", artist: "RÜFÜS DU SOL", color: "pink", people: ["Turbo Domates","Sivri Limon"] }
];
const seedQueue = [
  { id: 1, title: "Midnight City", artist: "M83", by: "Çılgın Domates", duration: "4:03", likes: 8, dislikes: 1, url: "https://open.spotify.com/search/Midnight%20City%20M83" },
  { id: 2, title: "Instant Crush", artist: "Daft Punk ft. Julian Casablancas", by: "Sakin Martı", duration: "5:37", likes: 5, dislikes: 0, url: "https://open.spotify.com/search/Instant%20Crush" },
  { id: 3, title: "The Less I Know The Better", artist: "Tame Impala", by: "Turbo Limon", duration: "3:36", likes: 3, dislikes: 1, url: "https://open.spotify.com/search/The%20Less%20I%20Know%20The%20Better" }
];

function App() {
  const [nickname, setNickname] = useState(() => localStorage.getItem("ritim-name") || makeName());
  const [rooms, setRooms] = useState(initialRooms);
  const [room, setRoom] = useState(null);
  const [queue, setQueue] = useState(seedQueue);
  const [chat, setChat] = useState([{id:1, user:"Sakin Martı", text:"Bu şarkı odaya çok iyi gitti 🎧"}, {id:2, user:"Turbo Limon", text:"Sıradaki biraz daha hareketli olsun!"}]);
  const [message, setMessage] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [songTitle, setSongTitle] = useState("");
  const [songArtist, setSongArtist] = useState("");
  const [songUrl, setSongUrl] = useState("");
  const [votes, setVotes] = useState({});
  const [likedPeople, setLikedPeople] = useState([]);
  const [remaining, setRemaining] = useState(243);
  const [toast, setToast] = useState("");

  useEffect(() => { localStorage.setItem("ritim-name", nickname); }, [nickname]);
  useEffect(() => {
    if (!room || room.users === 0) return;
    const t = setInterval(() => setRemaining(v => v > 0 ? v - 1 : 243), 1000);
    return () => clearInterval(t);
  }, [room]);
  const current = queue[0];
  const clock = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
  const notify = (s) => { setToast(s); setTimeout(() => setToast(""), 2600); };

  function enterRoom(r) {
    if (r.users >= r.cap) { notify("Bu oda şu an dolu."); return; }
    setRoom(r);
    setRooms(prev => prev.map(x => x.id === r.id ? {...x, users: x.users + 1, people: [...x.people, nickname]} : x));
    setRemaining(243);
  }
  function leaveRoom() {
    if (room) setRooms(prev => prev.map(x => x.id === room.id ? {...x, users: Math.max(0,x.users-1), people: x.people.filter(p => p !== nickname)} : x));
    setRoom(null);
  }
  function vote(kind) {
    if (!current) return;
    if (votes[current.id]) { notify("Bu şarkıya zaten oy verdin."); return; }
    setVotes(v => ({...v, [current.id]: kind}));
    setQueue(q => q.map((s,i) => i === 0 ? {...s, [kind === "like" ? "likes" : "dislikes"]: s[kind === "like" ? "likes" : "dislikes"] + 1} : s));
    if (kind === "like" && current.by !== nickname) setLikedPeople(p => [...new Set([...p, current.by])]);
    notify(kind === "like" ? "Beğenin kaydedildi." : "Beğenmeme kaydedildi.");
  }
  function addSong(e) {
    e.preventDefault();
    if (!songTitle.trim() || !songArtist.trim()) return;
    const newSong = {id: Date.now(), title:songTitle.trim(), artist:songArtist.trim(), by:nickname, duration:"—", likes:0, dislikes:0, url:songUrl.trim() || `https://open.spotify.com/search/${encodeURIComponent(songTitle+" "+songArtist)}`};
    setQueue(q => [...q, newSong]);
    setSongTitle(""); setSongArtist(""); setSongUrl(""); setShowAdd(false);
    notify("Şarkı sıraya eklendi.");
  }
  function sendMessage(e) {
    e.preventDefault();
    if (!message.trim()) return;
    setChat(c => [...c, {id:Date.now(), user:nickname, text:message.trim()}]);
    setMessage("");
  }

  return <div className="app-shell">
    <header className="topbar">
      <div className="brand" onClick={() => room && leaveRoom()}><div className="brand-icon"><Radio size={20}/></div><span>ritim<span className="dot">.</span></span></div>
      <div className="top-right"><span className="anon"><span className="online-dot"/>{nickname}</span><button className="icon-btn" title="Yeni anonim isim" onClick={() => {const n=makeName();setNickname(n);notify("Yeni adın: "+n)}}><Sparkles size={17}/></button></div>
    </header>

    {!room ? <main className="main">
      <section className="hero">
        <div className="eyebrow"><span className="pulse"/> CANLI MÜZİK ODALARI</div>
        <h1>Müziği aç.<br/><span>İnsanları keşfet.</span></h1>
        <p>Aynı odada buluş, sıraya şarkı ekle ve müzik zevki sana benzeyen insanlarla tanış.</p>
        <div className="hero-stats"><div><strong>{rooms.reduce((a,r)=>a+r.users,0)}</strong><small>odada dinleyen</small></div><i/><div><strong>{rooms.length}</strong><small>aktif oda</small></div><i/><div><strong>∞</strong><small>keşfedilecek müzik</small></div></div>
      </section>
      <div className="section-heading"><div><div className="eyebrow muted">KEŞFET</div><h2>Müzik odaları</h2></div><span className="live-label"><span className="online-dot"/> ŞU AN CANLI</span></div>
      <div className="room-grid">
        {rooms.map(r => <button key={r.id} className="room-card" onClick={() => enterRoom(r)}>
          <div className={`room-art ${r.color}`}><Music2 size={27}/><span className="room-genre">{r.genre}</span><span className="art-equalizer"><i/><i/><i/><i/><i/></span></div>
          <div className="room-info"><div className="room-title-row"><h3>{r.name}</h3><span className="capacity">{r.users}/{r.cap}</span></div><div className="now-playing"><span className="mini-wave">♫</span><span>{r.song} <em>— {r.artist}</em></span></div><div className="room-bottom"><div className="avatar-stack">{r.people.slice(0,3).map((p,i)=><span key={i} className={`avatar a${i}`}>{p[0]}</span>)}</div><span className={r.users>=r.cap?"full":"join"}>{r.users>=r.cap?"DOLU":"Odaya katıl"} {! (r.users>=r.cap) && "↗"}</span></div></div>
        </button>)}
      </div>
      <div className="footnote"><Headphones size={15}/> Dinleme Spotify üzerinden, kendi hesabında gerçekleşir.</div>
    </main> : <main className="main room-view">
      <button className="back-link" onClick={leaveRoom}><ArrowLeft size={16}/> Odalara dön</button>
      <div className="room-header"><div><div className="eyebrow muted">CANLI ODA</div><h1>{room.name}</h1><p>{room.genre} · <Users size={14}/> {room.users}/{room.cap} kişi</p></div><span className="live-label"><span className="online-dot"/> CANLI</span></div>
      <div className="room-layout">
        <section className="left-column">
          <div className="now-card">
            <div className="now-top"><span className="eyebrow muted">ŞİMDİ ÇALIYOR</span><span className="playing"><span className="equalizer"><i/><i/><i/></span> ODA AKIŞI</span></div>
            <div className="track-main"><div className="cover"><Music2 size={42}/></div><div className="track-text"><h2>{current?.title || "Henüz şarkı yok"}</h2><p>{current?.artist || "İlk şarkıyı sen ekle"}</p><small>Ekleyen: {current?.by || "—"}</small></div></div>
            <div className="progress"><div style={{width:`${Math.max(0,Math.min(100,(243-remaining)/243*100))}%`}}/></div><div className="time-row"><span>{clock(243-remaining)}</span><span>{current?.duration || "—"}</span></div>
            <div className="track-actions"><a className="spotify-btn" href={current?.url || "https://open.spotify.com"} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Spotify'da aç</a><div className="vote-actions"><button className={votes[current?.id]==="like"?"voted":""} onClick={()=>vote("like")}><Heart size={17}/>{current?.likes ?? 0}</button><button className={votes[current?.id]==="dislike"?"voted":""} onClick={()=>vote("dislike")}><ThumbsDown size={17}/>{current?.dislikes ?? 0}</button></div></div>
            <p className="local-note">Şarkı Spotify uygulamanda açılır. Oda süresi ortak gösterim içindir; ses eşzamanlı aktarılmaz.</p>
          </div>
          <div className="queue-card"><div className="card-heading"><div><span className="eyebrow muted">SIRADAKİLER</span><h3>Şarkı kuyruğu <span>{Math.max(0,queue.length-1)}</span></h3></div><button className="add-btn" onClick={()=>setShowAdd(true)}><Plus size={16}/> Şarkı ekle</button></div>
            <div className="queue-list">{queue.slice(1).map((s,i)=><div className="queue-item" key={s.id}><span className="queue-num">{String(i+1).padStart(2,"0")}</span><div className="queue-cover"><Music2 size={18}/></div><div className="queue-meta"><strong>{s.title}</strong><small>{s.artist} · {s.by} ekledi</small></div><a href={s.url} target="_blank" rel="noreferrer" className="open-track"><ExternalLink size={15}/></a></div>)}{queue.length<=1&&<div className="empty-queue">Sırada henüz şarkı yok. İlk şarkıyı sen ekle.</div>}</div>
          </div>
          {likedPeople.length>0&&<div className="match-note"><Heart size={16}/> Beğendiğin şarkıları ekleyenler: {likedPeople.join(", ")}. Karşılıklı beğeni eşleşmesi sunucu bağlantısı eklendiğinde aktif olacak.</div>}
        </section>
        <aside className="right-column">
          <div className="chat-card"><div className="card-heading"><div><span className="eyebrow muted">SOHBET</span><h3>Oda muhabbeti</h3></div><MessageCircle size={18} className="subtle-icon"/></div><div className="chat-messages">{chat.map(m=><div className={`chat-line ${m.user===nickname?"mine":""}`} key={m.id}><div className="chat-avatar">{m.user[0]}</div><div><strong>{m.user}</strong><p>{m.text}</p></div></div>)}</div><form className="chat-form" onSubmit={sendMessage}><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Bir şeyler yaz..." maxLength={240}/><button aria-label="Gönder"><Send size={16}/></button></form></div>
          <div className="people-card"><div className="card-heading"><div><span className="eyebrow muted">ODADAKİLER</span><h3>Dinleyenler <span>{room.users}</span></h3></div><Users size={18} className="subtle-icon"/></div>{[nickname,...room.people.filter(p=>p!==nickname)].slice(0,room.cap).map((p,i)=><div className="person" key={i}><span className={`avatar a${i%3}`}>{p[0]}</span><span>{p}</span>{p===nickname&&<em>sen</em>}</div>)}</div>
        </aside>
      </div>
    </main>}

    {showAdd&&<div className="modal-backdrop" onClick={()=>setShowAdd(false)}><form className="modal" onClick={e=>e.stopPropagation()} onSubmit={addSong}><div className="modal-head"><div><span className="eyebrow muted">SIRAYA EKLE</span><h2>Bir şarkı paylaş</h2></div><button type="button" className="icon-btn" onClick={()=>setShowAdd(false)}><X size={18}/></button></div><label>Şarkı adı<input required value={songTitle} onChange={e=>setSongTitle(e.target.value)} placeholder="Örn. Midnight City"/></label><label>Sanatçı<input required value={songArtist} onChange={e=>setSongArtist(e.target.value)} placeholder="Örn. M83"/></label><label>Spotify bağlantısı <span>(isteğe bağlı)</span><input value={songUrl} onChange={e=>setSongUrl(e.target.value)} placeholder="https://open.spotify.com/..."/></label><button className="primary-btn" type="submit"><Plus size={17}/> Kuyruğa ekle</button><p className="modal-hint">Bu demo sürümünde şarkı bilgisi sıraya eklenir; ses Spotify üzerinden açılır.</p></form></div>}
    {toast&&<div className="toast">{toast}</div>}
    <footer className="footer">ritim. <span>·</span> Müziğin buluşturduğu yer.</footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App />);
