import React, { useState } from 'react';

// --- Dados ---
const PRODUCTS = [
  {
    id: 1,
    name: "Tomate Cereja (Bandeja 200g)",
    desc: "Super docinho, ideal para saladas e snacks. Dica da Beatriz: Tempere com orégano!",
    price: 6.90,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEZNmIj51cUtch_2xci7pqpVJHbkSUAfJnS9_Zt6Fg_SyXaIgkdIYD0jV7vJW0ahjS9D0JfXL_VNo3ImtrrTMcfE5sENkk_0ZK7tvLWDbRfQgZlJwYcVvGmWG_y82Y7zvPK00s9KdVPVHsZETQab99nEs7toqnXP-fSr0HzeN5-mVPBYGJsaVaFdMqB87HKhpK18tJU7OPievmY2xRt1qKxOBP7-kVJS-jaDHcIj8vS9nTUt-GSK80-OFD9NW-4QvnpcO_6pcMY7M",
    initialQty: 1,
    liked: true
  },
  {
    id: 2,
    name: "Banana Prata Orgânica (6 un)",
    desc: "Colhidas no ponto certo. Beatriz recomenda para aquela vitamina matinal reforçada.",
    price: 8.50,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYgD2rOzxzP6kvyioZ6Ne5xxtY58dCxlo8fIX8hqb9ec4hHEcomZcZCbopLue8jU-kAInFW4yA6rx5dD0AbwC0SMGUqrhIQTkY_3cgWdPy39Tf6g9f3UdLBSF8keD5Sm96gNzDIV5KoKNDkk0Blgc0rr3cUn5wMuL3QGQ9kY6AJWsuBhhwbceNOeZgfFwgFM5US1_TU8ILOzihLPmHNYla6yUzl6XhZRifSA-7Rx_T3wVPgD0ECmxjBSW-IBlBdPYcd6fe1ADL28s",
    initialQty: 2,
    liked: false
  },
  {
    id: 3,
    name: "Alface Americana Crocante",
    desc: "Folhas firmes e refrescantes. Dica: Lave e guarde em pote fechado para durar mais.",
    price: 4.20,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvqFWb2aRg0zEeyjyosOB_pt7qJHi-NE92AUXIBk1gxxZ4AviAA5RtFP5vvpWfuIFRD3AC8RN3jbYeIs8QE77HXC7YwUX3SKl8CU6q8OkPm_XnLLBswsb8DCnu49Nn-0DwR3kSLTJ4hO2X0e5mIcwy0-WrwpyYHEBLnTqXgW4Wn88vMEFayoOuCJ4rwxmmsGLE9Tuo-0VmAL3x3pX4Nj4isQXMx0iYd-C-y3Hogb6YI0LmhWmUXUQ-M14yssYXthI8cq9u93xAznM",
    initialQty: 1,
    liked: false
  },
  {
    id: 4,
    name: "Ovos Caipiras (Dúzia)",
    desc: "Gema bem amarelinha e sabor inigualável. Produção artesanal de pequenos produtores.",
    price: 18.90,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4JoEGNdUQi7PyKG5lK_Eroa83EJObg3Jaf6ujd8IWoxbc_kIsFkbRwekLACMDgSZs513aQeBtWsSbwjyhpAIiqg76b5JWS9XCYXEathishhnR4sKNXshmPiGaD8rEGkUguG0fxiQSNX_BWNcdQPHWOxUPM-WDhb-Ch9EWzL49Wsf-Qpw-Eqeif9OKs3awLhCYu38-BghRO_zi3U3BKMmBBXfOiUI3cDWH578AHSLgUnrwy8U9-binsNJCV5jdgxJgebKA_AlDMls",
    initialQty: 0,
    liked: false
  }
];

// --- Sub-componentes ---

const Header = ({ totalItems }: { totalItems: number }) => (
  <header className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-white/80 dark:bg-stone-950/80 backdrop-blur-lg shadow-[0_24px_24px_rgba(0,0,0,0.06)]">
    <div className="flex items-center gap-4">
      <span className="material-symbols-outlined text-[#154212] cursor-pointer hover:opacity-80 transition-opacity duration-300 active:duration-200 scale-95">
        search
      </span>
    </div>
    <h1 className="font-['Noto_Serif',serif] text-2xl italic tracking-tight text-[#154212] dark:text-stone-100">
      Vital Beatriz
    </h1>
    <div className="flex items-center gap-4">
      <div className="relative">
        <span className="material-symbols-outlined text-[#154212] cursor-pointer hover:opacity-80 transition-opacity duration-300 active:duration-200 scale-95">
          shopping_cart
        </span>
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-[#456805] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
            {totalItems}
          </span>
        )}
      </div>
    </div>
  </header>
);

