import type { ProductoDetalleCopy } from "./producto-detalle-copy";

export const esAR: ProductoDetalleCopy = {
	breadcrumb: {
		label: "Ubicación en el sitio",
		home: "Inicio",
		shop: "Catálogo",
		category: "Labios & Tintas",
	},
	metadata: { restockBadge: "RESTOCK DISPONIBLE", skuPrefix: "SKU:" },
	gallery: {
		altPrefix: "Imagen de",
		thumbnails: {
			pack: "Pack cerrado",
			swatch: "Swatch en piel",
			texture: "Textura y aplicador",
			seal: "Sello de fábrica",
		},
		zoomLabel: "Ampliar imagen",
		socialProof: {
			delivered: "+{count} unidades entregadas este mes en CABA y GBA",
			hashtag: "#TRINOGLOW",
		},
	},
	pills: {
		brandCurated: "{brand} · CURADURÍA MULTIMARCA",
		hotDrop: "HOT DROP #{number}",
		verified: "✓ COMPRA VERIFICADA",
	},
	title: {
		ratingAria: "Calificación: {rating} de 5 estrellas",
		reviewsCount: "{count} reseñas verificadas de clientas",
	},
	price: {
		currency: "ARS",
		discountBadge: "{percent} OFF RESTOCK",
		installments: { label: "{count} CUOTAS SIN INTERÉS", amount: "de {amount} ARS c/u" },
		transferDiscount: { label: "{percent}% OFF EXTRA TRANSFERENCIA", total: "{amount} ARS total" },
	},
	shades: {
		label: "Elegí tu tono:",
		selectedPrefix: "{name}",
		stockImmediate: "INMEDIATO",
		stockLow: "ÚLTIMOS {count}",
		descriptions: {
			chill: "Transparente puro glossy con brillo mojado.",
			pistachio: "Nude semitranslúcido con fondo durazno cálido.",
			sesame: "Malva lechoso translúcido ideal tonos medios.",
			coconut: "Tono mora jugosa translúcida efecto mordido.",
		},
	},
	quantity: { decrease: "Restar unidad", increase: "Sumar unidad" },
	cta: {
		addToBag: "SUMAR A LA BOLSA · {price} ARS",
		wishlist: "Guardar en Favoritos",
		whatsapp: "Asesoría WhatsApp",
		addDuo: "SUMAR DÚO COMPLETO",
		addCompatible: "Agregar a la bolsa",
		writeReview: "DEJAR MI RESEÑA Y FOTO",
	},
	biosecurity: {
		title: "GARANTÍA TRINO. Y ENVÍO PALERMO SOHO",
		body: "Empaque sellado de fábrica con precinto inviolable. Por normas de higiene y bioseguridad, los cosméticos abiertos no admiten cambio ni devolución. Despacho express en moto en CABA comprando antes de las 16:30 hs o retiro en Showroom Palermo Soho (Honduras y Armenia).",
	},
	accordions: {
		whatIs: {
			title: "¿QUÉ ES Y PARA QUIÉN ES?",
			body1:
				"El {productName} es el híbrido viral definitivo: combina el alto brillo translúcido de un gloss con el confort sedoso y nutritivo de un aceite labial, sin dejar sensación pegajosa.",
			body2:
				"Ideal para quienes buscan el efecto glass lips. Fórmula importada en lotes frescos de distribuidor oficial de USA.",
		},
		usage: {
			title: "MODO DE USO Y TIPS DE APLICACIÓN",
			tip1Title: "Look Natural Diario:",
			tip1Body: "Deslizá el aplicador sobre los labios limpios para un brillo jugoso instantáneo.",
			tip2Title: "Overlined Combo Viral:",
			tip2Body:
				"Delineá el contorno con lip pencil marrón suave, esfumá hacia el centro y coroná con Chill para volumen óptico extremo.",
		},
		ingredients: {
			title: "INGREDIENTES CLAVE Y PRECAUCIONES",
			body1:
				"Formulado con mezcla de 5 aceites botánicos prensados en frío (damasco, palta, semilla de frambuesa, rosa mosqueta y jojoba) y vitamina E pura para nutrición continua.",
			body2:
				"Precauciones: Uso externo exclusivamente. Conservar cerrado y alejado de calor extremo para resguardar la viscosidad.",
		},
		shipping: {
			title: "ENVÍOS, RETIRO EN SHOWROOM Y FORMAS DE PAGO",
			item1:
				"Moto Express CABA: Entregas el mismo día para órdenes confirmadas antes de las 16:30 hs.",
			item2: "Showroom Palermo: Retiro coordinado Lunes a Sábados de 13 a 19 hs.",
			item3:
				"Financiación: 3 cuotas sin interés con tarjetas bancarias o 10% OFF con transferencia inmediata.",
		},
	},
	bundle: {
		eyebrow: "DUO COMBO RECOMENDADO",
		title: "Combinalo con: {comboName}",
		body: "La combinación más icónica: mejillas aterciopeladas de larga fijación más labios brillantes efecto espejo.",
		savings: "AHORRÁS {amount} ARS EN EL PACK",
		step1: "PASO 1",
		step2: "PASO 2",
		price: "{price} ARS",
		originalPrice: "{price} ARS",
		installments: "{count} cuotas sin interés de {amount} ARS",
		cta: "SUMAR DÚO COMPLETO",
	},
	compatible: {
		eyebrow: "CURADURÍA COMPATIBLE",
		title: "Completá tu Rutina Viral",
		cta: "Ver todo el catálogo",
		emptyTitle: "No hay productos relacionados por ahora.",
		emptyBody: "Cuando haya productos vinculados, vas a verlos acá.",
		tags: {
			bestSeller: "BEST SELLER",
			dewyFinish: "DEWY FINISH",
			viralSos: "VIRAL SOS",
			lowStock: "ÚLTIMAS UNIDADES",
		},
	},
	reviews: {
		eyebrow: "FOTOS REALES SIN FILTROS",
		hashtag: "#TRINOGLOW",
		title: "Probado en labios reales en Buenos Aires",
		body: "Swatches directos capturados a luz de sol y en nuestro Showroom de Palermo Soho por la comunidad trino.",
		verified: "COMPRA VERIFICADA",
		lightCondition: "EN LUZ SOLAR",
		showroomCondition: "EN SHOWROOM",
		unboxingCondition: "UNBOXING ORIGINAL",
		writeReview: "DEJAR MI RESEÑA Y FOTO",
	},
};
