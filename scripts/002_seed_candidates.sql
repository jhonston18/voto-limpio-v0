-- Seed sample candidates for Voto Limpio demo
INSERT INTO public.candidates (full_name, dni, party, position, region, ai_score, ai_analysis_summary, sentiment_score, legal_background, news_sources)
VALUES
  (
    'María Elena Fernández',
    '12345678',
    'Partido Democrático Popular',
    'Presidente',
    'Lima',
    85,
    'Trayectoria política consistente con enfoque en educación y salud pública. Sin investigaciones activas. Declaraciones públicas alineadas con propuestas de campaña.',
    0.72,
    'Sin antecedentes judiciales. Ex ministra de Educación (2018-2020). Declaración jurada de bienes verificada.',
    '[{"title": "Candidata presenta plan de gobierno enfocado en educación", "source": "El Comercio", "url": "https://example.com/1", "date": "2026-01-15"}, {"title": "Fernández lidera encuestas en intención de voto", "source": "RPP", "url": "https://example.com/2", "date": "2026-02-01"}]'
  ),
  (
    'Carlos Alberto Mendoza',
    '23456789',
    'Alianza para el Progreso',
    'Presidente',
    'Arequipa',
    42,
    'Empresario con trayectoria mixta. Investigación fiscal en curso por presuntas irregularidades en contratos públicos. Discurso populista detectado.',
    -0.15,
    'Investigación fiscal activa desde 2024 por presunto lavado de activos. Caso en etapa preliminar.',
    '[{"title": "Fiscalía investiga a candidato por contratos irregulares", "source": "La República", "url": "https://example.com/3", "date": "2026-01-20"}, {"title": "Mendoza niega acusaciones y las califica de persecución política", "source": "Gestión", "url": "https://example.com/4", "date": "2026-01-22"}]'
  ),
  (
    'Rosa Luz Huamán',
    '34567890',
    'Movimiento Ciudadano',
    'Presidente',
    'Cusco',
    78,
    'Activista social con amplia trayectoria en organizaciones civiles. Propuestas claras en medio ambiente y derechos indígenas. Transparencia en financiamiento de campaña.',
    0.65,
    'Sin antecedentes. Lideró movimientos sociales por derechos de comunidades andinas.',
    '[{"title": "Candidata propone nueva constitución ecológica", "source": "Perú21", "url": "https://example.com/5", "date": "2026-02-05"}, {"title": "Huamán recibe apoyo de organizaciones ambientalistas", "source": "El Comercio", "url": "https://example.com/6", "date": "2026-02-10"}]'
  ),
  (
    'Jorge Luis Castillo',
    '45678901',
    'Fuerza Nacional',
    'Presidente',
    'Piura',
    28,
    'Ex militar con discurso autoritario. Múltiples denuncias por declaraciones antidemocráticas. Financiamiento de campaña poco transparente.',
    -0.45,
    'Denuncias archivadas por apología al autoritarismo. Investigación por financiamiento irregular en campaña 2021.',
    '[{"title": "Candidato genera polémica por declaraciones sobre medios", "source": "RPP", "url": "https://example.com/7", "date": "2026-01-25"}, {"title": "JNE observa financiamiento de campaña de Castillo", "source": "La República", "url": "https://example.com/8", "date": "2026-02-08"}]'
  ),
  (
    'Ana Patricia Vargas',
    '56789012',
    'Partido Democrático Popular',
    'Vicepresidente',
    'Lima',
    82,
    'Economista reconocida con experiencia en organismos internacionales. Propuestas técnicas sólidas. Alta transparencia en declaraciones.',
    0.68,
    'Sin antecedentes. Ex funcionaria del BID y Banco Mundial.',
    '[{"title": "Vargas presenta plan económico de reactivación", "source": "Gestión", "url": "https://example.com/9", "date": "2026-02-12"}, {"title": "Economistas respaldan propuestas de candidata", "source": "El Comercio", "url": "https://example.com/10", "date": "2026-02-15"}]'
  ),
  (
    'Pedro Miguel Quispe',
    '67890123',
    'Movimiento Regional Sur',
    'Gobernador Regional',
    'Puno',
    65,
    'Líder regional con gestión mixta en municipalidad. Algunas observaciones de contraloría no graves. Apoyo significativo en zonas rurales.',
    0.35,
    'Observaciones de Contraloría en gestión municipal 2019-2022, sin derivación a fiscalía.',
    '[{"title": "Quispe promete descentralización efectiva", "source": "Los Andes", "url": "https://example.com/11", "date": "2026-01-30"}, {"title": "Candidato regional presenta plan de infraestructura", "source": "RPP", "url": "https://example.com/12", "date": "2026-02-03"}]'
  ),
  (
    'Lucía del Carmen Torres',
    '78901234',
    'Alianza para el Progreso',
    'Congresista',
    'La Libertad',
    55,
    'Abogada con trayectoria en sector privado. Primera incursión en política. Propuestas moderadas, sin historial que evaluar.',
    0.20,
    'Sin antecedentes. Primera candidatura a cargo público.',
    '[{"title": "Nueva candidata busca renovar el Congreso", "source": "La Industria", "url": "https://example.com/13", "date": "2026-02-01"}, {"title": "Torres propone reforma del sistema judicial", "source": "RPP", "url": "https://example.com/14", "date": "2026-02-18"}]'
  ),
  (
    'Roberto Sánchez Díaz',
    '89012345',
    'Fuerza Nacional',
    'Congresista',
    'Lambayeque',
    35,
    'Comerciante con vínculos cuestionados. Investigaciones previas archivadas por prescripción. Discurso contradictorio en temas clave.',
    -0.28,
    'Investigación archivada por prescripción (2019). Denuncias ciudadanas por incumplimiento de promesas en gestión municipal.',
    '[{"title": "Candidato enfrenta cuestionamientos por gestión pasada", "source": "La República", "url": "https://example.com/15", "date": "2026-02-05"}, {"title": "Sánchez responde a críticas con plan anticorrupción", "source": "El Comercio", "url": "https://example.com/16", "date": "2026-02-20"}]'
  )
ON CONFLICT (dni) DO NOTHING;