const Hero = () => (
  <section className="px-6 mb-12">
    <div className="relative h-[450px] rounded-[40px] overflow-hidden flex items-center group">
      <img
        alt="Vegetais frescos"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUf8vCiIp7KvxCXNfqR33HVdE_DyigvtH3DTyT8zP1URz3OmqefLdeUerte6i0vYiyKbolGbQREC_q2LoWlg4KViO_patrvva3OpwsfgVpDPMzInQ16r67RHdA52F5oaovWoaTmHBlaMcOo7GlNB74e8rpHcKus004YW7Ue7RerHsuYg7oVzvKdUI0iFYurn3wfqJoMaMXec2GhH92foKptVB0-ujuAZAeaR8cAV1AK5xlCZ0vVivUCg8DKvCbal_Hchg3_hkUPGQ"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
      <div className="relative z-10 px-10 max-w-2xl">
        <span className="inline-block px-4 py-1 rounded-full bg-[#c5f183] text-[#4b6f0d] text-xs font-bold uppercase tracking-widest mb-4">
          Colheita de Hoje
        </span>
        <h2 className="font-['Noto_Serif',serif] text-5xl md:text-6xl text-white mb-6 leading-tight italic">
          Direto do Campo para sua Mesa
        </h2>
        <p className="text-white/90 text-lg md:text-xl font-medium max-w-md">
          Alimentos cultivados com carinho e respeito à terra, entregues frescos na sua porta.
        </p>
      </div>
    </div>
  </section>
);

