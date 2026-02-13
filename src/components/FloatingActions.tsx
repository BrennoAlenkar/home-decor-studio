/**
 * FloatingActions - Ações Fixas em Tela
 * 
 * Refatoração:
 * - Usa componentes de ícones reutilizáveis
 * - Constantes centralizadas
 * - Melhor gerenciamento de estado
 * - Performance otimizada com memo()
 */
import { memo, useState, useEffect, useCallback } from 'react';
import type { FC } from 'react';
import { WhatsAppIcon, ArrowUpIcon } from './Icons';
import { CONTACT_CONFIG, SCROLL_CONFIG } from '../utils/constants';

/**
 * FloatingActions Component
 * Renderiza botões flutuantes para WhatsApp e scroll ao topo
 */
const FloatingActions: FC = memo(() => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  // ========== EFFECTS ==========

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > SCROLL_CONFIG.THRESHOLD);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ========== HANDLERS ==========

  const handleScrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: SCROLL_CONFIG.BEHAVIOR as ScrollBehavior,
    });
  }, []);

  const handleWhatsAppClick = useCallback(() => {
    const { PHONE_NUMBER, MESSAGE } = CONTACT_CONFIG.WHATSAPP;
    const encodedMessage = encodeURIComponent(MESSAGE);
    window.open(
      `https://wa.me/${PHONE_NUMBER}?text=${encodedMessage}`,
      '_blank'
    );
  }, []);

  // ========== RENDER ==========

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        className="bg-green-500 hover:bg-green-600 text-white rounded-full w-12 h-12 shadow-lg transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2"
        aria-label={CONTACT_CONFIG.WHATSAPP.ARIA_LABEL}
        type="button"
        title={CONTACT_CONFIG.WHATSAPP.TITLE}
      >
        <WhatsAppIcon size="lg" />
      </button>

      {/* Scroll to Top Button */}
      <button
        onClick={handleScrollToTop}
        className={`bg-white hover:bg-gray-50 text-gray-600 rounded-lg w-12 h-12 shadow-lg transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
          showScrollTop
            ? 'opacity-100 visible translate-y-0'
            : 'opacity-0 invisible translate-y-12'
        }`}
        aria-label="Voltar ao topo"
        type="button"
        title="Clique para voltar ao topo"
      >
        <ArrowUpIcon size="md" />
      </button>
    </div>
  );
});

FloatingActions.displayName = 'FloatingActions';

export default FloatingActions;
