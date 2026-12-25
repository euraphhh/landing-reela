"use client";
import { useEffect, useRef, useState } from "react";
import { Simbolo } from "@/components/marca/Simbolo";
import { NO_TTK } from "@/data/no-ttk";
import { Lista } from "./Lista";
import s from "./NoTtk.module.css";

const SAI = Date.parse(NO_TTK.sai);
const LINKS = NO_TTK.links.filter((l) => l.href);
const AGENDA = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=NO%20TTK%20saiu&dates=20270110T030000Z/20270110T033000Z&details=sozik%2C%20vviana%20e%20raphh.%20https%3A%2F%2Freelamusic.com%2F%23no-ttk";

function falta(ms: number) {
  const h = Math.floor(ms / 36e5), d = Math.floor(h / 24), m = Math.max(1, Math.ceil(ms / 6e4));
  if (d > 1) return `faltam ${d} dias`;
  if (h > 1) return `faltam ${h} horas`;
  return m > 1 ? `faltam ${m} minutos` : "falta 1 minuto";
}

/** NO TTK: a cama, o celular aceso e as notificações chegando. sempre no escuro, nos dois temas */
export function NoTtk() {
  const sec = useRef<HTMLElement>(null);
  const [agora, setAgora] = useState<number | null>(null); // null no servidor: o site é estático
  const [chegou, setChegou] = useState(false);
  const [apple, setApple] = useState(false);

  useEffect(() => {
    const t = () => setAgora(Date.now());
    t();
    setApple(/iPhone|iPad|Macintosh/.test(navigator.userAgent));
    const id = setInterval(t, 15000);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setChegou(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(sec.current!);
    return () => { clearInterval(id); io.disconnect(); };
  }, []);

  const saiu = agora !== null && agora >= SAI;
  const aviso = agora === null ? "sai dia 10.01" : saiu ? "NO TTK saiu. aperta o play" : falta(SAI - agora);

  return (
    <section ref={sec} className={s.sec} id="no-ttk" aria-labelledby="nottk-h" data-chegou={chegou || undefined}>
      <picture className={s.cama} aria-hidden="true">
        <source media="(min-width: 861px)" srcSet="/no-ttk/cama-h.jpg" />
        <img src="/no-ttk/cama-v.jpg" alt="" loading="lazy" />
      </picture>
      <div className={s.txt}>
        <h2 id="nottk-h" className={s.tit}>NO TTK</h2>
        <p className={s.quem}>sozik, vviana, raphh</p>

        <ul className={s.avisos}>
          <li><span className={s.foto} aria-hidden="true">b</span><span>b</span><time>23:47</time><strong>curtiu seu post</strong></li>
          <li><span className={s.foto}><Simbolo variante="small" /></span><span>reela</span><span>agora</span><strong>{aviso}</strong></li>
        </ul>

        {saiu ? (
          <div className={s.acao}>
            <p>ouve de madrugada. salva pra voltar.</p>
            {LINKS.length === 0 && <a className={s.bt} href={NO_TTK.link} target="_blank" rel="noopener noreferrer">ouvir agora <span aria-hidden="true">↗</span></a>}
            {LINKS.map((l, i) => (
              <a key={l.nome} className={i ? s.bt2 : s.bt} href={l.href} target="_blank" rel="noopener noreferrer">ouvir no {l.nome} <span aria-hidden="true">↗</span></a>
            ))}
          </div>
        ) : (
          <div className={s.acao}>
            <p>ela curtiu de novo. e não mandou nada.</p>
            <a className={s.bt} href={NO_TTK.link} target="_blank" rel="noopener noreferrer">salvar antes <span aria-hidden="true">↗</span></a>
            <a className={s.bt2} href={apple ? "/no-ttk/lembrete.ics" : AGENDA} {...(apple ? {} : { target: "_blank", rel: "noopener noreferrer" })}>me lembra quando sair <span aria-hidden="true">→</span></a>
            <Lista origem="no-ttk" />
          </div>
        )}
      </div>
    </section>
  );
}