const CategoryNav = () => {
  const categories = [
    { name: "Verduras", icon: "eco", active: true },
    { name: "Frutas", icon: "bakery_dining", active: false },
    { name: "Legumes", icon: "egg", active: false },
    { name: "Mercearia", icon: "liquor", active: false },
    { name: "Wellness", icon: "spa", active: false },
  ];

  return (
    <nav className="sticky top-[80px] z-40 bg-[#f9f9f9]/90 backdrop-blur-md px-6 py-4 mb-8">
      <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-medium whitespace-nowrap transition-all hover:translate-x-1 ${
              cat.active
                ? 'bg-[#456805]/10 text-[#154212] font-bold'
                : 'bg-[#f3f3f3] text-[#1a1c1c]/80 hover:bg-[#e8e8e8]'
            }`}
          >
            <span className="material-symbols-outlined">{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

const ProductCard = ({ product, qty, onQtyChange }: { product: any, qty: number, onQtyChange: (newQty: number) => void }) => {
  const [isLiked, setIsLiked] = useState(product.liked);
  const formattedPrice = product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="flex flex-col bg-[#ffffff] rounded-[32px] overflow-hidden group transition-all duration-300 hover:shadow-2xl">
      <div className="aspect-[4/5] overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4">
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className={`w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center transition-transform active:scale-90 ${
              isLiked ? 'text-[#ba1a1a]' : 'text-[#42493e]/40'
            }`}
          >
            <span 
              className="material-symbols-outlined" 
              style={isLiked ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              favorite
            </span>
          </button>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-['Noto_Serif',serif] text-xl text-[#154212] mb-2 leading-tight">
          {product.name}
        </h3>
        <p className="text-sm text-[#42493e] mb-4 leading-relaxed">
          {product.desc}
        </p>
        <div className="mt-auto">
          <div className="flex items-center justify-between mb-4">
            <span className="font-bold text-2xl text-[#1a1c1c]">R$ {formattedPrice}</span>
            <div className="flex items-center bg-[#eeeeee] rounded-full px-2 py-1">
              <button
                onClick={() => onQtyChange(Math.max(0, qty - 1))}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#154212] hover:bg-[#e8e8e8] transition-colors"
              >
                <span className="material-symbols-outlined text-lg">remove</span>
              </button>
              <span className="mx-3 font-bold text-sm">{qty}</span>
              <button
                onClick={() => onQtyChange(qty + 1)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#154212] hover:bg-[#e8e8e8] transition-colors"
              >
                <span className="material-symbols-outlined text-lg">add</span>
              </button>
            </div>
          </div>
          <button 
            onClick={() => onQtyChange(qty + 1)}
            className="w-full bg-[#154212] text-white py-4 rounded-2xl font-bold transition-all hover:bg-[#2d5a27] active:scale-95 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
};

const FloatingCart = ({ totalItems, totalPrice, onCheckout }: { totalItems: number, totalPrice: number, onCheckout: () => void }) => {
  if (totalItems === 0) return null;
  
  const formattedTotal = totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-4xl z-50">
      <div className="bg-white/95 dark:bg-stone-900/95 backdrop-blur-xl rounded-full p-2 pl-8 flex items-center justify-between shadow-[0_24px_24px_rgba(0,0,0,0.06)] border border-white/20">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#154212]/60">
            Seu Pedido
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-[#1a1c1c]">{totalItems} {totalItems === 1 ? 'item' : 'itens'}</span>
            <span className="w-1 h-1 bg-[#1a1c1c]/20 rounded-full"></span>
            <span className="font-extrabold text-[#154212]">R$ {formattedTotal}</span>
          </div>
        </div>
        <button 
          onClick={onCheckout}
          className="bg-[#2D5A27] hover:bg-[#154212] text-white px-8 py-4 rounded-full font-bold flex items-center gap-3 transition-all active:scale-95"
        >
          <span className="hidden sm:inline">Finalizar via WhatsApp</span>
          <span className="sm:hidden">Finalizar</span>
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

const MobileNav = () => (
  <nav className="md:hidden fixed bottom-0 left-0 w-full z-40 flex justify-around items-center px-4 pb-6 pt-3 bg-white/90 dark:bg-stone-900/90 backdrop-blur-xl shadow-[0_-8px_24px_rgba(0,0,0,0.04)] rounded-t-[32px]">
    <div className="flex flex-col items-center justify-center bg-gradient-to-b from-[#154212] to-[#2D5A27] text-white rounded-2xl px-5 py-2 scale-[0.98] duration-300 ease-in-out">
      <span className="material-symbols-outlined">home_app_logo</span>
      <span className="font-sans text-[10px] tracking-wider uppercase font-semibold mt-1">Home</span>
    </div>
    <div className="flex flex-col items-center justify-center text-[#1a1c1c] opacity-50 px-5 py-2 hover:bg-stone-100 transition-colors">
      <span className="material-symbols-outlined">local_mall</span>
      <span className="font-sans text-[10px] tracking-wider uppercase font-semibold mt-1">Shop</span>
    </div>
    <div className="flex flex-col items-center justify-center text-[#1a1c1c] opacity-50 px-5 py-2 hover:bg-stone-100 transition-colors">
      <span className="material-symbols-outlined">favorite</span>
      <span className="font-sans text-[10px] tracking-wider uppercase font-semibold mt-1">Favorites</span>
    </div>
    <div className="flex flex-col items-center justify-center text-[#1a1c1c] opacity-50 px-5 py-2 hover:bg-stone-100 transition-colors">
      <span className="material-symbols-outlined">person</span>
      <span className="font-sans text-[10px] tracking-wider uppercase font-semibold mt-1">Account</span>
    </div>
  </nav>
);

// --- Componente Principal ---

export default function App() {
  const [cart, setCart] = useState<Record<number, number>>({
    1: 1, // Tomate
    2: 2, // Banana
    3: 1, // Alface
    4: 0  // Ovos
  });

  const handleQtyChange = (id: number, newQty: number) => {
    setCart(prev => ({ ...prev, [id]: newQty }));
  };

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const totalPrice = PRODUCTS.reduce((sum, p) => sum + (p.price * (cart[p.id] || 0)), 0);

  const handleCheckout = () => {
    const items = PRODUCTS.filter(p => cart[p.id] > 0)
      .map(p => `${cart[p.id]}x ${p.name}`)
      .join(', ');

    if (items.length === 0) return;

    const formattedTotal = totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const message = `Olá Beatriz! Gostaria de fazer um pedido: ${items} - Total Estipulado: R$ ${formattedTotal}. Podemos combinar a entrega?`;
    const encodedMessage = encodeURIComponent(message);
    
    // Número da Vital Beatriz
    const phoneNumber = "5519992408907";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-[#f9f9f9] font-['Manrope',sans-serif] text-[#1a1c1c] min-h-screen pb-32">
      {/* Injeção de Fontes e estilos globais essenciais (ícones e scrollbar) */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,700;1,400&family=Manrope:wght@400;500;600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />

      <Header totalItems={totalItems} />
      
      <main className="pt-20">
        <Hero />
        <CategoryNav />
        
        <section className="px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map(p => (
              <ProductCard 
                key={p.id} 
                product={p} 
                qty={cart[p.id] || 0} 
                onQtyChange={(newQty) => handleQtyChange(p.id, newQty)} 
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-16 pb-8 text-center text-sm text-[#42493e]">
        Criado por <a href="https://adnove.com.br/" target="_blank" rel="noopener noreferrer" className="font-bold text-[#154212] hover:underline">AdNove Marketing</a>
      </footer>

      <FloatingCart totalItems={totalItems} totalPrice={totalPrice} onCheckout={handleCheckout} />
      <MobileNav />
    </div>
  );
}
