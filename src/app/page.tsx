"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Star, MapPin, Phone, Instagram, Facebook } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="mediumLarge"
        background="noise"
        cardStyle="soft-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingOverlay
            navItems={[
              { name: "Home", id: "hero" },
              { name: "Sobre", id: "about" },
              { name: "Cardápio", id: "products" },
              { name: "Contato", id: "contact" },
            ]}
            brandName="Ju Saramenha"
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroLogoBillboard
            background={{ variant: "gradient-bars" }}
            logoText="Açaí, Sucos e Vitaminas da Ju Saramenha"
            description="O melhor açaí da região, sucos naturais revigorantes e vitaminas completas preparadas com todo carinho na Av. Saramenha, 1539."
            buttons={[
              { text: "Peça Agora", href: "https://wa.me/5500000000000" },
              { text: "Cardápio", href: "#products" },
            ]}
            mediaAnimation="slide-up"
          />
        </div>

        <div id="about" data-section="about">
          <MetricSplitMediaAbout
            title="Sobre Nós"
            description="Na Ju Saramenha, nossa missão é oferecer saúde e sabor. Localizados estrategicamente na Av. Saramenha, 1539, somos especialistas em transformar frutas frescas em experiências inesquecíveis."
            metrics={[
              { value: "5.0", title: "Nota no Google" },
              { value: "1539", title: "Localização Av. Saramenha" },
              { value: "Premium", title: "Qualidade Garantida" },
            ]}
            tag="Nossa História"
            useInvertedBackground={false}
          />
        </div>

        <div id="products" data-section="products">
          <ProductCardTwo
            title="Nosso Cardápio"
            description="Escolha entre nossas deliciosas opções de açaí, sucos naturais e vitaminas energizantes."
            gridVariant="four-items-2x2-equal-grid"
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            products={[
              { id: "a1", brand: "Açaí", name: "Açaí da Ju", price: "R$ 18,00", rating: 5, reviewCount: "200", imageSrc: "https://img.b2bpic.net/free-photo/ceramic-bowl-delicious-acai-brazilian-dessert_23-2149788577.jpg" },
              { id: "s1", brand: "Suco", name: "Suco de Laranja", price: "R$ 8,00", rating: 5, reviewCount: "150", imageSrc: "https://img.b2bpic.net/free-photo/close-up-hand-pouring-smoothie-glass_23-2148933359.jpg" },
              { id: "v1", brand: "Vitamina", name: "Vitamina de Morango", price: "R$ 12,00", rating: 5, reviewCount: "180", imageSrc: "https://img.b2bpic.net/free-photo/side-view-female-hands-slicing-peach-with-knife-cutting-board-cherry-juice-with-jar-cherry-basket-apricot-with-pears-white-background_141793-27581.jpg" },
            ]}
          />
        </div>

        <div id="testimonials" data-section="testimonials">
          <TestimonialCardThirteen
            title="O que dizem os clientes"
            description="Nota 5.0 baseada em avaliações reais de nossos clientes."
            showRating={true}
            textboxLayout="default"
            animationType="slide-up"
            useInvertedBackground={false}
            testimonials={[
              { id: "t1", name: "Cliente Satisfeito", handle: "@cliente", testimonial: "Melhor açaí da região, muito bem servido e ingredientes frescos!", rating: 5, icon: Star },
            ]}
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactSplit
            tag="Contato"
            title="Entre em Contato"
            description="Estamos na Av. Saramenha 1539. Venha nos visitar ou faça seu pedido pelo WhatsApp!"
            buttonText="WhatsApp"
            useInvertedBackground={false}
            background={{ variant: "gradient-bars" }}
            mediaAnimation="slide-up"
            onSubmit={(email) => console.log("Form submitted", email)}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterCard
            logoText="Ju Saramenha"
            copyrightText="© 2025 Ju Saramenha | Todos os direitos reservados"
            socialLinks={[
              { icon: Instagram, href: "#", ariaLabel: "Instagram" },
              { icon: Facebook, href: "#", ariaLabel: "Facebook" },
              { icon: Phone, href: "https://wa.me/5500000000000", ariaLabel: "WhatsApp" },
              { icon: MapPin, href: "#contact", ariaLabel: "Localização" }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}