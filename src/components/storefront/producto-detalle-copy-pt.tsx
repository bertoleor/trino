import type { ProductoDetalleCopy } from "./producto-detalle-copy";

export const ptBR: ProductoDetalleCopy = {
	breadcrumb: {
		label: "Localização no site",
		home: "Início",
		shop: "Catálogo",
		category: "Lábios & Tons",
	},
	metadata: { restockBadge: "REESTOQUE DISPONÍVEL", skuPrefix: "SKU:" },
	gallery: {
		altPrefix: "Imagem de",
		thumbnails: {
			pack: "Kit lacrado",
			swatch: "Swatch na pele",
			texture: "Textura e aplicador",
			seal: "Selo de fábrica",
		},
		zoomLabel: "Ampliar imagem",
		socialProof: {
			delivered: "+{count} unidades entregues este mês em CABA e Grande Buenos Aires",
			hashtag: "#TRINOGLOW",
		},
	},
	pills: {
		brandCurated: "{brand} · CURADORIA MULTIMARCA",
		hotDrop: "HOT DROP #{number}",
		verified: "✓ COMPRA VERIFICADA",
	},
	title: {
		ratingAria: "Avaliação: {rating} de 5 estrelas",
		reviewsCount: "{count} avaliações verificadas de clientes",
	},
	price: {
		currency: "ARS",
		discountBadge: "{percent} OFF REESTOQUE",
		installments: { label: "{count} PARCELAS SEM JUROS", amount: "de {amount} ARS cada" },
		transferDiscount: { label: "{percent}% OFF EXTRA TRANSFERÊNCIA", total: "{amount} ARS total" },
	},
	shades: {
		label: "Escolhe teu tom:",
		selectedPrefix: "{name}",
		stockImmediate: "IMEDIATO",
		stockLow: "ÚLTIMOS {count}",
		descriptions: {
			chill: "Transparente puro glossy com brilho molhado.",
			pistachio: "Nude semitranslúcido com fundo pêssego quente.",
			sesame: "Malva leitoso translúcido ideal tons médios.",
			coconut: "Tom amora suculenta translúcida efeito mordido.",
		},
	},
	quantity: { decrease: "Diminuir quantidade", increase: "Aumentar quantidade" },
	cta: {
		addToBag: "ADICIONAR À BOLSA · {price} ARS",
		wishlist: "Salvar nos Favoritos",
		whatsapp: "Assessoria WhatsApp",
		addDuo: "ADICIONAR DUO COMPLETO",
		addCompatible: "Adicionar à bolsa",
		writeReview: "DEIXAR MINHA AVALIAÇÃO E FOTO",
	},
	biosecurity: {
		title: "GARANTIA TRINO. E ENVIO PALERMO SOHO",
		body: "Embalagem lacrada de fábrica com selo inviolável. Por normas de higiene e biosegurança, cosméticos abertos não aceitam troca nem devolução. Despacho expresso de moto em CABA comprando antes das 16:30 ou retirada no Showroom Palermo Soho (Honduras e Armenia).",
	},
	accordions: {
		whatIs: {
			title: "O QUE É E PARA QUEM É?",
			body1:
				"O {productName} é o híbrido viral definitivo: combina o alto brilho translúcido de um gloss com o conforto sedoso e nutritivo de um óleo labial, sem deixar sensação pegajosa.",
			body2:
				"Ideal para quem busca o efeito glass lips. Fórmula importada em lotes frescos de distribuidor oficial dos EUA.",
		},
		usage: {
			title: "MODO DE USO E DICAS DE APLICAÇÃO",
			tip1Title: "Look Natural Diário:",
			tip1Body:
				"Deslize o aplicador de precisão sobre os lábios limpos para um brilho suculento instantâneo.",
			tip2Title: "Combo Viral Overlined:",
			tip2Body:
				"Contorne os lábios com lápis marrom suave, esfume pro centro e finalize com Chill pra volume óptico extremo.",
		},
		ingredients: {
			title: "INGREDIENTES CHAVE E PRECAUÇÕES",
			body1:
				"Formulado com mistura de 5 óleos botânicos prensados a frio (damasco, abacate, semente de framboesa, rosa mosqueta e jojoba) e vitamina E pura pra nutrição contínua.",
			body2:
				"Precauções: Uso externo exclusivamente. Manter fechado e longe de calor extremo pra preservar a viscosidade.",
		},
		shipping: {
			title: "ENVIOS, RETIRADA NO SHOWROOM E FORMAS DE PAGAMENTO",
			item1: "Moto Express CABA: Entregas no mesmo dia pra pedidos confirmados antes das 16:30.",
			item2: "Showroom Palermo: Retirada combinada Segunda a Sábado das 13h às 19h.",
			item3:
				"Financiamento: 3 parcelas sem juros com cartões bancários ou 10% OFF com transferência imediata.",
		},
	},
	bundle: {
		eyebrow: "DUO COMBO RECOMENDADO",
		title: "Combina com: {comboName}",
		body: "A combinação mais icônica: bochechas aveludadas de longa fixação mais lábios brilhantes efeito espelho.",
		savings: "VOCÊ ECONOMIZA {amount} ARS NO PACK",
		step1: "PASSO 1",
		step2: "PASSO 2",
		price: "{price} ARS",
		originalPrice: "{price} ARS",
		installments: "{count} parcelas sem juros de {amount} ARS",
		cta: "ADICIONAR DUO COMPLETO",
	},
	compatible: {
		eyebrow: "CURADORIA COMPATÍVEL",
		title: "Completa tua Rotina Viral",
		cta: "Ver todo o catálogo",
		emptyTitle: "Nenhum produto relacionado por enquanto.",
		emptyBody: "Quando houver produtos vinculados, vão aparecer aqui.",
		tags: {
			bestSeller: "BEST SELLER",
			dewyFinish: "ACABAMENTO DEWY",
			viralSos: "VIRAL SOS",
			lowStock: "ÚLTIMAS UNIDADES",
		},
	},
	reviews: {
		eyebrow: "FOTOS REAIS SEM FILTROS",
		hashtag: "#TRINOGLOW",
		title: "Testado em lábios reais em Buenos Aires",
		body: "Swatches diretos capturados na luz do sol e no nosso Showroom de Palermo Soho pela comunidade trino.",
		verified: "COMPRA VERIFICADA",
		lightCondition: "NA LUZ SOLAR",
		showroomCondition: "NO SHOWROOM",
		unboxingCondition: "UNBOXING ORIGINAL",
		writeReview: "DEIXAR MINHA AVALIAÇÃO E FOTO",
	},
};
