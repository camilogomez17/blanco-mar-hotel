import type { Route, TranslatedLocale } from "./locales";

type Section = [title: string, body: string];
type PageCopy = { title: string; description: string; sections?: Section[] };

type Copy = {
  pages: Record<Route, PageCopy>;
  navigation: string;
  booking: string;
  directions: string;
  call: string;
  email: string;
  arrival: string;
  departure: string;
  roomNames: string[];
  roomDescriptions: string[];
  roomFeatures: Record<string, string>;
  photoCaptions: string[];
  gallery: { all: string; hotel: string; rooms: string; amenities: string; filters: string; viewer: string; open: string; close: string; previous: string; next: string; of: string };
};

export const copy: Record<TranslatedLocale, Copy> = {
  "pt-br": {
    navigation: "Navegação principal", booking: "Consultar disponibilidade", directions: "Como chegar", call: "Ligar para o hotel", email: "Enviar e-mail", arrival: "Check-in", departure: "Check-out",
    pages: {
      home: { title: "Blanco Mar Hotel", description: "Hospede-se perto da praia em El Rodadero, Santa Marta. Nossos quartos têm ar-condicionado, banheiro privativo e TV de tela plana." },
      rooms: { title: "Quartos", description: "Quartos individuais, duplos, triplos e quádruplos em El Rodadero, Santa Marta." },
      information: { title: "Informações do hotel", description: "Conheça as comodidades e os serviços disponíveis durante sua estadia.", sections: [
        ["Conectividade", "Wi-Fi gratuito nas áreas comuns."],
        ["Comodidades", "Banheiro privativo, ar-condicionado, TV de tela plana e acesso com chave."],
        ["Serviços", "Recepção 24 horas, depósito de bagagens e serviço de limpeza."],
        ["Acessibilidade", "O hotel não dispõe de quartos adaptados para pessoas com mobilidade reduzida. Consulte a recepção sobre outras opções de acessibilidade."],
      ] },
      gallery: { title: "Galeria de fotos", description: "Veja fotos dos quartos, da fachada e das áreas comuns do Blanco Mar Hotel." },
      location: { title: "Localização e transporte", description: "Carrera 3 No. 18-113, El Rodadero, Santa Marta, Colômbia.", sections: [
        ["Estacionamento", "Consulte o hotel sobre disponibilidade de estacionamento."],
        ["Aeroporto Internacional Simón Bolívar (SMR)", "Entre em contato com o hotel para consultar opções de traslado."],
      ] },
      policies: { title: "Políticas do hotel", description: "Confira as condições da sua estadia.", sections: [
        ["Tarifas e pagamentos", "Os preços são informados em pesos colombianos. Consulte o hotel sobre as formas de pagamento aceitas, incluindo dinheiro."],
        ["Cancelamento", "As condições podem variar conforme a tarifa e as datas. Consulte a confirmação da sua reserva."],
        ["Entrada e saída", "A idade mínima para fazer o check-in é de 18 anos. Consulte a recepção sobre taxas de saída antecipada ou tardia."],
        ["Famílias", "O hotel não oferece berços. Confirme a capacidade do quarto antes de reservar."],
        ["Animais de estimação", "Animais de estimação não são permitidos."],
        ["Fumo", "Os quartos são para não fumantes. Pode ser cobrada uma taxa se houver fumo no quarto."],
        ["Estacionamento e Wi-Fi", "Confirme a disponibilidade de estacionamento com a recepção. O Wi-Fi é gratuito nas áreas comuns."],
        ["Danos", "Consulte a recepção sobre possíveis cobranças por danos."],
      ] },
      contact: { title: "Contato", description: "Fale com o hotel para consultar disponibilidade, solicitar uma cotação ou organizar sua chegada." },
    },
    roomNames: ["Quarto individual", "Quarto duplo", "Quarto triplo", "Quarto quádruplo"],
    roomDescriptions: ["Quarto para uma pessoa com uma cama de casal.", "Quarto para duas pessoas com uma cama de casal.", "Quarto para três pessoas com uma cama de solteiro e uma cama queen.", "Quarto para quatro pessoas. A configuração das camas está sujeita à disponibilidade."],
    roomFeatures: { "Aire acondicionado": "Ar-condicionado", "Baño privado": "Banheiro privativo", "Televisor de pantalla plana": "TV de tela plana", "1 cama doble": "1 cama de casal", "1 cama individual y 1 cama queen": "1 cama de solteiro e 1 cama queen", "2 camas individuales y 1 cama queen": "2 camas de solteiro e 1 cama queen", "1 cama doble y 1 litera": "1 cama de casal e 1 beliche" },
    photoCaptions: ["Fachada e entrada do Blanco Mar Hotel", "Quarto com cama de casal e colcha xadrez", "Saguão e escada do hotel", "Sala de espera junto à janela", "Quarto com colcha verde e luz natural", "Balcão da recepção", "Placa do hotel junto a uma palmeira", "Quarto com colcha rosa", "Quarto com colcha vermelha", "Quarto com duas camas e colchas verdes", "Quarto com beliche", "Corredor do térreo", "Corredor e patamar do segundo andar", "Escada vista do andar superior", "Acesso de veículos ao hotel", "Quadros de papagaios no hotel"],
    gallery: { all: "Todas", hotel: "Hotel", rooms: "Quartos", amenities: "Comodidades", filters: "Categorias da galeria", viewer: "Visualizador de fotos", open: "Ampliar", close: "Fechar galeria", previous: "Foto anterior", next: "Próxima foto", of: "de" },
  },
  fr: {
    navigation: "Navigation principale", booking: "Vérifier les disponibilités", directions: "Itinéraire", call: "Appeler l’hôtel", email: "Envoyer un e-mail", arrival: "Arrivée", departure: "Départ",
    pages: {
      home: { title: "Blanco Mar Hotel", description: "Séjournez près de la plage à El Rodadero, à Santa Marta. Nos chambres disposent de la climatisation, d’une salle de bains privative et d’un téléviseur à écran plat." },
      rooms: { title: "Chambres", description: "Chambres simples, doubles, triples et quadruples à El Rodadero, à Santa Marta." },
      information: { title: "Informations sur l’hôtel", description: "Découvrez les services et équipements disponibles pendant votre séjour.", sections: [
        ["Connexion", "Wi-Fi gratuit dans les espaces communs."],
        ["Équipements", "Salle de bains privative, climatisation, téléviseur à écran plat et accès par clé."],
        ["Services", "Réception ouverte 24 h/24, bagagerie et service de ménage."],
        ["Accessibilité", "L’hôtel ne dispose pas de chambres adaptées aux personnes à mobilité réduite. Renseignez-vous auprès de la réception sur les autres possibilités d’accès."],
      ] },
      gallery: { title: "Galerie photos", description: "Découvrez en images les chambres, la façade et les espaces communs du Blanco Mar Hotel." },
      location: { title: "Situation et transports", description: "Carrera 3 No. 18-113, El Rodadero, Santa Marta, Colombie.", sections: [
        ["Stationnement", "Renseignez-vous auprès de l’hôtel sur les places de stationnement disponibles."],
        ["Aéroport international Simón Bolívar (SMR)", "Contactez l’hôtel pour connaître les options de transfert."],
      ] },
      policies: { title: "Conditions de séjour", description: "Consultez les conditions applicables à votre séjour.", sections: [
        ["Tarifs et paiement", "Les tarifs sont indiqués en pesos colombiens. Contactez l’hôtel pour connaître les moyens de paiement acceptés, dont les espèces."],
        ["Annulation", "Les conditions peuvent varier selon le tarif et les dates. Consultez votre confirmation de réservation."],
        ["Arrivée et départ", "L’âge minimum pour s’enregistrer est de 18 ans. Renseignez-vous auprès de la réception sur les éventuels frais de départ anticipé ou tardif."],
        ["Familles", "L’hôtel ne fournit pas de lits bébé. Confirmez la capacité de la chambre avant de réserver."],
        ["Animaux", "Les animaux de compagnie ne sont pas admis."],
        ["Tabac", "Les chambres sont non-fumeurs. Des frais peuvent s’appliquer en cas de non-respect."],
        ["Stationnement et Wi-Fi", "Vérifiez auprès de la réception si une place de stationnement est disponible. Le Wi-Fi est gratuit dans les espaces communs."],
        ["Dommages", "Renseignez-vous auprès de la réception sur les frais éventuels en cas de dommages."],
      ] },
      contact: { title: "Contact", description: "Contactez l’hôtel pour vérifier les disponibilités, demander un devis ou préparer votre arrivée." },
    },
    roomNames: ["Chambre simple", "Chambre double", "Chambre triple", "Chambre quadruple"],
    roomDescriptions: ["Chambre pour une personne avec un lit double.", "Chambre pour deux personnes avec un lit double.", "Chambre pour trois personnes avec un lit simple et un grand lit double queen size.", "Chambre pour quatre personnes. La configuration des lits dépend des disponibilités."],
    roomFeatures: { "Aire acondicionado": "Climatisation", "Baño privado": "Salle de bains privative", "Televisor de pantalla plana": "Téléviseur à écran plat", "1 cama doble": "1 lit double", "1 cama individual y 1 cama queen": "1 lit simple et 1 lit queen size", "2 camas individuales y 1 cama queen": "2 lits simples et 1 lit queen size", "1 cama doble y 1 litera": "1 lit double et 1 lit superposé" },
    photoCaptions: ["Façade et entrée du Blanco Mar Hotel", "Chambre avec lit double et couvre-lit à carreaux", "Hall et escalier de l’hôtel", "Salon d’attente près de la fenêtre", "Chambre lumineuse avec couvre-lit vert", "Comptoir de réception", "Enseigne de l’hôtel près d’un palmier", "Chambre avec couvre-lit rose", "Chambre avec couvre-lit rouge", "Chambre avec deux lits et couvre-lits verts", "Chambre avec lit superposé", "Couloir du rez-de-chaussée", "Couloir et palier du deuxième étage", "Escalier vu depuis l’étage supérieur", "Accès des véhicules à l’hôtel", "Tableaux de perroquets dans l’hôtel"],
    gallery: { all: "Toutes", hotel: "Hôtel", rooms: "Chambres", amenities: "Équipements", filters: "Catégories de la galerie", viewer: "Visionneuse de photos", open: "Agrandir", close: "Fermer la galerie", previous: "Photo précédente", next: "Photo suivante", of: "sur" },
  },
};
