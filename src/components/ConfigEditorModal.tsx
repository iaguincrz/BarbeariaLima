import { useEffect, useState } from 'react';
import { Plus, RotateCcw, Trash2, X } from 'lucide-react';
import type { LocationInfo, ServiceItem } from '../data/siteConfig';

export type EditorTab = 'services' | 'location';

interface ConfigEditorModalProps {
  isOpen: boolean;
  initialTab: EditorTab;
  services: ServiceItem[];
  location: LocationInfo;
  onSaveServices: (services: ServiceItem[]) => void;
  onSaveLocation: (location: LocationInfo) => void;
  onResetAll: () => void;
  onClose: () => void;
}

export function ConfigEditorModal({
  isOpen,
  initialTab,
  services,
  location,
  onSaveServices,
  onSaveLocation,
  onResetAll,
  onClose,
}: ConfigEditorModalProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>(initialTab);
  const [draftServices, setDraftServices] = useState<ServiceItem[]>(services);
  const [draftLocation, setDraftLocation] = useState<LocationInfo>(location);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setDraftServices(services);
      setDraftLocation(location);
    }
  }, [isOpen, initialTab, services, location]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleServiceChange = (
    id: string,
    field: keyof ServiceItem,
    value: string,
  ) => {
    setDraftServices((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const handleAddService = () => {
    setDraftServices((prev) => [
      ...prev,
      {
        id: `srv-${Date.now()}`,
        name: 'Novo serviço',
        price: 'Sob consulta',
        description: '',
      },
    ]);
  };

  const handleRemoveService = (id: string) => {
    setDraftServices((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSave = () => {
    const cleanedServices = draftServices
      .filter((item) => item.name.trim().length > 0)
      .map((item) => ({
        ...item,
        name: item.name.trim(),
        price: item.price.trim() || 'Sob consulta',
        description: item.description?.trim() ?? '',
      }));

    onSaveServices(cleanedServices);
    onSaveLocation(draftLocation);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Personalizar informações da página"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col border border-white/15 bg-[#0c0c0c] text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h3 className="font-display text-lg font-semibold tracking-wider uppercase">
            Personalizar informações
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar editor"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center text-neutral-400 transition-colors hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10 px-6">
          <button
            type="button"
            onClick={() => setActiveTab('services')}
            className={`min-h-[44px] border-b-2 px-4 text-xs font-semibold tracking-wider uppercase transition-colors ${
              activeTab === 'services'
                ? 'border-white text-white'
                : 'border-transparent text-neutral-500 hover:text-neutral-300'
            }`}
          >
            Serviços e Preços
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('location')}
            className={`min-h-[44px] border-b-2 px-4 text-xs font-semibold tracking-wider uppercase transition-colors ${
              activeTab === 'location'
                ? 'border-white text-white'
                : 'border-transparent text-neutral-500 hover:text-neutral-300'
            }`}
          >
            Endereço e Mapa
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'services' ? (
            <div className="space-y-5">
              <p className="text-xs leading-relaxed text-neutral-400">
                Edite os nomes e valores dos serviços abaixo. As alterações são salvas neste navegador e também podem ser definidas permanentemente em <code className="text-neutral-200">src/data/siteConfig.ts</code>.
              </p>

              <div className="space-y-4">
                {draftServices.map((service, index) => (
                  <div
                    key={service.id}
                    className="space-y-3 border border-white/10 bg-[#121212] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-neutral-500 tabular-nums">
                        Serviço {String(index + 1).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveService(service.id)}
                        aria-label={`Remover ${service.name}`}
                        className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center text-neutral-500 hover:text-white"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs text-neutral-400">
                          Nome do serviço
                        </label>
                        <input
                          type="text"
                          value={service.name}
                          onChange={(e) =>
                            handleServiceChange(service.id, 'name', e.target.value)
                          }
                          placeholder="Ex: Corte"
                          className="w-full border border-white/15 bg-[#080808] px-3 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs text-neutral-400">
                          Preço
                        </label>
                        <input
                          type="text"
                          value={service.price}
                          onChange={(e) =>
                            handleServiceChange(service.id, 'price', e.target.value)
                          }
                          placeholder="Sob consulta ou R$ 00,00"
                          className="w-full border border-white/15 bg-[#080808] px-3 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs text-neutral-400">
                        Descrição breve (opcional)
                      </label>
                      <input
                        type="text"
                        value={service.description ?? ''}
                        onChange={(e) =>
                          handleServiceChange(
                            service.id,
                            'description',
                            e.target.value,
                          )
                        }
                        placeholder="Detalhes do atendimento"
                        className="w-full border border-white/15 bg-[#080808] px-3 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleAddService}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-dashed border-white/25 py-3 text-xs font-semibold tracking-wider text-neutral-300 uppercase transition-colors hover:border-white hover:text-white"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Adicionar serviço</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-neutral-400">
                Preencha o endereço oficial da Barbearia Lima para exibir o endereço, ativar o mapa incorporado e direcionar o botão &ldquo;COMO CHEGAR&rdquo;.
              </p>

              <div>
                <label className="mb-1 block text-xs text-neutral-400">
                  Rua e número
                </label>
                <input
                  type="text"
                  value={draftLocation.streetAddress}
                  onChange={(e) =>
                    setDraftLocation({
                      ...draftLocation,
                      streetAddress: e.target.value,
                    })
                  }
                  placeholder="Ex: Rua Exemplo, 123"
                  className="w-full border border-white/15 bg-[#080808] px-3 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-neutral-400">
                    Bairro
                  </label>
                  <input
                    type="text"
                    value={draftLocation.neighborhood}
                    onChange={(e) =>
                      setDraftLocation({
                        ...draftLocation,
                        neighborhood: e.target.value,
                      })
                    }
                    placeholder="Ex: Setor Central"
                    className="w-full border border-white/15 bg-[#080808] px-3 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-neutral-400">
                    Cidade e Estado
                  </label>
                  <input
                    type="text"
                    value={draftLocation.cityState}
                    onChange={(e) =>
                      setDraftLocation({
                        ...draftLocation,
                        cityState: e.target.value,
                      })
                    }
                    placeholder="Ex: Goiânia - GO"
                    className="w-full border border-white/15 bg-[#080808] px-3 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs text-neutral-400">
                  Ponto de referência (opcional)
                </label>
                <input
                  type="text"
                  value={draftLocation.reference}
                  onChange={(e) =>
                    setDraftLocation({
                      ...draftLocation,
                      reference: e.target.value,
                    })
                  }
                  placeholder="Ex: Próximo à praça principal"
                  className="w-full border border-white/15 bg-[#080808] px-3 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-neutral-400">
                  Horário de atendimento (opcional)
                </label>
                <input
                  type="text"
                  value={draftLocation.hours}
                  onChange={(e) =>
                    setDraftLocation({
                      ...draftLocation,
                      hours: e.target.value,
                    })
                  }
                  placeholder="Ex: Segunda a Sábado, 09h às 20h"
                  className="w-full border border-white/15 bg-[#080808] px-3 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-neutral-400">
                  Busca exata para o Google Maps (opcional)
                </label>
                <input
                  type="text"
                  value={draftLocation.mapsQuery}
                  onChange={(e) =>
                    setDraftLocation({
                      ...draftLocation,
                      mapsQuery: e.target.value,
                    })
                  }
                  placeholder="Se vazio, usa Rua + Bairro + Cidade automaticamente"
                  className="w-full border border-white/15 bg-[#080808] px-3 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => {
              onResetAll();
              onClose();
            }}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/15 px-4 py-2 text-xs font-medium tracking-wider text-neutral-400 uppercase transition-colors hover:border-white/40 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Restaurar padrão</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center border border-white/20 px-5 py-2 text-xs font-semibold tracking-wider text-neutral-300 uppercase transition-colors hover:border-white hover:text-white sm:flex-initial"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center bg-white px-6 py-2 text-xs font-semibold tracking-wider text-[#050505] uppercase transition-colors hover:bg-neutral-200 sm:flex-initial"
            >
              Salvar alterações
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
