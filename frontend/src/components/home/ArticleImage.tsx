"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { DEFAULT_ARTICLE_IMAGE, getCategory } from "@/lib/categories";
import type { Article } from "@/lib/api";

/**
 * Devolve a URL da foto, ou null quando não há foto utilizável.
 *
 * Antes devolvia a foto genérica da editoria, uma por editoria. Isso fazia
 * toda matéria sem imagem receber exatamente a mesma figura e a página
 * parecer automática. Quem devolve null agora é o artefato editorial, que varia
 * por artigo e declara a editoria em vez de fingir ser uma fotografia.
 */
function safeImageUrl(url: string | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) return null;
    const low = parsed.toString().toLowerCase();
    // Descarta resizers proprietários ou com tokens temporários que quebram por CORS/hotlink/CSP
    if (low.includes("estadao.com.br/resizer")) return null;
    // Descarta formatos de streaming/vídeo passados como imagem
    if (/\.(mp4|m3u8|mpd|webm|mov)(\?|$|#)/i.test(low)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function ArticleImage({
  article,
  sizes,
  priority = false,
  className = "aspect-[16/9]",
  showBadge = true,
}: {
  article: Article;
  sizes?: string;
  priority?: boolean;
  className?: string;
  showBadge?: boolean;
  /** Mantido por compatibilidade com os chamadores; a imagem padrão não usa rótulo. */
  denso?: boolean;
}) {
  const initialSrc = safeImageUrl(article.image_url);
  const [src, setSrc] = useState(initialSrc);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setSrc(safeImageUrl(article.image_url));
    setErrored(false);
  }, [article.image_url, article.category]);

  const cat = getCategory(article.category);
  const semFoto = src === null || errored;

  // Sem foto utilizável, usa a imagem padrão do portal na mesma caixa (sem
  // deslocamento de layout). É um arquivo local, nunca de terceiros.
  if (semFoto) {
    return (
      <div className={`relative shrink-0 overflow-hidden bg-black/5 ${className}`}>
        <Image
          src={DEFAULT_ARTICLE_IMAGE}
          alt="Portal Cerrado — informação que conecta o Brasil real"
          fill
          priority={priority}
          sizes={sizes ?? "(max-width: 640px) 100vw, 50vw"}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`relative shrink-0 overflow-hidden bg-black/5 ${className}`}>
      <Image
        src={src}
        alt={article.title}
        fill
        priority={priority}
        sizes={sizes ?? "(max-width: 640px) 100vw, 50vw"}
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        onError={() => setErrored(true)}
        // External editorial images stay in the browser; Next must not proxy arbitrary hosts.
        unoptimized={src.startsWith("http://") || src.startsWith("https://")}
      />
      {showBadge && (
        <span className="absolute left-3 top-3 z-10 rounded bg-accent-soil px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white">
          {cat.label}
        </span>
      )}
    </div>
  );
}
