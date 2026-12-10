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
  "zh-cn": {
    pages: {
      home: { title: "Blanco Mar 酒店", description: "入住圣玛尔塔埃尔罗达德罗海滩附近的 Blanco Mar 酒店，客房配有空调、独立浴室和平板电视。" },
      rooms: { title: "客房", description: "查看圣玛尔塔 Blanco Mar 酒店的单人房、双人房、三人房和四人房。" },
      information: { title: "酒店信息", description: "了解酒店设施和服务，包括 24 小时前台、行李寄存及公共区域免费 Wi-Fi。" },
      gallery: { title: "照片相册", description: "浏览 Blanco Mar 酒店客房、外观及公共区域的照片。" },
      location: { title: "位置与交通", description: "查看 Blanco Mar 酒店的位置、交通路线和圣玛尔塔附近的景点。" },
      policies: { title: "酒店政策", description: "查看入住、退房、付款、取消及其他住宿条款。" },
      contact: { title: "联系", description: "联系 Blanco Mar 酒店查询房价及空房，或安排抵达。" },
    },
    photoCaptions: ["Blanco Mar 酒店外观和入口", "带双人床和格纹床罩的客房", "酒店大堂与楼梯", "窗边等候区", "采光良好的绿色床罩客房", "前台柜台", "棕榈树旁的酒店招牌", "粉色床罩客房", "红色床罩客房", "带两张床和绿色床罩的客房", "带双层床的客房", "底层走廊", "二楼走廊与楼梯平台", "从楼上俯瞰楼梯", "酒店车道入口", "酒店内的鹦鹉装饰画"],
    gallery: { all: "全部", hotel: "酒店", rooms: "客房", amenities: "设施", filters: "相册类别", viewer: "照片查看器", open: "放大", close: "关闭相册", previous: "上一张照片", next: "下一张照片", of: "/" },
  },
};
