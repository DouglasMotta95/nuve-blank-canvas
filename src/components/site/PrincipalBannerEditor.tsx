import { useEffect, useRef, useState } from "react";
import { Upload, Save, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import fallback from "@/assets/nuve-abertura-nova.jpg.asset.json";

type Props = {
  banner: { id: string; image_desktop: string } | undefined;
  loading: boolean;
  uploadFile: (file: File) => Promise<{ url: string }>;
  onChanged: () => void;
};

export function PrincipalBannerEditor({ banner, loading, uploadFile, onChanged }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!file) { setPreview(null); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function choose(next: File | undefined) {
    if (!next) return;
    if (!/^image\/(jpeg|png|webp|avif)$/.test(next.type) || next.size > 10 * 1024 * 1024) {
      toast.error("Escolha uma imagem JPG, PNG, WebP ou AVIF de até 10MB.");
      if (input.current) input.current.value = "";
      return;
    }
    setFile(next);
  }

  function cancel() {
    setFile(null);
    if (input.current) input.current.value = "";
  }

  async function save() {
    if (!file || busy) return;
    setBusy(true);
    try {
      const uploaded = await uploadFile(file);
      const payload = { image_desktop: uploaded.url, image_mobile: null, image_fit: "contain", active: true };
      const result = banner
        ? await supabase.from("banners").update(payload).eq("id", banner.id).select("id").single()
        : await supabase.from("banners").insert({ ...payload, placement: "hero", alt_text: "NUVE Advanced Skincare" }).select("id").single();
      if (result.error) throw result.error;
      onChanged();
      cancel();
      toast.success("Banner principal atualizado no site.");
    } catch {
      toast.error("Não foi possível salvar o banner. Sua imagem atual foi mantida.");
    } finally { setBusy(false); }
  }

  return (
    <section aria-labelledby="principal-title" className="border-b border-border pb-8">
      <h2 id="principal-title" className="font-display text-2xl text-ink">Banner Principal da Página Inicial</h2>
      {loading ? <div className="mt-4 h-40 animate-pulse bg-cream" /> : (
        <figure className="mt-4">
          <figcaption className="mb-2 text-sm text-ash">Imagem atual</figcaption>
          <img src={banner?.image_desktop ?? fallback.url} alt="Banner principal atual" className="block h-auto w-full" />
        </figure>
      )}
      {preview && <figure className="mt-5"><figcaption className="mb-2 text-sm text-clay">Prévia — ainda não salva</figcaption><img src={preview} alt="Prévia do novo banner principal" className="block h-auto w-full" /></figure>}
      <input ref={input} type="file" aria-label="Nova imagem do banner principal" accept="image/jpeg,image/png,image/webp,image/avif" className="hidden" disabled={busy} onChange={(e) => choose(e.target.files?.[0])} />
      <div className="mt-4 flex flex-wrap gap-3">
        <Button variant="outline" disabled={busy || loading} onClick={() => input.current?.click()}><Upload /> Escolher nova imagem</Button>
        <Button disabled={!file || busy || loading} onClick={save}><Save />{busy ? "Salvando…" : "Salvar alterações"}</Button>
        {file && <Button variant="ghost" disabled={busy} onClick={cancel}><X /> Cancelar</Button>}
      </div>
    </section>
  );
}