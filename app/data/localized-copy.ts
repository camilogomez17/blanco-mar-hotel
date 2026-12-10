import type { Route, TranslatedLocale } from "./locales";

type Copy = {
  pages: Record<Route, { title: string; description: string }>;
  photoCaptions: string[];
  gallery: { all: string; hotel: string; rooms: string; amenities: string; filters: string; viewer: string; open: string; close: string; previous: string; next: string; of: string };
};

export const copy: Record<TranslatedLocale, Copy> = {
  "pt-br": {
      pages: {
      home: { title: "Blanco Mar Hotel", description: "Hospede-se perto da praia em El Rodadero, Santa Marta. Nossos quartos têm ar-condicionado, banheiro privativo e TV de tela plana." },
      rooms: { title: "Quartos", description: "Quartos individuais, duplos, triplos e quádruplos em El Rodadero, Santa Marta." },
      information: { title: "Informações do hotel", description: "Conheça as comodidades e os serviços disponíveis durante sua estadia." },
      gallery: { title: "Galeria de fotos", description: "Veja fotos dos quartos, da fachada e das áreas comuns do Blanco Mar Hotel." },
      location: { title: "Localização e transporte", description: "Carrera 3 No. 18-113, El Rodadero, Santa Marta, Colômbia." },
      policies: { title: "Políticas do hotel", description: "Confira as condições da sua estadia." },
      contact: { title: "Contato", description: "Fale com o hotel para consultar disponibilidade, solicitar uma cotação ou organizar sua chegada." },
    },
          photoCaptions: ["Fachada e entrada do Blanco Mar Hotel", "Quarto com cama de casal e colcha xadrez", "Saguão e escada do hotel", "Sala de espera junto à janela", "Quarto com colcha verde e luz natural", "Balcão da recepção", "Placa do hotel junto a uma palmeira", "Quarto com colcha rosa", "Quarto com colcha vermelha", "Quarto com duas camas e colchas verdes", "Quarto com beliche", "Corredor do térreo", "Corredor e patamar do segundo andar", "Escada vista do andar superior", "Acesso de veículos ao hotel", "Quadros de papagaios no hotel"],
    gallery: { all: "Todas", hotel: "Hotel", rooms: "Quartos", amenities: "Comodidades", filters: "Categorias da galeria", viewer: "Visualizador de fotos", open: "Ampliar", close: "Fechar galeria", previous: "Foto anterior", next: "Próxima foto", of: "de" },
  },
  fr: {
      pages: {
      home: { title: "Blanco Mar Hotel", description: "Séjournez près de la plage à El Rodadero, à Santa Marta. Nos chambres disposent de la climatisation, d’une salle de bains privative et d’un téléviseur à écran plat." },
      rooms: { title: "Chambres", description: "Chambres simples, doubles, triples et quadruples à El Rodadero, à Santa Marta." },
      information: { title: "Informations sur l’hôtel", description: "Découvrez les services et équipements disponibles pendant votre séjour." },
      gallery: { title: "Galerie photos", description: "Découvrez en images les chambres, la façade et les espaces communs du Blanco Mar Hotel." },
      location: { title: "Situation et transports", description: "Carrera 3 No. 18-113, El Rodadero, Santa Marta, Colombie." },
      policies: { title: "Conditions de séjour", description: "Consultez les conditions applicables à votre séjour." },
      contact: { title: "Contact", description: "Contactez l’hôtel pour vérifier les disponibilités, demander un devis ou préparer votre arrivée." },
    },
          photoCaptions: ["Façade et entrée du Blanco Mar Hotel", "Chambre avec lit double et couvre-lit à carreaux", "Hall et escalier de l’hôtel", "Salon d’attente près de la fenêtre", "Chambre lumineuse avec couvre-lit vert", "Comptoir de réception", "Enseigne de l’hôtel près d’un palmier", "Chambre avec couvre-lit rose", "Chambre avec couvre-lit rouge", "Chambre avec deux lits et couvre-lits verts", "Chambre avec lit superposé", "Couloir du rez-de-chaussée", "Couloir et palier du deuxième étage", "Escalier vu depuis l’étage supérieur", "Accès des véhicules à l’hôtel", "Tableaux de perroquets dans l’hôtel"],
    gallery: { all: "Toutes", hotel: "Hôtel", rooms: "Chambres", amenities: "Équipements", filters: "Catégories de la galerie", viewer: "Visionneuse de photos", open: "Agrandir", close: "Fermer la galerie", previous: "Photo précédente", next: "Photo suivante", of: "sur" },
  },
};
