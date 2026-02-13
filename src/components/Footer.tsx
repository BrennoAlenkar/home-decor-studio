import { memo, useState } from 'react';
import type { FC, FormEvent } from 'react';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterProps {
  companyName?: string;
  footerLinks?: FooterLink[];
  socialLinks?: Array<{ icon: string; href: string }>;
}

const Footer: FC<FooterProps> = memo(({
  companyName = 'DECOR',
}) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  
  const currentYear = new Date().getFullYear();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Newsletter submission logic here
    console.log('Newsletter signup:', { name, email });
    setName('');
    setEmail('');
  };

  // Footer categories with links
  const footerCategories = [
    {
      title: 'Horário de Atendimento',
      links: ['Segunda a Sexta: 8h - 18h', 'Sábado: 9h - 13h'],
    },
    {
      title: 'Seja um Parceiro',
      links: ['Programa de Afiliados', 'Parcerias B2B'],
    },
    {
      title: 'Institucional',
      links: ['Sobre Nós', 'Nossa História', 'Missão e Valores'],
    },
    {
      title: 'Para Você',
      links: ['Catálogo', 'Promoções', 'Novidades'],
    },
    {
      title: 'Ajuda e Suporte',
      links: ['Central de Ajuda', 'Rastreamento', 'Dúvidas Frequentes'],
    },
    {
      title: 'Redes Sociais',
      links: ['Instagram', 'Facebook', 'Pinterest'],
    },
  ];

  const productCategories = [
    {
      title: 'Garden',
      links: [],
    },
    {
      title: 'Decoração',
      links: [
        'Utensílios',
        'Vasos Decorativos',
        'Almofadas e Capas de Almofadas',
        'Potes e Organizadores',
        'Animais Decorativos',
        'Figuras e Estatuetas',
        'Miniaturas',
        'Peças Decorativas',
        'Globos',
        'Bandejas',
        'Centro/Colar de Mesa',
        'Espelhos',
        'Livro Caixa',
        'Caixas e Porta Jóias',
        'Baús e Maletas',
      ],
    },
    {
      title: 'Iluminação',
      links: [
        'Lanternas',
        'Castiçais',
        'Luminárias',
        'Abajures',
        'Velas',
      ],
    },
    {
      title: 'Móveis',
      links: [
        'Carrinhos e Apoios',
        'Biomobos',
        'Cabideiros',
        'Puxadores',
        'Estante Prateleira e Aparador',
        'Mesas',
      ],
    },
    {
      title: 'Mesa Posta',
      links: [
        'Taças e Copos',
        'Xícaras e Bolinhas',
        'Garrafas, Jarras e Moringas',
        'Bowls',
        'Pratos',
        'Pesos para Servir',
        'Guardanapos',
        'Porta Copos',
        'Faqueiros e Talheres',
        'Jogos Americanos e Sousplats',
        'Kit de Comida Japonesa',
        'Pratos',
      ],
    },
    {
      title: 'Cozinha',
      links: [
        'Fruteiras',
        'Garrafas Térmicas',
        'Porta Talheres',
        'Kit de Churrasco',
        'Queijos e Vinhos',
        'Potes e Porta Utensílios',
      ],
    },
    {
      title: 'Utilidades',
      links: [
        'Canecas',
        'Utensílios',
        'Lixeiras',
        'Cinzeiros',
        'Organizadores',
        'Acessório',
      ],
    },
    {
      title: 'Banheiro',
      links: [
        'Porta Sabonete Líquido',
        'Kit Banheiro',
        'Porta Algodão',
        'Porta Maquiagem',
        'Acessório',
      ],
    },
    {
      title: 'Sobre a BTC',
      links: [
        'Catálogos',
        'Showroom',
        'Onde encontrar',
        'Notícias',
        'Contato',
      ],
    },
  ];

  return (
    <footer className="mt-auto">
      {/* Newsletter Section */}
      <div className="bg-primary text-white py-12">
        <div className="container-optimized">
          <h2 className="text-2xl font-bold mb-8">Fique por dentro das novidades</h2>
          <div className="flex flex-col md:flex-row gap-6 items-end">
            <input
              type="text"
              placeholder="Nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 px-4 py-3 bg-transparent border-b border-white text-white placeholder-gray-300 focus:outline-none focus:border-secondary transition-colors"
            />
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 bg-transparent border-b border-white text-white placeholder-gray-300 focus:outline-none focus:border-secondary transition-colors"
            />
            <button
              onClick={handleSubmit}
              className="px-10 py-3 bg-white text-primary font-semibold hover:bg-accent transition-colors duration-200"
            >
              Enviar
            </button>
          </div>
          <p className="text-sm text-gray-300 mt-6">
            Ao enviar você estará aceitando os <a href="#" className="underline hover:text-secondary">termos e condições</a> da BTC Home Decor
          </p>
        </div>
      </div>

      {/* General Links Section - Green Background */}
      <div className="bg-[#808260] text-white py-1">
        <div className="container-optimized">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {footerCategories.map((category) => (
              <div key={category.title}>
                <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                  <span>ⓘ</span>
                  {category.title}
                </h4>
                <ul className="space-y-1">
                  {category.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-white hover:text-accent transition-colors duration-200 text-xs"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Product Categories Section */}
      <div className="bg-primary text-white py-12">
        <div className="container-optimized">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {productCategories.map((category) => (
              <div key={category.title}>
                <h4 className="font-bold mb-4 text-lg">{category.title}</h4>
                <ul className="space-y-2">
                  {category.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-gray-300 hover:text-secondary transition-colors duration-200 text-sm"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="bg-primary border-t border-amber-700 text-white py-6">
        <div className="container-optimized text-center">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} {companyName}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
