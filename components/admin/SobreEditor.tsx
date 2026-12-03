import React, { useState } from 'react';

interface SobreData {
  hero?: {
    title?: string;
    desc?: string;
    image?: string;
  };
  content?: {
    missionTitle?: string;
    missionText?: string;
    teamTitle?: string;
    teamText?: string;
  };
  seo?: {
    title?: string;
    description?: string;
  };
}

interface SobreEditorProps {
  initialData?: SobreData;
}

export default function SobreEditor({ initialData }: SobreEditorProps) {
  const [heroTitle, setHeroTitle] = useState(
    initialData?.hero?.title ?? 'Segurança discreta e durável para sua piscina'
  );
  const [heroDesc, setHeroDesc] = useState(
    initialData?.hero?.desc ??
      'Atuamos em São Paulo com projetos sob medida, foco em proteção para crianças e pets, encaixe firme no piso e acabamento que respeita a arquitetura da área de lazer.'
  );
  const [heroImage, setHeroImage] = useState(
    initialData?.hero?.image ?? '/images/cerca-para-piscina-sp.jpeg'
  );
  const [missionTitle, setMissionTitle] = useState(
    initialData?.content?.missionTitle ?? 'Compromisso com acabamento e resistência'
  );
  const [missionText, setMissionText] = useState(
    initialData?.content?.missionText ??
      'Cada projeto considera o tipo de piso, o formato da piscina e o uso diário da família, garantindo estabilidade e manutenção simples.'
  );
  const [teamTitle, setTeamTitle] = useState(
    initialData?.content?.teamTitle ?? 'Equipe própria em São Paulo'
  );
  const [teamText, setTeamText] = useState(
    initialData?.content?.teamText ??
      'Instaladores experientes que cuidam da medição, fixação e limpeza da área de lazer do início ao fim.'
  );
  const [seoTitle, setSeoTitle] = useState(
    initialData?.seo?.title ?? 'Sobre — Cerca Segura'
  );
  const [seoDescription, setSeoDescription] = useState(
    initialData?.seo?.description ??
      'Conheça a experiência da Cerca Segura na instalação de cercas para piscina em São Paulo.'
  );
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [saving, setSaving] = useState<boolean>(false);

  const payload: SobreData = {
    seo: {
      title: seoTitle,
      description: seoDescription,
    },
    hero: {
      title: heroTitle,
      desc: heroDesc,
      image: heroImage,
    },
    content: {
      missionTitle,
      missionText,
      teamTitle,
      teamText,
    },
  };

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatusMsg('');

    try {
      const endpoints = ['/api/admin/sobre', '/api/sobre'];
      let saved = false;

      for (const url of endpoints) {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ path: 'src/data/sobre.json', data: payload }),
        });
        if (res.ok) {
          saved = true;
          break;
        }
      }

      if (saved) {
        setStatusMsg('Dados salvos com sucesso.');
      } else {
        setStatusMsg(
          'Nenhuma rota de API respondeu. Use o JSON gerado abaixo ou edite src/data/sobre.json.'
        );
      }
    } catch {
      setStatusMsg(
        'Não foi possível salvar via API neste ambiente. Copie o JSON abaixo para src/data/sobre.json.'
      );
    } finally {
      setSaving(false);
    }
  }

  function handleCopyJson() {
    navigator.clipboard?.writeText(JSON.stringify(payload, null, 2));
    setStatusMsg('JSON copiado para a área de transferência.');
  }

  return (
    <form
      onSubmit={handleSave}
      className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 text-slate-800 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Editor da página Sobre</h2>
          <p className="text-sm text-slate-500">
            Altere os textos da página <strong>/sobre</strong> e exporte ou salve o JSON.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyJson}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Copiar JSON
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
          >
            {saving ? 'Salvando...' : 'Salvar alterações'}
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="rounded-lg border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm text-sky-900">
          {statusMsg}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Título SEO
          </label>
          <input
            type="text"
            value={seoTitle}
            onChange={(e) => setSeoTitle(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Imagem principal (URL)
          </label>
          <input
            type="text"
            value={heroImage}
            onChange={(e) => setHeroImage(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500">
          Descrição SEO
        </label>
        <textarea
          rows={2}
          value={seoDescription}
          onChange={(e) => setSeoDescription(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
        />
      </div>

      <div className="border-t border-slate-100 pt-4">
        <h3 className="mb-3 text-sm font-semibold text-slate-900">Seção principal (Hero)</h3>
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500">
              Título principal (H1)
            </label>
            <input
              type="text"
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500">
              Texto introdutório
            </label>
            <textarea
              rows={3}
              value={heroDesc}
              onChange={(e) => setHeroDesc(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 pt-4">
        <h3 className="mb-3 text-sm font-semibold text-slate-900">Missão e Equipe</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Título — Missão
              </label>
              <input
                type="text"
                value={missionTitle}
                onChange={(e) => setMissionTitle(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Texto — Missão
              </label>
              <textarea
                rows={4}
                value={missionText}
                onChange={(e) => setMissionText(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Título — Equipe
              </label>
              <input
                type="text"
                value={teamTitle}
                onChange={(e) => setTeamTitle(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Texto — Equipe
              </label>
              <textarea
                rows={4}
                value={teamText}
                onChange={(e) => setTeamText(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 pt-4">
        <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500">
          Prévia do JSON
        </label>
        <pre className="max-h-60 overflow-auto rounded-lg bg-slate-900 p-3 text-xs text-slate-100">
          {JSON.stringify(payload, null, 2)}
        </pre>
      </div>
    </form>
  );
}