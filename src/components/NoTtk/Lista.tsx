"use client";
import { useState } from "react";
import { LISTA } from "@/data/no-ttk";
import s from "./NoTtk.module.css";

/** e-mail de quem quer ser avisado. e-mail repetido responde igual, sem dizer que já estava */
export function Lista({ origem }: { origem: string }) {
  const [estado, setEstado] = useState<"" | "indo" | "ok" | "erro">("");

  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("site")) { setEstado("ok"); return; } // campo-isca: só robô preenche
    setEstado("indo");
    try {
      const r = await fetch(LISTA.url, {
        method: "POST",
        headers: { apikey: LISTA.chave, "Content-Type": "application/json" },
        body: JSON.stringify({ p_email: f.get("email"), p_origem: origem }),
      });
      setEstado(r.ok ? "ok" : "erro");
    } catch { setEstado("erro"); }
  };

  if (estado === "ok") return <p className={s.recado} role="status">anotado. até lá.</p>;
  return (
    <form className={s.form} onSubmit={enviar}>
      <label htmlFor="nottk-email">ou deixa o e-mail, que a gente avisa das próximas também.</label>
      <div className={s.linha}>
        <input id="nottk-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="voce@email.com" />
        <button type="submit" disabled={estado === "indo"}>{estado === "indo" ? "indo..." : "avisar"}</button>
      </div>
      <input className="sr" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className={s.miudo} role="status">
        {estado === "erro" ? "não foi. tenta de novo daqui a pouco." : <>só quando sair música. <a href="/privacy/#email">privacidade</a></>}
      </p>
    </form>
  );
}
