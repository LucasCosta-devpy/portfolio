/* ============================================================
   i18n.js — idiomas do site: português (original) · inglês (EUA) · espanhol

   Como funciona
   - O texto em português fica no próprio HTML/JS (é a fonte da verdade).
   - Aqui ficam as traduções. Cada linha de ROWS é [português, inglês, espanhol];
     o português precisa ser IDÊNTICO ao texto da página (espaços extras não contam).
   - Texto sem tradução cai de volta para o português. Para listar o que falta,
     troque o idioma e rode  I18N.missing()  no console do navegador.
   - Idioma escolhido fica salvo no navegador. Link direto: index.html?lang=en
   ============================================================ */
(function () {
  'use strict';

  var LANGS = ['pt', 'en', 'es'];
  var HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es' };

  /* ---------------- traduções: [pt, en, es] ---------------- */
  var ROWS = [
    /* ---- documento ---- */
    [`Lucas Costa — Desenvolvedor de Software`, `Lucas Costa — Software Developer`, `Lucas Costa — Desarrollador de Software`],
    [`Portfólio de Lucas dos Santos Costa — desenvolvedor de software especializado em back end, integrações, sistemas orientados a eventos, mensageria e observabilidade (Go + Python). Arquiteturas baseadas em experiência real de produção, anonimizadas por confidencialidade.`,
     `Portfolio of Lucas dos Santos Costa — software developer specializing in back end, integrations, event-driven systems, messaging, and observability (Go + Python). Architectures based on real production experience, anonymized for confidentiality.`,
     `Portafolio de Lucas dos Santos Costa — desarrollador de software especializado en back-end, integraciones, sistemas orientados a eventos, mensajería y observabilidad (Go + Python). Arquitecturas basadas en experiencia real de producción, anonimizadas por confidencialidad.`],
    [`Idioma`, `Language`, `Idioma`],
    [`Alternar tema`, `Toggle theme`, `Cambiar tema`],
    [`Seções da página`, `Page sections`, `Secciones de la página`],
    

    /* ---- navegação ---- */
    [`currículo →`, `resume →`, `currículum →`],
    [`início`, `home`, `inicio`],
    [`sobre`, `about`, `acerca de`],
    [`stack`],
    [`projetos`, `projects`, `proyectos`],
    [`atuação`, `work areas`, `áreas de trabajo`],
    [`método`, `method`, `método`],
    
    [`trajetória`, `career`, `trayectoria`],
    [`contato`, `contact`, `contacto`],

    /* ---- hero ---- */
    
    [`Desenvolvedor Back-End`, `Back-End Developer`, `Desarrollador Back-End`],
    [`Go · Python · integrações`, `Go · Python · integrations`, `Go · Python · integraciones`],
    [`sistemas orientados a eventos`, `event-driven systems`, `sistemas orientados a eventos`],
    [`CI/CD · testes automatizados · releases`, `CI/CD · automated tests · releases`, `CI/CD · pruebas automatizadas · releases`],
    [`back-end é meu foco — full-stack quando precisa`, `back end is my focus — full stack when needed`, `el back-end es mi foco — full-stack cuando hace falta`],
    
    [`Ver projetos ↓`, `View projects ↓`, `Ver proyectos ↓`],
    [`Currículo / PDF`, `Resume / PDF`, `Currículum / PDF`],
    [`Contato`, `Contact`, `Contacto`],
    [`event-driven pipeline · live`],
    [`▲ throughput: milhares de eventos/s`, `▲ throughput: thousands of events/s`, `▲ throughput: miles de eventos/s`],
    [`upload`], [`storage`], [`worker`],
    [`evento`, `event`, `evento`],
    [`metadados`, `metadata`, `metadatos`],
    [`fila`, `queue`, `cola`],
    [`IA`, `AI`, `IA`],
    [`entregas realizadas`, `deliveries completed`, `entregas realizadas`],
    [`anos em produção`, `years in production`, `años en producción`],
    [`stack principal em produção`, `core stack in production`, `stack principal en producción`],
    

    /* ---- sobre ---- */
    [`Back-end que resolve problema de negócio, não só de código.`, `Back-end work that solves business problems, not just code problems.`, `Back-end que resuelve problemas de negocio, no solo de código.`],
    
    
    
    [`função`, `role`, `rol`],
    [`também`, `also`, `también`],
    [`linguagens`, `languages`, `lenguajes`],
    [`dados`, `data`, `datos`],
    [`mensageria`, `messaging`, `mensajería`],
    [`entrega`, `delivery`, `entrega`],
    [`local`, `location`, `ubicación`],
    [`status`],
    [`Back-End Pleno`, `Mid-level Back-End`, `Back-End Pleno`],
    [`Git flow · CI/CD · testes`, `Git flow · CI/CD · tests`, `Git flow · CI/CD · pruebas`],
    [`RS — Brasil`, `RS — Brazil`, `RS — Brasil`],
    

    /* ---- stack ---- */
    [`Ferramentas que uso em produção.`, `Tools I use in production.`, `Herramientas que uso en producción.`],
    [`Selecionadas pela necessidade real dos projetos — não por moda. Use as abas para ir direto ao grupo que interessa.`,
     `Chosen for what the projects actually need — not for trends. Use the tabs to jump straight to the group you care about.`,
     `Elegidas por la necesidad real de los proyectos, no por moda. Usa las pestañas para ir directo al grupo que te interesa.`],
    [`todas`, `all`, `todas`],
    [`bancos & cache`, `databases & cache`, `bases de datos y caché`],
    [`deploy & domínios`, `deploy & domains`, `deploy y dominios`],
    [`cloud & devops`, `cloud & devops`, `cloud y devops`],
    [`entrega & qualidade`, `delivery & quality`, `entrega y calidad`],
    [`observabilidade`, `observability`, `observabilidad`],
    [`BI & IA`, `BI & AI`, `BI e IA`],
    [`mensageria & tempo real`, `messaging & real time`, `mensajería y tiempo real`],
    [`bancos de dados & cache`, `databases & cache`, `bases de datos y caché`],
    [`deploy, hosting & domínios`, `deploy, hosting & domains`, `deploy, hosting y dominios`],
    [`cloud, infra & devops`, `cloud, infra & devops`, `cloud, infra y devops`],
    [`versionamento, qualidade & entrega`, `versioning, quality & delivery`, `versionado, calidad y entrega`],
    [`observabilidade & logs`, `observability & logs`, `observabilidad y logs`],
    [`dados, BI & IA`, `data, BI & AI`, `datos, BI e IA`],
    [`produção`, `production`, `producción`],
    [`avançado`, `advanced`, `avanzado`],
    [`busca`, `search`, `búsqueda`],
    [`cache · sessão · tokens`, `cache · session · tokens`, `caché · sesión · tokens`],
    [`logs · métricas`, `logs · metrics`, `logs · métricas`],
    [`hospedagem`, `hosting`, `alojamiento`],
    [`Filas / Dead-letter`, `Queues / Dead-letter`, `Colas / Dead-letter`],
    [`Microserviços`, `Microservices`, `Microservicios`],
    [`Domínios / DNS`, `Domains / DNS`, `Dominios / DNS`],
    [`Deploy contínuo`, `Continuous deployment`, `Despliegue continuo`],
    [`Testes automatizados`, `Automated tests`, `Pruebas automatizadas`],
    [`Homologação / staging`, `Acceptance / staging`, `Validación / staging`],
    [`Releases versionadas`, `Versioned releases`, `Releases versionadas`],
    [`Alertas proativos`, `Proactive alerts`, `Alertas proactivas`],
    [`Auditoria`, `Auditing`, `Auditoría`],
    [`Reconhecimento facial`, `Facial recognition`, `Reconocimiento facial`],

    /* ---- projetos (seção) ---- */
    [`Sistemas que projetei, escrevi e coloquei em produção.`, `Systems I designed, wrote, and put into production.`, `Sistemas que diseñé, escribí y puse en producción.`],
    
    [`// experiência real · anonimizado · event-driven`, `// real experience · anonymized · event-driven`, `// experiencia real · anonimizado · event-driven`],
    
    
    [`todos`, `all`, `todos`],
    [`dados & BI`, `data & BI`, `datos y BI`],
    [`alertas`, `alerts`, `alertas`],
    [`integração`, `integration`, `integración`],
    [`IA / visão`, `AI / vision`, `IA / visión`],
    [`infra & automação`, `infra & automation`, `infra y automatización`],
    
    [`estágio`, `stage`, `etapa`],
    [`estado final`, `final state`, `estado final`],
    [`detalhes técnicos`, `technical details`, `detalles técnicos`],
    [`ocultar detalhes`, `hide details`, `ocultar detalles`],
    [`capacidade`, `capability`, `capacidad`],

    /* ---- pipeline anonimizado ---- */
    [`entrada · SFTP / API`, `intake · SFTP / API`, `entrada · SFTP / API`],
    [`Recebe imagens de sistemas externos e câmeras. Faz a validação inicial: formato, tamanho e integridade antes de qualquer processamento.`,
     `Receives images from external systems and cameras. Runs the initial validation: format, size, and integrity before any processing.`,
     `Recibe imágenes de sistemas externos y cámaras. Hace la validación inicial: formato, tamaño e integridad antes de cualquier procesamiento.`],
    [`Validação de formato e integridade`, `Format and integrity validation`, `Validación de formato e integridad`],
    [`Recepção via SFTP ou API`, `Intake via SFTP or API`, `Recepción vía SFTP o API`],
    [`Barreira contra payloads inválidos`, `Barrier against invalid payloads`, `Barrera contra payloads inválidos`],
    [`armazenamento seguro`, `secure storage`, `almacenamiento seguro`],
    [`A imagem é persistida em storage de objetos com alta disponibilidade, versionamento e retenção configurável.`,
     `The image is persisted in object storage with high availability, versioning, and configurable retention.`,
     `La imagen se guarda en almacenamiento de objetos con alta disponibilidad, versionado y retención configurable.`],
    [`Armazenamento durável e criptografado`, `Durable, encrypted storage`, `Almacenamiento duradero y cifrado`],
    [`Alta disponibilidade`, `High availability`, `Alta disponibilidad`],
    [`Retenção e versionamento configuráveis`, `Configurable retention and versioning`, `Retención y versionado configurables`],
    [`distribuição de eventos`, `event distribution`, `distribución de eventos`],
    [`Detecta o novo arquivo e gera um evento de criação, entregue de forma confiável e escalável ao processador.`,
     `Detects the new file and emits a creation event, delivered reliably and at scale to the processor.`,
     `Detecta el nuevo archivo y genera un evento de creación, entregado de forma confiable y escalable al procesador.`],
    [`Detecção de novos arquivos`, `New file detection`, `Detección de nuevos archivos`],
    [`Geração de evento de criação`, `Creation event emission`, `Generación de evento de creación`],
    [`Entrega confiável e escalável`, `Reliable, scalable delivery`, `Entrega confiable y escalable`],
    [`processamento (Go)`, `processing (Go)`, `procesamiento (Go)`],
    [`Consome o evento, extrai e enriquece os metadados (nome, data, origem, câmera) e publica a mensagem na fila.`,
     `Consumes the event, extracts and enriches the metadata (name, date, source, camera), and publishes the message to the queue.`,
     `Consume el evento, extrae y enriquece los metadatos (nombre, fecha, origen, cámara) y publica el mensaje en la cola.`],
    [`Extração e enriquecimento de metadados`, `Metadata extraction and enrichment`, `Extracción y enriquecimiento de metadatos`],
    [`Escrito em Go pela performance`, `Written in Go for performance`, `Escrito en Go por el rendimiento`],
    [`Publica mensagem na fila`, `Publishes the message to the queue`, `Publica el mensaje en la cola`],
    [`fila de mensagens`, `message queue`, `cola de mensajes`],
    [`Buffer que desacopla os serviços com entrega garantida — o coração da escala. Mensagens persistidas com retry nativo.`,
     `A buffer that decouples services with guaranteed delivery — the heart of scale. Messages are persisted with native retry.`,
     `Un búfer que desacopla los servicios con entrega garantizada: el corazón de la escala. Mensajes persistidos con reintento nativo.`],
    [`Desacoplamento entre serviços`, `Decoupling between services`, `Desacoplamiento entre servicios`],
    [`Entrega garantida + dead-letter`, `Guaranteed delivery + dead-letter`, `Entrega garantizada + dead-letter`],
    [`Absorve picos de milhares de eventos`, `Absorbs spikes of thousands of events`, `Absorbe picos de miles de eventos`],
    [`consumidores (Go)`, `consumers (Go)`, `consumidores (Go)`],
    [`Workers consomem a fila, baixam a imagem, validam e preparam os dados, enviam para a IA e tratam erros.`,
     `Workers consume the queue, download the image, validate and prepare the data, send it to the AI, and handle errors.`,
     `Los workers consumen la cola, descargan la imagen, validan y preparan los datos, los envían a la IA y manejan los errores.`],
    [`Consumo concorrente da fila`, `Concurrent queue consumption`, `Consumo concurrente de la cola`],
    [`Preparo e envio para o serviço de IA`, `Preparation and delivery to the AI service`, `Preparación y envío al servicio de IA`],
    [`Tratamento de erros e reprocesso`, `Error handling and reprocessing`, `Manejo de errores y reprocesamiento`],
    [`reconhecimento`, `recognition`, `reconocimiento`],
    [`Análise da imagem: reconhecimento facial, de objetos e OCR. Retorna o resultado — que segue para sucesso ou retry.`,
     `Image analysis: facial and object recognition plus OCR. Returns the result, which moves on to success or retry.`,
     `Análisis de la imagen: reconocimiento facial, de objetos y OCR. Devuelve el resultado, que sigue hacia éxito o reintento.`],
    [`Reconhecimento facial / objetos / OCR`, `Facial / object recognition / OCR`, `Reconocimiento facial / de objetos / OCR`],
    
    [`Resultado auditado nos logs`, `Result audited in the logs`, `Resultado auditado en los logs`],
    [`Sucesso`, `Success`, `Éxito`],
    [`resultado · auditoria`, `result · audit`, `resultado · auditoría`],
    
    [`Alerta em tela (WebSocket) + WhatsApp`, `On-screen alert (WebSocket) + WhatsApp`, `Alerta en pantalla (WebSocket) + WhatsApp`],
    [`Logs JSON no Grafana + retenção ClickHouse`, `JSON logs in Grafana + ClickHouse retention`, `Logs JSON en Grafana + retención en ClickHouse`],
    [`Falhas vão para fila de retry / dead-letter`, `Failures go to a retry / dead-letter queue`, `Los fallos van a una cola de reintento / dead-letter`],

    /* ---- cartões de projeto ---- */
    [`plataforma de dados`, `data platform`, `plataforma de datos`],
    [`DataGate — plataforma de dados self-service`, `DataGate — self-service data platform`, `DataGate — plataforma de datos self-service`],
    
    [`Autenticação <b>segregada por domínio de confiança</b>: JWT de aplicação, bearer de IdP e token de recurso com segredos distintos, validados na subida — segredo compartilhado derruba o deploy em vez de virar risco silencioso.`,
     `Authentication <b>segregated by trust domain</b>: application JWT, IdP bearer, and resource token with distinct secrets, validated at startup — a shared secret fails the deploy instead of becoming a silent risk.`,
     `Autenticación <b>segregada por dominio de confianza</b>: JWT de aplicación, bearer de IdP y token de recurso con secretos distintos, validados al arrancar; un secreto compartido hace fallar el deploy en vez de convertirse en un riesgo silencioso.`],
    
    
    [`Borda endurecida: <b>CORS fail-closed</b>, rate limit por IP com proxies confiáveis declarados, auditoria de acesso e telemetria própria.`,
     `Hardened edge: <b>fail-closed CORS</b>, per-IP rate limiting with declared trusted proxies, access auditing, and its own telemetry.`,
     `Borde endurecido: <b>CORS fail-closed</b>, rate limit por IP con proxies de confianza declarados, auditoría de acceso y telemetría propia.`],
    [`Painel administrativo embarcado, pipeline de CI e deploy versionado em Docker Compose.`,
     `Embedded admin panel, CI pipeline, and versioned deploy with Docker Compose.`,
     `Panel administrativo integrado, pipeline de CI y deploy versionado en Docker Compose.`],
    [`IA / visão computacional`, `AI / computer vision`, `IA / visión por computador`],
    [`escala horizontal`, `horizontal scaling`, `escalado horizontal`],
    [`FaceBridge — ingestão de imagens em tempo real`, `FaceBridge — real-time image ingestion`, `FaceBridge — ingesta de imágenes en tiempo real`],
    [`Consumidor Go · fila → object storage → API facial`, `Go consumer · queue → object storage → facial API`, `Consumidor Go · cola → object storage → API facial`],
    [`Ponte entre a fila de capturas, o object storage e a API de reconhecimento facial. Lê o caminho da imagem publicado na fila, baixa a captura do bucket, valida o arquivo, entrega ao facial e só remove o objeto quando o processamento conclui com sucesso. Roda em N réplicas processando milhares de imagens em paralelo.`,
     `A bridge between the capture queue, object storage, and the facial recognition API. It reads the image path published to the queue, downloads the capture from the bucket, validates the file, hands it to the facial engine, and only deletes the object once processing completes successfully. Runs in N replicas processing thousands of images in parallel.`,
     `Puente entre la cola de capturas, el object storage y la API de reconocimiento facial. Lee la ruta de la imagen publicada en la cola, descarga la captura del bucket, valida el archivo, la entrega al motor facial y solo elimina el objeto cuando el procesamiento termina con éxito. Corre en N réplicas procesando miles de imágenes en paralelo.`],
    [`Topologia de filas com <b>retry por TTL, reprocessamento manual e dead-letter</b>: erro definitivo sai da fila, erro temporário volta sozinho. Um arquivo ruim nunca trava o consumo.`,
     `Queue topology with <b>TTL-based retry, manual reprocessing, and dead-letter</b>: a permanent error leaves the queue, a temporary one comes back on its own. A bad file never blocks consumption.`,
     `Topología de colas con <b>reintento por TTL, reprocesamiento manual y dead-letter</b>: un error definitivo sale de la cola, uno temporal vuelve solo. Un archivo malo nunca bloquea el consumo.`],
    
    [`<b>Sessão facial única compartilhada</b> entre todas as réplicas: sem isso, cada container fazia o próprio login e estourava o limite de tokens da API.`,
     `<b>A single shared facial session</b> across all replicas: without it, each container did its own login and blew past the API token limit.`,
     `<b>Sesión facial única compartida</b> entre todas las réplicas: sin esto, cada contenedor hacía su propio login y superaba el límite de tokens de la API.`],
    [`Circuit breaker nas chamadas externas, cache Redis de câmeras e timeout por mensagem com rota própria de reprocesso.`,
     `Circuit breaker on external calls, Redis camera cache, and a per-message timeout with its own reprocessing route.`,
     `Circuit breaker en las llamadas externas, caché Redis de cámaras y timeout por mensaje con ruta propia de reprocesamiento.`],
    [`Logs JSON rotativos como fonte única das métricas no Grafana — sem instrumentação paralela para manter.`,
     `Rotating JSON logs as the single source of Grafana metrics — no parallel instrumentation to maintain.`,
     `Logs JSON rotativos como única fuente de las métricas en Grafana, sin instrumentación paralela que mantener.`],
    [`controle de acesso · setor público`, `access control · public sector`, `control de acceso · sector público`],
    [`3 serviços`, `3 services`, `3 servicios`],
    [`FaceGuard — controle de acesso por reconhecimento facial`, `FaceGuard — access control by facial recognition`, `FaceGuard — control de acceso por reconocimiento facial`],
    
    
    [`<b>Ingestão</b> — consumer de fila em nuvem disparado por evento de storage: concorrência configurável por réplica, visibility timeout calculado para o lote e comando de <i>replay</i> que relê o storage por prefixo e período para recuperar o que caiu na fila morta.`,
     `<b>Ingestion</b> — a cloud queue consumer triggered by a storage event: per-replica configurable concurrency, a visibility timeout calculated for the batch, and a <i>replay</i> command that re-reads storage by prefix and period to recover whatever landed in the dead-letter queue.`,
     `<b>Ingesta</b>: consumer de cola en la nube disparado por un evento de storage, con concurrencia configurable por réplica, visibility timeout calculado para el lote y un comando de <i>replay</i> que relee el storage por prefijo y período para recuperar lo que cayó en la cola de mensajes fallidos.`],
    
    [`<b>Devolução</b> — webhook que recebe os reconhecimentos da plataforma facial, descarta o que não é match e entrega ao sistema de gestão com token OAuth2 cacheado em Redis; falha transitória vai para retry com atraso, falha de validação vai direto para a fila morta.`,
     `<b>Return</b> — a webhook that receives recognitions from the facial platform, discards anything that is not a match, and delivers to the management system with an OAuth2 token cached in Redis; a transient failure goes to a delayed retry, a validation failure goes straight to the dead-letter queue.`,
     `<b>Devolución</b>: webhook que recibe los reconocimientos de la plataforma facial, descarta lo que no es un match y los entrega al sistema de gestión con un token OAuth2 cacheado en Redis; un fallo transitorio va a reintento con retraso y un fallo de validación va directo a la cola de mensajes fallidos.`],
    [`Escala por composição: vazão total = réplicas × concorrência, ajustada por variável de ambiente sem tocar no código.`,
     `Scaling by composition: total throughput = replicas × concurrency, tuned through an environment variable without touching the code.`,
     `Escala por composición: caudal total = réplicas × concurrencia, ajustado con una variable de entorno sin tocar el código.`],
    [`coletores & BI`, `collectors & BI`, `recolectores y BI`],
    [`reescrita Python → Go`, `Python → Go rewrite`, `reescritura Python → Go`],
    [`VisionSync — coletores de vigilância para BI`, `VisionSync — surveillance collectors for BI`, `VisionSync — recolectores de videovigilancia para BI`],
    [`Jobs em lote · APIs de videomonitoramento e facial → MySQL`, `Batch jobs · video-monitoring and facial APIs → MySQL`, `Jobs por lotes · APIs de videomonitoreo y facial → MySQL`],
    
    [`<b>Disciplina de sessão</b>: uma sessão por execução, identificada por UUID derivado do nome do projeto, sessões órfãs podadas na inicialização e encerramento garantido no shutdown. Resolveu o acúmulo de sessões anônimas no servidor facial.`,
     `<b>Session discipline</b>: one session per run, identified by a UUID derived from the project name, orphaned sessions pruned at startup, and guaranteed closure on shutdown. It fixed the buildup of anonymous sessions on the facial server.`,
     `<b>Disciplina de sesión</b>: una sesión por ejecución, identificada por un UUID derivado del nombre del proyecto, sesiones huérfanas depuradas al iniciar y cierre garantizado en el shutdown. Resolvió la acumulación de sesiones anónimas en el servidor facial.`],
    [`<b>Configuração incompleta agora falha cedo</b>: a versão anterior autenticava com credencial vazia, recebia 401 e encerrava com código 0 — cron e orquestrador viam sucesso. Hoje a validação lista todos os problemas no boot e sai com código diferente de zero.`,
     `<b>Incomplete configuration now fails fast</b>: the previous version authenticated with an empty credential, got a 401, and exited with code 0 — cron and the orchestrator saw success. Today validation lists every problem at boot and exits with a non-zero code.`,
     `<b>La configuración incompleta ahora falla pronto</b>: la versión anterior se autenticaba con una credencial vacía, recibía un 401 y terminaba con código 0, por lo que cron y el orquestador veían éxito. Hoy la validación lista todos los problemas al arrancar y sale con un código distinto de cero.`],
    [`Token redigido em todo o pipeline de log e cache de token compartilhado entre execuções.`,
     `Token redacted across the whole logging pipeline, and a token cache shared between runs.`,
     `Token ofuscado en todo el pipeline de logs y caché de token compartida entre ejecuciones.`],
    
    [`APIs de VMS`, `VMS APIs`, `APIs de VMS`],
    [`APIs de reconhecimento facial`, `Facial recognition APIs`, `APIs de reconocimiento facial`],
    [`Fila em nuvem`, `Cloud queue`, `Cola en la nube`],
    [`orquestração de alertas`, `alert orchestration`, `orquestación de alertas`],
    [`envio bulk`, `bulk sending`, `envío masivo`],
    [`AlertMail — relatórios de alerta por e-mail`, `AlertMail — alert reports by email`, `AlertMail — informes de alertas por correo`],
    
    
    
    
    
    
    [`Logger JSON estruturado com rotação própria por tamanho e fuso de São Paulo fixado.`,
     `Structured JSON logger with its own size-based rotation and a fixed São Paulo time zone.`,
     `Logger JSON estructurado con rotación propia por tamaño y zona horaria de São Paulo fija.`],
    [`Templates HTML`, `HTML templates`, `Plantillas HTML`],
    [`infra & automação`, `infra & automation`, `infra y automatización`],
    
    [`API REST Go · execução única garantida por imagem`, `Go REST API · single execution guaranteed per image`, `API REST Go · ejecución única garantizada por imagen`],
    
    [`<b>Controle de instância única por imagem</b>: execução sobreposta é a causa clássica de um job de backup corromper o próprio resultado — aqui ela é impossível por construção.`,
     `<b>Single-instance control per image</b>: overlapping runs are the classic reason a backup job corrupts its own output — here they are impossible by construction.`,
     `<b>Control de instancia única por imagen</b>: la ejecución superpuesta es la causa clásica de que un job de backup corrompa su propio resultado; aquí es imposible por construcción.`],
    
    
    [`Acompanhamento do status dos containers em execução, health check e graceful shutdown.`,
     `Status tracking of running containers, health check, and graceful shutdown.`,
     `Seguimiento del estado de los contenedores en ejecución, health check y graceful shutdown.`],
    [`multicanal`, `multichannel`, `multicanal`],
    [`AlertHub — central de alertas multicanal`, `AlertHub — multichannel alert hub`, `AlertHub — central de alertas multicanal`],
    [`Plataforma onde se cadastra acesso de WhatsApp, e-mail e Telegram e se gera um endpoint. Esse endpoint é reutilizado em qualquer integração para disparar alertas de forma segura e rápida.`,
     `A platform where you register WhatsApp, email, and Telegram access and generate an endpoint. That endpoint is reused in any integration to trigger alerts securely and quickly.`,
     `Plataforma donde se registra el acceso de WhatsApp, correo y Telegram y se genera un endpoint. Ese endpoint se reutiliza en cualquier integración para disparar alertas de forma segura y rápida.`],
    [`auditoria`, `auditing`, `auditoría`],
    [`TraceOps — observabilidade fim a fim`, `TraceOps — end-to-end observability`, `TraceOps — observabilidad de extremo a extremo`],
    
    [`integrações`, `integrations`, `integraciones`],
    [`+200 entregues`, `+200 delivered`, `+200 entregados`],
    
    [`Mais de 50 integrações entregues, do micro ao macro: APIs externas, web scraping, mensageria e sincronização de bancos. Foco em relatórios web seguros e otimizados que automatizam o dia a dia.`,
     `More than 50 integrations delivered, from micro to macro: external APIs, web scraping, messaging, and database synchronization. Focused on secure, optimized web reports that automate daily work.`,
     `Más de 50 integraciones entregadas, de lo micro a lo macro: APIs externas, web scraping, mensajería y sincronización de bases de datos. Foco en reportes web seguros y optimizados que automatizan el día a día.`],
    [`EdgeLink — micro apps locais e hardware`, `EdgeLink — local micro apps and hardware`, `EdgeLink — micro apps locales y hardware`],
    

    /* ---- atuação ---- */
    [`Frentes de trabalho, do produto à sustentação.`, `Areas of work, from product to support.`, `Frentes de trabajo, del producto al soporte.`],
    
    [`Participação no desenvolvimento das três versões da plataforma.`, `Took part in developing all three versions of the platform.`, `Participación en el desarrollo de las tres versiones de la plataforma.`],
    [`<b>3</b> versões`, `<b>3</b> versions`, `<b>3</b> versiones`],
    
    [`<b>9</b> aplicações`, `<b>9</b> applications`, `<b>9</b> aplicaciones`],
    
    
    [`<b>3</b> aplicações`, `<b>3</b> applications`, `<b>3</b> aplicaciones`],
    [`<b>2</b> integradores de faces`, `<b>2</b> face integrators`, `<b>2</b> integradores de rostros`],
    [`SFTP`],
    [`Motor facial`, `Facial engine`, `Motor facial`],
    [`Orquestrador de alertas`, `Alert orchestrator`, `Orquestador de alertas`],
    [`Desenvolvimento e evolução do orquestrador, integrando os fluxos de processamento e a comunicação entre serviços.`,
     `Development and evolution of the orchestrator, tying together processing flows and service-to-service communication.`,
     `Desarrollo y evolución del orquestador, integrando los flujos de procesamiento y la comunicación entre servicios.`],
    [`Fluxos de processamento`, `Processing flows`, `Flujos de procesamiento`],
    [`Comunicação entre serviços`, `Service-to-service communication`, `Comunicación entre servicios`],
    [`Integrações externas e institucionais`, `External and institutional integrations`, `Integraciones externas e institucionales`],
    
    
    [`<b>5</b> frentes de integração`, `<b>5</b> integration tracks`, `<b>5</b> frentes de integración`],
    [`Endpoints entre sistemas`, `Endpoints between systems`, `Endpoints entre sistemas`],
    [`Plataforma e infraestrutura de dados`, `Data platform and infrastructure`, `Plataforma e infraestructura de datos`],
    [`Banco de dados e integrador de dados para um órgão estadual, e plataforma de cadastro desenvolvida em dupla.`,
     `A database and a data integrator for a state agency, and a registration platform built as a pair.`,
     `Base de datos e integrador de datos para un organismo estatal, y plataforma de registro desarrollada en pareja.`],
    [`<b>3</b> entregas`, `<b>3</b> deliverables`, `<b>3</b> entregas`],
    [`Plataforma de cadastro`, `Registration platform`, `Plataforma de registro`],
    [`Banco de dados`, `Database`, `Base de datos`],
    [`Integrador de dados`, `Data integrator`, `Integrador de datos`],
    [`Dashboards e monitoramento`, `Dashboards and monitoring`, `Dashboards y monitoreo`],
    
    [`<b>2</b> soluções de monitoramento`, `<b>2</b> monitoring solutions`, `<b>2</b> soluciones de monitoreo`],
    [`Dashboards dos <b>9</b> projetos Data`, `Dashboards for the <b>9</b> Data projects`, `Dashboards de los <b>9</b> proyectos Data`],
    [`Provas de conceito`, `Proofs of concept`, `Pruebas de concepto`],
    [`Protótipos para validar a ideia antes de investir, alguns evoluídos para produção.`, `Prototypes to validate the idea before investing, some of which evolved into production.`, `Prototipos para validar la idea antes de invertir; algunos evolucionaron a producción.`],
    [`<b>4</b> provas de conceito`, `<b>4</b> proofs of concept`, `<b>4</b> pruebas de concepto`],
    
    [`Tempo real com SSE`, `Real time with SSE`, `Tiempo real con SSE`],
    [`Automações e integrações internas`, `Internal automations and integrations`, `Automatizaciones e integraciones internas`],
    [`Rotinas operacionais automatizadas e ferramentas para o time.`, `Automated operational routines and tools for the team.`, `Rutinas operativas automatizadas y herramientas para el equipo.`],
    [`Envio automático de e-mails`, `Automatic email sending`, `Envío automático de correos`],
    [`Integrações entre sistemas internos`, `Integrations between internal systems`, `Integraciones entre sistemas internos`],
    [`Automação de rotinas`, `Routine automation`, `Automatización de rutinas`],
    [`App interna de chamados para o Suporte`, `Internal ticketing app for Support`, `App interna de tickets para Soporte`],
    [`Sustentação e evolução`, `Support and evolution`, `Soporte y evolución`],
    [`contínuo`, `ongoing`, `continuo`],
    [`Correção, investigação e manutenção das aplicações em produção, com foco em confiabilidade e continuidade operacional.`,
     `Fixing, investigating, and maintaining production applications, focused on reliability and operational continuity.`,
     `Corrección, investigación y mantenimiento de las aplicaciones en producción, con foco en confiabilidad y continuidad operativa.`],
    [`Correção de erros`, `Bug fixing`, `Corrección de errores`],
    [`Investigação de problemas técnicos`, `Technical troubleshooting`, `Investigación de problemas técnicos`],
    [`Manutenção em produção`, `Production maintenance`, `Mantenimiento en producción`],
    [`Tratamento de falhas`, `Failure handling`, `Manejo de fallos`],
    [`Melhorias de confiabilidade`, `Reliability improvements`, `Mejoras de confiabilidad`],

    /* ---- método ---- */
    [`Como eu entrego: do commit à produção, sem atalho.`, `How I deliver: from commit to production, no shortcuts.`, `Cómo entrego: del commit a producción, sin atajos.`],
    [`Boas práticas que levo de projetos pequenos a plataformas completas: ambientes separados, pipelines automatizados, testes a cada mudança e comunicação sem surpresa.`,
     `Practices I bring from small projects to full platforms: separate environments, automated pipelines, tests on every change, and communication with no surprises.`,
     `Buenas prácticas que llevo de proyectos pequeños a plataformas completas: entornos separados, pipelines automatizados, pruebas en cada cambio y comunicación sin sorpresas.`],
    [`// fluxo de git · homologação antes de produção`, `// git workflow · acceptance before production`, `// flujo de git · validación antes de producción`],
    [`Caminho do código`, `The path of the code`, `El camino del código`],
    [`Cada mudança nasce em uma feature branch e entra em <b>develop</b> por <b>Pull Request</b>, com revisão e CI. A versão candidata é homologada e aprovada em <b>staging</b>, e o <b>mesmo artefato</b> segue para produção com tag de release. Correções urgentes seguem por <b>hotfix</b>.`,
     `Every change starts on a feature branch and enters <b>develop</b> through a <b>Pull Request</b>, with review and CI. The release candidate is accepted and approved in <b>staging</b>, and the <b>same artifact</b> goes to production with a release tag. Urgent fixes go through a <b>hotfix</b>.`,
     `Cada cambio nace en una feature branch y entra en <b>develop</b> mediante un <b>Pull Request</b>, con revisión y CI. La versión candidata se valida y aprueba en <b>staging</b>, y el <b>mismo artefacto</b> pasa a producción con una tag de release. Las correcciones urgentes siguen por <b>hotfix</b>.`],
    [`Caminho do código: feature, Pull Request, develop, staging, release, produção e hotfix`,
     `Code path: feature, Pull Request, develop, staging, release, production, and hotfix`,
     `Camino del código: feature, Pull Request, develop, staging, release, producción y hotfix`],
    [`Branches de feature entram em develop por Pull Request, com revisão e CI. De develop sai uma versão candidata para staging, onde há homologação e aprovação do responsável. Aprovada, a versão é promovida a main como o mesmo artefato, recebe uma tag de release e segue para produção pelo pipeline de deploy. Uma correção urgente parte da versão estável em uma branch hotfix, gera nova tag e volta para develop.`,
     `Feature branches enter develop through a Pull Request, with review and CI. From develop, a release candidate goes to staging, where acceptance testing and approval by the owner take place. Once approved, the version is promoted to main as the same artifact, gets a release tag, and goes to production through the deploy pipeline. An urgent fix starts from the stable version on a hotfix branch, produces a new tag, and flows back into develop.`,
     `Las ramas de feature entran en develop mediante Pull Request, con revisión y CI. Desde develop sale una versión candidata hacia staging, donde hay validación y aprobación del responsable. Una vez aprobada, la versión se promueve a main como el mismo artefacto, recibe una tag de release y pasa a producción por el pipeline de deploy. Una corrección urgente parte de la versión estable en una rama hotfix, genera una nueva tag y vuelve a develop.`],
    [`homologação`, `acceptance`, `validación`],
    [`PR + CI ✓`],
    [`✓ aprovação`, `✓ approval`, `✓ aprobación`],
    [`mesmo artefato`, `same artifact`, `mismo artefacto`],
    [`tag vX.Y.Z`],
    [`deploy`],
    [`correção urgente`, `urgent fix`, `corrección urgente`],
    [`nova tag`, `new tag`, `nueva tag`],
    [`volta para develop`, `merged back to develop`, `vuelve a develop`],
    [`tempo →`, `time →`, `tiempo →`],
    [`// deslize para ver o fluxo completo →`, `// swipe to see the full flow →`, `// desliza para ver el flujo completo →`],
    [`desenvolvimento isolado`, `isolated development`, `desarrollo aislado`],
    [`Implementação e testes locais em uma branch curta, com escopo claro.`, `Implementation and local tests on a short-lived branch with a clear scope.`, `Implementación y pruebas locales en una rama corta, con alcance claro.`],
    [`revisão e CI`, `review and CI`, `revisión y CI`],
    [`Revisão de código, análise estática e testes automatizados antes do merge.`, `Code review, static analysis, and automated tests before the merge.`, `Revisión de código, análisis estático y pruebas automatizadas antes del merge.`],
    [`homologação e aprovação`, `acceptance and approval`, `validación y aprobación`],
    [`Deploy automatizado e testes de integração. Validação funcional e aprovação do responsável antes de seguir.`,
     `Automated deploy and integration tests. Functional validation and sign-off by the owner before moving on.`,
     `Deploy automatizado y pruebas de integración. Validación funcional y aprobación del responsable antes de continuar.`],
    [`versão imutável`, `immutable version`, `versión inmutable`],
    [`Tag no commit liberado. O mesmo artefato homologado, uma imagem Docker versionada, é promovido sem recompilar.`,
     `Tag on the released commit. The same accepted artifact, a versioned Docker image, is promoted without rebuilding.`,
     `Tag en el commit liberado. El mismo artefacto validado, una imagen Docker versionada, se promueve sin recompilar.`],
    [`deploy e retorno`, `deploy and rollback`, `deploy y vuelta atrás`],
    [`Deploy automatizado, verificação pós-deploy e monitoramento, com rollback para a versão anterior.`,
     `Automated deploy, post-deploy checks, and monitoring, with rollback to the previous version.`,
     `Deploy automatizado, verificación posdeploy y monitoreo, con rollback a la versión anterior.`],
    [`Parte da versão estável: correção, testes e nova release. Volta para develop para não divergir.`,
     `Starts from the stable version: fix, tests, and a new release. Merged back into develop to avoid divergence.`,
     `Parte de la versión estable: corrección, pruebas y nueva release. Vuelve a develop para no divergir.`],
    [`// o fluxo se adapta ao projeto: com homologação formal, Git flow simplificado; com CI forte e releases frequentes, trunk-based com branches curtas.`,
     `// the flow adapts to the project: with formal acceptance testing, simplified Git flow; with strong CI and frequent releases, trunk-based with short-lived branches.`,
     `// el flujo se adapta al proyecto: con validación formal, Git flow simplificado; con CI sólido y releases frecuentes, trunk-based con ramas cortas.`],
    [`práticas no dia a dia`, `day-to-day practices`, `prácticas del día a día`],
    [`Pipelines automatizados`, `Automated pipelines`, `Pipelines automatizados`],
    [`<b>Build, testes e empacotamento</b> em Docker a cada Pull Request.`, `<b>Build, tests, and Docker packaging</b> on every Pull Request.`, `<b>Build, pruebas y empaquetado</b> en Docker en cada Pull Request.`],
    [`<b>Mesmo artefato</b> promovido da homologação à produção, sem recompilar.`, `<b>Same artifact</b> promoted from acceptance to production, without rebuilding.`, `<b>Mismo artefacto</b> promovido de validación a producción, sin recompilar.`],
    [`Release por tag versionada e deploy automatizado.`, `Releases by versioned tag and automated deploy.`, `Release por tag versionada y deploy automatizado.`],
    [`Testes e análise estática no Pull Request; testes de integração em homologação.`, `Tests and static analysis on the Pull Request; integration tests in acceptance.`, `Pruebas y análisis estático en el Pull Request; pruebas de integración en validación.`],
    [`<b>Falha cedo</b>: configuração inválida derruba o boot, não a produção.`, `<b>Fail fast</b>: an invalid configuration breaks the boot, not production.`, `<b>Falla pronto</b>: una configuración inválida rompe el arranque, no la producción.`],
    
    [`Gestão de projetos, do pequeno ao grande`, `Project management, from small to large`, `Gestión de proyectos, de lo pequeño a lo grande`],
    
    [`Escopo dividido em entregas incrementais.`, `Scope split into incremental deliveries.`, `Alcance dividido en entregas incrementales.`],
    [`Acompanhamento do desenvolvimento à sustentação.`, `Follow-through from development to support.`, `Seguimiento del desarrollo al soporte.`],
    [`Comunicação proativa e transparente`, `Proactive, transparent communication`, `Comunicación proactiva y transparente`],
    [`Status, riscos e prazos avisados <b>antes de virarem problema</b>.`, `Status, risks, and deadlines flagged <b>before they become problems</b>.`, `Estado, riesgos y plazos avisados <b>antes de que se conviertan en problema</b>.`],
    [`Reuniões técnicas para alinhar requisitos e esclarecer dúvidas.`, `Technical meetings to align on requirements and answer questions.`, `Reuniones técnicas para alinear requisitos y aclarar dudas.`],
    
    [`Colaboração técnica`, `Technical collaboration`, `Colaboración técnica`],
    [`Apoio técnico aos demais desenvolvedores.`, `Technical support for fellow developers.`, `Apoyo técnico a los demás desarrolladores.`],
    [`Análise conjunta de problemas e integração entre sistemas.`, `Joint problem analysis and system integration.`, `Análisis conjunto de problemas e integración entre sistemas.`],
    [`Evolução das práticas de Git e de versionamento.`, `Evolving Git and versioning practices.`, `Evolución de las prácticas de Git y de versionado.`],
    [`Confiabilidade em produção`, `Production reliability`, `Confiabilidad en producción`],
    [`<b>Retry, dead-letter e circuit breaker</b> nas integrações.`, `<b>Retry, dead-letter, and circuit breaker</b> on integrations.`, `<b>Retry, dead-letter y circuit breaker</b> en las integraciones.`],
    [`Logs JSON e alertas proativos no Grafana.`, `JSON logs and proactive alerts in Grafana.`, `Logs JSON y alertas proactivas en Grafana.`],
    [`Monitoramento pós-deploy e rollback para a versão anterior.`, `Post-deploy monitoring and rollback to the previous version.`, `Monitoreo posdeploy y rollback a la versión anterior.`],

    
    [`Entregas para o setor público e privado.`, `Deliveries for the public and private sectors.`, `Entregas para el sector público y privado.`],
    [`Sistemas de missão crítica, com requisitos reais de segurança, escala e disponibilidade.`, `Mission-critical systems with real security, scale, and availability requirements.`, `Sistemas de misión crítica, con requisitos reales de seguridad, escala y disponibilidad.`],
    
    [`setor público federal`, `federal public sector`, `sector público federal`],
    
    [`segurança pública`, `public safety`, `seguridad pública`],
     
    [`TI do Estado do RS`, `IT agency of the State of RS`, `TI del Estado de RS`],
    [`educação — RS`, `education — RS`, `educación — RS`],
    [`Setor privado`, `Private sector`, `Sector privado`],
    
    

    /* ---- trajetória ---- */
    [`Do estágio à responsabilidade técnica por entregas críticas.`, `From intern to technical responsibility for critical deliveries.`, `De pasante a la responsabilidad técnica de entregas críticas.`],
    [`mar 2024 — atual`, `Mar 2024 — present`, `mar 2024 — actual`],
    [`Desenvolvedor Back-End Pleno`, `Mid-level Back-End Developer`, `Desarrollador Back-End Pleno`],
    [`DGT Tecnologia · Estância Velha, RS`],
    
    [`mai 2023 — mar 2024`, `May 2023 — Mar 2024`, `may 2023 — mar 2024`],
    [`Analista de Desenvolvimento de Sistema Pleno`, `Mid-level Systems Development Analyst`, `Analista de Desarrollo de Sistemas Pleno`],
    [`Integrações de API, automação de dados e tarefas, containerização com Docker/Portainer, filas de mensagens e arquitetura de banco de dados.`,
     `API integrations, data and task automation, containerization with Docker/Portainer, message queues, and database architecture.`,
     `Integraciones de API, automatización de datos y tareas, contenerización con Docker/Portainer, colas de mensajes y arquitectura de bases de datos.`],
    [`out 2022 — mai 2023`, `Oct 2022 — May 2023`, `oct 2022 — may 2023`],
    [`Analista de Sistema Júnior`, `Junior Systems Analyst`, `Analista de Sistemas Junior`],
    [`Desenvolvimento, documentação técnica, automação de processos, integração de sistemas (APIs) e suporte à equipe de implantação.`,
     `Development, technical documentation, process automation, systems integration (APIs), and support for the deployment team.`,
     `Desarrollo, documentación técnica, automatización de procesos, integración de sistemas (APIs) y soporte al equipo de implantación.`],
    [`out 2021 — mai 2022`, `Oct 2021 — May 2022`, `oct 2021 — may 2022`],
    [`Estágio — Programação CNC / Data Science`, `Internship — CNC Programming / Data Science`, `Pasantía — Programación CNC / Data Science`],
    [`TK Elevator · Guaíba, RS`],
    [`Automação de tarefas (Python, VBA, SAP, Power BI), gestão de bancos de dados e processos automatizados de alto nível (microsserviços).`,
     `Task automation (Python, VBA, SAP, Power BI), database management, and high-level automated processes (microservices).`,
     `Automatización de tareas (Python, VBA, SAP, Power BI), gestión de bases de datos y procesos automatizados de alto nivel (microservicios).`],

    /* ---- contato + rodapé ---- */
    [`Vamos construir algo que escala.`, `Let's build something that scales.`, `Construyamos algo que escale.`],
    [`Precisa integrar sistemas, processar dados em tempo real ou tirar uma ideia do papel? Me chama.`,
     `Need to integrate systems, process data in real time, or turn an idea into reality? Get in touch.`,
     `¿Necesitas integrar sistemas, procesar datos en tiempo real o sacar una idea del papel? Escríbeme.`],
    [`e-mail`, `email`, `correo`],
    [`WhatsApp`], [`LinkedIn`],
    [`Currículo (PDF)`, `Resume (PDF)`, `Currículum (PDF)`],
    [`Lucas dos Santos Costa · Desenvolvedor Back-End`, `Lucas dos Santos Costa · Back-End Developer`, `Lucas dos Santos Costa · Desarrollador Back-End`],
    [`construído em HTML + CSS · sem dependências ·`, `built with HTML + CSS · no dependencies ·`, `construido con HTML + CSS · sin dependencias ·`],

    /* ---- APIs de terceiros, DB2, EventPulse / EventControl ---- */
    [`APIs`], [`IBM DB2`], [`Zabbix API`],    [`API de placas`, `License plate API`, `API de placas`],
    [`APIs de terceiros`, `Third-party APIs`, `APIs de terceros`],
    [`monitoramento em tempo real`, `real-time monitoring`, `monitoreo en tiempo real`],
    
    [`EventPulse — contagem de eventos em tempo real`, `EventPulse — real-time event counting`, `EventPulse — conteo de eventos en tiempo real`],
    [`Alta concorrência · eventos → tabela de contagem`, `High concurrency · events → counter table`, `Alta concurrencia · eventos → tabla de conteo`],
    [`Aplicação de monitoramento que recebe um fluxo contínuo de eventos, calcula a contagem e armazena o resultado em uma tabela de contagem.`,
     `A monitoring application that receives a continuous stream of events, computes the count, and stores the result in a counter table.`,
     `Aplicación de monitoreo que recibe un flujo continuo de eventos, calcula el conteo y almacena el resultado en una tabla de conteo.`],
    
    
    [`Contagem calculada em tempo real e gravada em uma <b>tabela de contagem</b> dedicada.`, `Count computed in real time and written to a dedicated <b>counter table</b>.`, `Conteo calculado en tiempo real y guardado en una <b>tabla de conteo</b> dedicada.`],
    [`Eventos em tempo real`, `Real-time events`, `Eventos en tiempo real`],
    [`Alta concorrência`, `High concurrency`, `Alta concurrencia`],
    [`Tabela de contagem`, `Counter table`, `Tabla de conteo`],
    [`infraestrutura & eventos`, `infrastructure & events`, `infraestructura y eventos`],
    [`infra completa`, `full infrastructure`, `infra completa`],
    [`EventControl — controle de eventos e infraestrutura`, `EventControl — event control and infrastructure`, `EventControl — control de eventos e infraestructura`],
    [`Aplicação para controle de milhares de eventos, entregue junto com toda a infraestrutura de suporte, criada para sustentá-la.`,
     `An application to control thousands of events, delivered together with all the supporting infrastructure built to sustain it.`,
     `Aplicación para controlar miles de eventos, entregada junto con toda la infraestructura de soporte creada para sostenerla.`],
    [`Infraestrutura`, `Infrastructure`, `Infraestructura`],
    
    [`Zabbix`],  

    /* =============== currículo (curriculo.html) =============== */
    [`Currículo — Lucas dos Santos Costa`, `Resume — Lucas dos Santos Costa`, `Currículum — Lucas dos Santos Costa`],
    [`Currículo profissional de Lucas dos Santos Costa — Desenvolvedor Back-End (Go · Python).`, `Professional resume of Lucas dos Santos Costa — Back-End Developer (Go · Python).`, `Currículum profesional de Lucas dos Santos Costa — Desarrollador Back-End (Go · Python).`],
    [`← portfólio`, `← portfolio`, `← portafolio`],
    [`Entrega com <b>Git flow</b>, <b>pipelines CI/CD</b>, <b>testes automatizados</b> e homologação.`,
     `Delivery with <b>Git flow</b>, <b>CI/CD pipelines</b>, <b>automated tests</b>, and acceptance.`,
     `Entrega con <b>Git flow</b>, <b>pipelines CI/CD</b>, <b>pruebas automatizadas</b> y validación.`],
    [`Baixar PDF`, `Download PDF`, `Descargar PDF`],
    [`Desenvolvedor Back-End Pleno · Go & Python`, `Mid-level Back-End Developer · Go & Python`, `Desarrollador Back-End Pleno · Go y Python`],
    [`Estância Velha / Porto Alegre — RS`],
    [`Competências`, `Skills`, `Competencias`],
    [`Linguagens`, `Languages`, `Lenguajes`],
    [`Mensageria & tempo real`, `Messaging & real time`, `Mensajería y tiempo real`],
    [`DevOps, cloud & entrega`, `DevOps, cloud & delivery`, `DevOps, cloud y entrega`],
    [`Deploy, hosting & domínios`, `Deploy, hosting & domains`, `Deploy, hosting y dominios`],
    [`Observabilidade`, `Observability`, `Observabilidad`],
    [`Bancos de dados`, `Databases`, `Bases de datos`],
    [`Dados, BI & IA`, `Data, BI & AI`, `Datos, BI e IA`],
    [`Formação`, `Education`, `Formación`],
    [`Pós — Ciência de Dados e IA`, `Postgraduate — Data Science and AI`, `Posgrado — Ciencia de Datos e IA`],
    [`Pós — Business Intelligence & Analytics`, `Postgraduate — Business Intelligence & Analytics`, `Posgrado — Business Intelligence & Analytics`],
    [`Graduação — Eng. de Energia`, `Bachelor's — Energy Engineering`, `Grado — Ing. de Energía`],
    [`Tecnólogo — Análise e Desenv. de Sistemas`, `Associate degree — Systems Analysis & Development`, `Tecnólogo — Análisis y Desarrollo de Sistemas`],
    [`Líbano — São Paulo, SP`], [`UniRitter — Porto Alegre, RS`], [`UERGS — Porto Alegre, RS`], [`QI — Porto Alegre, RS`],
    [`2025 – 2026 · concluído`, `2025 – 2026 · completed`, `2025 – 2026 · concluido`],
    [`2019 – 2023 · concluído`, `2019 – 2023 · completed`, `2019 – 2023 · concluido`],
    [`2018 – 2024 · concluído`, `2018 – 2024 · completed`, `2018 – 2024 · concluido`],
    [`2018 – 2020 · concluído`, `2018 – 2020 · completed`, `2018 – 2020 · concluido`],
    [`Idiomas`, `Languages`, `Idiomas`],
    [`Português`, `Portuguese`, `Portugués`],
    [`Inglês`, `English`, `Inglés`],
    [`nativo`, `native`, `nativo`],
    [`técnico / leitura`, `technical / reading`, `técnico / lectura`],
    [`Resumo profissional`, `Professional summary`, `Resumen profesional`],
    
    [`Experiência`, `Experience`, `Experiencia`],
    [`DGT Tecnologia Ltda`], [`Estância Velha, RS`], [`Novo Hamburgo, RS`], [`TK Elevator`], [`Guaíba, RS`],
    [`mar/2024 – atual`, `Mar/2024 – present`, `mar/2024 – actual`],
    [`mai/2023 – mar/2024`, `May/2023 – Mar/2024`, `may/2023 – mar/2024`],
    [`out/2022 – mai/2023`, `Oct/2022 – May/2023`, `oct/2022 – may/2023`],
    [`mar/2021 – mai/2022`, `Mar/2021 – May/2022`, `mar/2021 – may/2022`],
    [`<b>Sustentação e evolução contínua</b> de sistemas em produção, com correção de falhas e melhorias de confiabilidade.`,
     `<b>Ongoing support and evolution</b> of production systems, with bug fixes and reliability improvements.`,
     `<b>Soporte y evolución continuos</b> de sistemas en producción, con corrección de fallos y mejoras de confiabilidad.`],
    [`Desenvolvimento back-end de <b>sistemas orientados a eventos em Go</b>, com mensageria (RabbitMQ/MQTT) e integrações de API.`,
     `Back-end development of <b>event-driven systems in Go</b>, with messaging (RabbitMQ/MQTT) and API integrations.`,
     `Desarrollo back-end de <b>sistemas orientados a eventos en Go</b>, con mensajería (RabbitMQ/MQTT) e integraciones de API.`],
    [`Pipelines de <b>processamento de imagem e reconhecimento facial em tempo real</b>, com foco em performance e escala.`,
     `<b>Image processing and real-time facial recognition</b> pipelines, focused on performance and scale.`,
     `Pipelines de <b>procesamiento de imágenes y reconocimiento facial en tiempo real</b>, con foco en rendimiento y escala.`],
    [`Plataformas de <b>dados self-service</b> e <b>alertas multicanal</b>, expostas de forma segura via API.`,
     `<b>Self-service data</b> and <b>multichannel alert</b> platforms, securely exposed via API.`,
     `Plataformas de <b>datos self-service</b> y <b>alertas multicanal</b>, expuestas de forma segura vía API.`],
    
    
    [`Atuação em <b>DevOps</b> (Docker · Kubernetes) e observabilidade, além de <b>front-end</b> conforme a necessidade.`,
     `Work in <b>DevOps</b> (Docker · Kubernetes) and observability, plus <b>front end</b> as needed.`,
     `Actuación en <b>DevOps</b> (Docker · Kubernetes) y observabilidad, además de <b>front-end</b> según la necesidad.`],
    [`Desenvolvimento de software e <b>integrações de API</b>, automação de dados e de tarefas.`,
     `Software development and <b>API integrations</b>, data and task automation.`,
     `Desarrollo de software e <b>integraciones de API</b>, automatización de datos y de tareas.`],
    [`Containerização com <b>Docker/Portainer</b>, filas de mensagens e arquitetura de banco de dados.`,
     `Containerization with <b>Docker/Portainer</b>, message queues, and database architecture.`,
     `Contenerización con <b>Docker/Portainer</b>, colas de mensajes y arquitectura de bases de datos.`],
    [`Gestão de logs, alertas proativos e ambientes virtualizados / de teste.`,
     `Log management, proactive alerts, and virtualized / test environments.`,
     `Gestión de logs, alertas proactivas y entornos virtualizados / de prueba.`],
    [`Desenvolvimento, <b>automação de processos</b> e integração de sistemas (APIs).`,
     `Development, <b>process automation</b>, and systems integration (APIs).`,
     `Desarrollo, <b>automatización de procesos</b> e integración de sistemas (APIs).`],
    [`Documentação técnica, criação de fluxogramas, relatórios e suporte à equipe de implantação.`,
     `Technical documentation, flowcharts, reports, and support for the deployment team.`,
     `Documentación técnica, creación de flujogramas, informes y soporte al equipo de implantación.`],
    [`Estágio — Programação CNC e Data Science`, `Internship — CNC Programming and Data Science`, `Pasantía — Programación CNC y Data Science`],
    [`<b>Automação de tarefas</b> (Python, VBA, SAP, Power BI) e gestão de bancos de dados.`,
     `<b>Task automation</b> (Python, VBA, SAP, Power BI) and database management.`,
     `<b>Automatización de tareas</b> (Python, VBA, SAP, Power BI) y gestión de bases de datos.`],
    [`Criação e execução de <b>processos automatizados de alto nível (microsserviços)</b> e apoio a desenhos técnicos (SolidWorks, AutoCAD, Inventor).`,
     `Building and running <b>high-level automated processes (microservices)</b> and support for technical drawings (SolidWorks, AutoCAD, Inventor).`,
     `Creación y ejecución de <b>procesos automatizados de alto nivel (microservicios)</b> y apoyo a dibujos técnicos (SolidWorks, AutoCAD, Inventor).`],
    [`Realizações em destaque`, `Key achievements`, `Logros destacados`],
    [`API em <b>Go</b> que integra múltiplos bancos de dados com segurança, gerando relatórios e dashboards dinâmicos.`,
     `A <b>Go</b> API that securely integrates multiple databases, generating dynamic reports and dashboards.`,
     `API en <b>Go</b> que integra múltiples bases de datos con seguridad, generando reportes y dashboards dinámicos.`],
    [`Sistema inteligente de monitoramento que integra <b>reconhecimento facial e de veículos</b> com microsserviços em Python e Go.`,
     `An intelligent monitoring system that integrates <b>facial and vehicle recognition</b> with Python and Go microservices.`,
     `Sistema inteligente de monitoreo que integra <b>reconocimiento facial y de vehículos</b> con microservicios en Python y Go.`],
    [`Integração e automação de bancos de dados via APIs e <b>web scraping</b>, com foco em relatórios web seguros e otimizados.`,
     `Database integration and automation via APIs and <b>web scraping</b>, focused on secure, optimized web reports.`,
     `Integración y automatización de bases de datos vía APIs y <b>web scraping</b>, con foco en reportes web seguros y optimizados.`],
    /* ---- revisão anonimização 2026-12 ---- */
    [`Back End Pleno 2 · responsável técnico por entregas críticas · RS — Brasil`, `Mid-level Back End 2 · technically responsible for critical deliveries · RS — Brazil`, `Back-End Pleno 2 · responsable técnico de entregas críticas · RS — Brasil`],
    [`Projeto e construo <b>sistemas orientados a eventos</b> e <b>integrações</b> em <b>Go</b> e <b>Python</b>, com mensageria, observabilidade fim a fim e arquiteturas de processamento em tempo real — do desenho à sustentação, como responsável técnico por entregas críticas.`,
     `I design and build <b>event-driven systems</b> and <b>integrations</b> in <b>Go</b> and <b>Python</b>, with messaging, end-to-end observability, and real-time processing architectures — from design to support, as the technically responsible developer for critical deliveries.`,
     `Diseño y construyo <b>sistemas orientados a eventos</b> e <b>integraciones</b> en <b>Go</b> y <b>Python</b>, con mensajería, observabilidad de extremo a extremo y arquitecturas de procesamiento en tiempo real — del diseño al soporte, como responsable técnico de entregas críticas.`],
    [`▲ arquitetura orientada a eventos`, `▲ event-driven architecture`, `▲ arquitectura orientada a eventos`],
    [`anos de experiência`, `years of experience`, `años de experiencia`],
    [`responsável técnico por entregas críticas`, `technically responsible for critical deliveries`, `responsable técnico de entregas críticas`],
    [`stack principal`, `core stack`, `stack principal`],
    [`arquiteturas orientadas a eventos`, `event-driven architectures`, `arquitecturas orientadas a eventos`],
    [`Desenvolvo <b>sistemas orientados a eventos</b>, <b>integrações</b> e <b>automações</b>, de aplicações locais a plataformas completas de dados e alertas. Acompanho o ciclo inteiro: desenho, implementação, publicação e <b>sustentação</b>.`,
     `I build <b>event-driven systems</b>, <b>integrations</b>, and <b>automations</b>, from local applications to complete data and alerting platforms. I follow the whole lifecycle: design, implementation, release, and <b>support</b>.`,
     `Desarrollo <b>sistemas orientados a eventos</b>, <b>integraciones</b> y <b>automatizaciones</b>, desde aplicaciones locales hasta plataformas completas de datos y alertas. Acompaño el ciclo completo: diseño, implementación, publicación y <b>soporte</b>.`],
    [`Desenvolvedor de Software · Back End Pleno 2`, `Software Developer · Mid-level Back End 2`, `Desarrollador de Software · Back-End Pleno 2`],
    [`atuação`, `focus`, `enfoque`],
    [`Responsável técnico por entregas críticas · DevOps · Docker`, `Technically responsible for critical deliveries · DevOps · Docker`, `Responsable técnico de entregas críticas · DevOps · Docker`],
    [`Ferramentas do meu repertório técnico.`, `Tools in my technical repertoire.`, `Herramientas de mi repertorio técnico.`],
    [`Núcleo principal primeiro; o resto agrupado por profundidade de uso — não por moda. Use as abas para ir direto ao grupo que interessa.`, `Core stack first; the rest grouped by depth of use — not by trends. Use the tabs to jump to the group you care about.`, `Núcleo principal primero; el resto agrupado por profundidad de uso — no por moda. Usa las pestañas para ir directo al grupo que te interesa.`],
    [`principal`, `primary`, `principal`],
    [`APIs REST`, `REST APIs`, `APIs REST`],
    [`Webhooks`],
    [`APIs de mensageria`, `Messaging APIs`, `APIs de mensajería`],
    [`APIs de visão computacional`, `Computer vision APIs`, `APIs de visión computacional`],
    [`APIs de monitoramento`, `Monitoring APIs`, `APIs de monitoreo`],
    [`Arquiteturas que projetei para demonstrar capacidade.`, `Architectures I designed to demonstrate capability.`, `Arquitecturas que diseñé para demostrar capacidad.`],
    [`As arquiteturas abaixo são <b>baseadas em experiência real de produção, anonimizadas por confidencialidade</b>: nomes de clientes, órgãos, produtos e métricas internas foram removidos ou generalizados. O que está aqui é o desenho da solução e as decisões técnicas — sem expor nenhum sistema real.`,
     `The architectures below are <b>based on real production experience, anonymized for confidentiality</b>: client, agency, product names and internal metrics were removed or generalized. What is shown here is the solution design and the technical decisions — without exposing any real system.`,
     `Las arquitecturas siguientes están <b>basadas en experiencia real de producción, anonimizadas por confidencialidad</b>: nombres de clientes, organismos, productos y métricas internas fueron eliminados o generalizados. Lo que se muestra aquí es el diseño de la solución y las decisiones técnicas, sin exponer ningún sistema real.`],
    [`Pipeline de visão computacional`, `Computer vision pipeline`, `Pipeline de visión computacional`],
    [`Arquitetura orientada a eventos que recebe imagens de múltiplas fontes, distribui por filas e entrega a um serviço de IA. Ilustra um desafio de <b>engenharia de fluxo</b>: processar imagens em alto volume com confiabilidade. Clique em cada estágio para ver o que acontece.`,
     `Event-driven architecture that receives images from multiple sources, distributes them through queues, and delivers them to an AI service. It illustrates a <b>flow engineering</b> challenge: processing images at high volume reliably. Click each stage to see what happens.`,
     `Arquitectura orientada a eventos que recibe imágenes de múltiples fuentes, las distribuye por colas y las entrega a un servicio de IA. Ilustra un desafío de <b>ingeniería de flujo</b>: procesar imágenes en alto volumen con confiabilidad. Haz clic en cada etapa para ver qué sucede.`],
    [`Estágios do pipeline de visão computacional`, `Computer vision pipeline stages`, `Etapas del pipeline de visión computacional`],
    [`// arquitetura e decisões técnicas descritas para fins de portfólio. Código aberto:`, `// architecture and technical decisions described for portfolio purposes. Open source:`, `// arquitectura y decisiones técnicas descritas con fines de portafolio. Código abierto:`],
    [`Frentes de atuação e capacidade técnica.`, `Areas of work and technical capability.`, `Áreas de actuación y capacidad técnica.`],
    [`Frentes em que atuo — os exemplos desta seção são baseados em experiência real e anonimizados por confidencialidade, sem cliente ou empregador representado.`,
     `Areas I work in — the examples in this section are based on real experience and anonymized for confidentiality, with no client or employer represented.`,
     `Áreas en las que actúo — los ejemplos de esta sección están basados en experiencia real y anonimizados por confidencialidad, sin cliente ni empleador representado.`],
    [`Contato profissional.`, `Professional contact.`, `Contacto profesional.`],
    [`Para conversar sobre arquitetura de software, integrações e sistemas orientados a eventos.`,
     `To talk about software architecture, integrations, and event-driven systems.`,
     `Para conversar sobre arquitectura de software, integraciones y sistemas orientados a eventos.`],
    [`Desenvolvedor de Software`, `Software Developer`, `Desarrollador de Software`],
    [`back end e integrações`, `back end and integrations`, `back-end e integraciones`],
    [`Go · Python · sistemas orientados a eventos`, `Go · Python · event-driven systems`, `Go · Python · sistemas orientados a eventos`],
    [`responsável técnico por entregas críticas`, `technically responsible for critical deliveries`, `responsable técnico de entregas críticas`],
    [`anonimizado`, `anonymized`, `anonimizado`],
    [`arquitetura · plataforma de dados`, `architecture · data platform`, `arquitectura · plataforma de datos`],
    [`arquitetura · visão computacional`, `architecture · computer vision`, `arquitectura · visión computacional`],
    [`arquitetura · alertas`, `architecture · alerts`, `arquitectura · alertas`],
    [`arquitetura · automação`, `architecture · automation`, `arquitectura · automatización`],
    [`arquitetura · observabilidade`, `architecture · observability`, `arquitectura · observabilidad`],
    [`arquitetura · integrações`, `architecture · integrations`, `arquitectura · integraciones`],
    [`arquitetura · hardware + software`, `architecture · hardware + software`, `arquitectura · hardware + software`],
    [`anonimizado`, `anonymized`, `anonimizado`],
    [`DataGate — dados self-service`, `DataGate — self-service data`, `DataGate — datos self-service`],
    [`Plataforma que transforma consulta SQL em endpoint REST autenticado, com conexão cadastrada pelo usuário, endpoint versionado e cache.`,
     `Platform that turns a SQL query into an authenticated REST endpoint, with a user-registered connection, versioned endpoint, and cache.`,
     `Plataforma que convierte una consulta SQL en un endpoint REST autenticado, con conexión registrada por el usuario, endpoint versionado y caché.`],
    [`Ingestão de imagens em tempo real`, `Real-time image ingestion`, `Ingesta de imágenes en tiempo real`],
    [`Consumidor Go · fila → object storage → API de IA`, `Go consumer · queue → object storage → AI API`, `Consumidor Go · cola → object storage → API de IA`],
    [`Ponte entre fila de capturas, object storage e serviço de visão computacional, com réplicas processando imagens em paralelo.`,
     `Bridge between a capture queue, object storage, and a computer vision service, with replicas processing images in parallel.`,
     `Puente entre una cola de capturas, object storage y un servicio de visión computacional, con réplicas procesando imágenes en paralelo.`],
    [`Relatórios de alerta por e-mail`, `Alert reports by email`, `Informes de alerta por correo`],
    [`Serviço Go · banco relacional → SMTP`, `Go service · relational database → SMTP`, `Servicio Go · base relacional → SMTP`],
    [`Serviço que consolida alertas e entrega relatórios em texto e HTML aos destinatários corretos, sem duplicidades.`,
     `Service that consolidates alerts and delivers text and HTML reports to the right recipients, without duplicates.`,
     `Servicio que consolida alertas y entrega informes en texto y HTML a los destinatarios correctos, sin duplicados.`],
    [`Agendador de containers`, `Container scheduler`, `Programador de contenedores`],
    [`Serviço que agenda imagens Docker por intervalo ou cron, garantindo uma única instância por imagem.`,
     `Service that schedules Docker images by interval or cron, guaranteeing a single instance per image.`,
     `Servicio que programa imágenes Docker por intervalo o cron, garantizando una única instancia por imagen.`],
    [`Central de alertas multicanal`, `Multichannel alert center`, `Central de alertas multicanal`],
    [`Plataforma onde canais de mensageria e e-mail geram um endpoint reutilizável para disparar alertas com segurança.`,
     `Platform where messaging and email channels generate a reusable endpoint to trigger alerts securely.`,
     `Plataforma donde canales de mensajería y correo generan un endpoint reutilizable para disparar alertas con seguridad.`],
    [`Observabilidade fim a fim`, `End-to-end observability`, `Observabilidad de extremo a extremo`],
    [`Camada de logs e alertas: logs JSON centralizados, métricas, retenção temporária e trilha de auditoria.`,
     `Logging and alerting layer: centralized JSON logs, metrics, temporary retention, and an audit trail.`,
     `Capa de logs y alertas: logs JSON centralizados, métricas, retención temporal y registro de auditoría.`],
    [`Integrações sob demanda`, `On-demand integrations`, `Integraciones bajo demanda`],
    [`APIs externas, web scraping, mensageria e sincronização de bancos com relatórios web seguros.`,
     `External APIs, web scraping, messaging, and database synchronization with secure web reports.`,
     `APIs externas, web scraping, mensajería y sincronización de bases de datos con informes web seguros.`],
    [`Micro apps locais e hardware`, `Local micro apps and hardware`, `Micro apps locales y hardware`],
    [`Aplicativos que rodam localmente e conectam hardware a software de controle e análise.`,
     `Apps that run locally and connect hardware to control and analysis software.`,
     `Aplicaciones que corren localmente y conectan hardware con software de control y análisis.`],
    [`Plataformas de dados`, `Data platforms`, `Plataformas de datos`],
    [`APIs de dados, dashboards e materialização de consultas.`,
     `Data APIs, dashboards, and query materialization.`,
     `APIs de datos, dashboards y materialización de consultas.`],
    [`Integrações orientadas a eventos`, `Event-driven integrations`, `Integraciones orientadas a eventos`],
    [`Mensageria, filas, retry e dead-letter.`,
     `Messaging, queues, retry, and dead-letter.`,
     `Mensajería, colas, reintentos y dead-letter.`],
    [`Alertas e notificações`, `Alerts and notifications`, `Alertas y notificaciones`],
    [`Orquestração de alertas multicanal com deduplicação.`,
     `Multichannel alert orchestration with deduplication.`,
     `Orquestación de alertas multicanal con deduplicación.`],
    [`Temas anonimizados`, `Anonymized topics`, `Temas anonimizados`],
    [`nov 2026 — atual`, `Nov 2026 — present`, `nov 2026 — actualidad`],
    [`mar 2024 — out 2026`, `Mar 2024 — Oct 2026`, `mar 2024 — oct 2026`],
    [`Desenvolvedor Back End Pleno 2`, `Mid-level Back End Developer 2`, `Desarrollador Back-End Pleno 2`],
    [`Desenvolvedor Back End Pleno`, `Mid-level Back End Developer`, `Desarrollador Back-End Pleno`],
    [`Consultor de Software / Desenvolvedor Back End`, `Software Consultant / Back End Developer`, `Consultor de Software / Desarrollador Back-End`],
    [`Consultoria e projetos próprios`, `Consulting and own projects`, `Consultoría y proyectos propios`],
    [`Desenvolvimento de software com foco em back end e integrações em Go e Python, sistemas orientados a eventos, mensageria e automação. Responsável técnico por entregas críticas, apoio técnico ao time e reuniões técnicas para traduzir requisitos em solução.`,
     `Software development focused on back end and integrations in Go and Python, event-driven systems, messaging, and automation. Technically responsible for critical deliveries, technical support for the team, and technical meetings to turn requirements into solutions.`,
     `Desarrollo de software enfocado en back-end e integraciones en Go y Python, sistemas orientados a eventos, mensajería y automatización. Responsable técnico de entregas críticas, apoyo técnico al equipo y reuniones técnicas para traducir requisitos en soluciones.`],
    [`Desenvolvimento back-end, integrações, DevOps com Docker e Kubernetes, Git flow, pipelines CI/CD e testes automatizados.`,
     `Back-end development, integrations, DevOps with Docker and Kubernetes, Git flow, CI/CD pipelines, and automated tests.`,
     `Desarrollo back-end, integraciones, DevOps con Docker y Kubernetes, Git flow, pipelines CI/CD y pruebas automatizadas.`],
    [`Construção de back end de sistemas, pequenas arquiteturas integradas a bancos de dados e fluxos de eventos, módulos de compras e cadastros.`,
     `Building system back ends, small architectures integrated with databases and event flows, purchase and registration modules.`,
     `Construcción de back-end de sistemas, pequeñas arquitecturas integradas con bases de datos y flujos de eventos, módulos de compras y registros.`],
    [`Capacidades demonstradas (anonimizado)`, `Capabilities demonstrated (anonymized)`, `Capacidades demostradas (anonimizado)`],
    [`Visão computacional`, `Computer vision`, `Visión computacional`]
,
    [`Dica: clique em <b>Baixar PDF</b> → na janela de impressão escolha <b>“Salvar como PDF”</b> e defina margens padrão / A4.`,
     `Tip: click <b>Download PDF</b> → in the print dialog choose <b>“Save as PDF”</b> and set default margins / A4.`,
     `Consejo: haz clic en <b>Descargar PDF</b> → en la ventana de impresión elige <b>“Guardar como PDF”</b> y define márgenes estándar / A4.`],
    [`Uso <b>Go</b> onde desempenho e concorrência importam e <b>Python</b> na análise de dados e em provas de conceito. <b>Segurança</b> e <b>auditoria</b> entram no desenho, não depois. Apoio tecnicamente os demais desenvolvedores e participo de reuniões técnicas, traduzindo requisitos em solução.`,
     `I use <b>Go</b> where performance and concurrency matter and <b>Python</b> for data analysis and proofs of concept. <b>Security</b> and <b>auditing</b> are part of the design, not an afterthought. I support fellow developers technically and join technical meetings, turning requirements into solutions.`,
     `Uso <b>Go</b> donde importan el rendimiento y la concurrencia, y <b>Python</b> en análisis de datos y pruebas de concepto. La <b>seguridad</b> y la <b>auditoría</b> forman parte del diseño, no vienen después. Apoyo técnicamente a otros desarrolladores y participo en reuniones técnicas, traduciendo requisitos en soluciones.`],
    [`Entrego com <b>ambientes separados</b>, <b>pipelines e testes automatizados</b> e comunicação transparente com a equipe e stakeholders. <a href="#metodo">Veja o método →</a>`,
     `I deliver with <b>separate environments</b>, <b>automated pipelines and tests</b>, and transparent communication with the team and stakeholders. <a href="#metodo">See the method →</a>`,
     `Entrego con <b>entornos separados</b>, <b>pipelines y pruebas automatizados</b> y comunicación transparente con el equipo y stakeholders. <a href="#metodo">Ver el método →</a>`],
    [`Desenvolvedor de software com 8 anos de experiência, especializado em <b>back end e integrações</b>, <b>sistemas orientados a eventos</b> e <b>processamento de dados em tempo real</b> em <b>Go</b> e <b>Python</b>. Sólido em mensageria, observabilidade (Grafana · Prometheus) e microsserviços. Entrego com <b>Git flow</b>, <b>pipelines CI/CD</b> e <b>testes automatizados</b>, com <b>comunicação proativa e transparente</b> e <b>responsabilidade técnica por entregas críticas</b>. Também atuo em <b>DevOps</b> (Docker · Kubernetes) e monto front end com apoio de IA quando o projeto pede.`,
     `Software developer with 8 years of experience, specializing in <b>back end and integrations</b>, <b>event-driven systems</b>, and <b>real-time data processing</b> in <b>Go</b> and <b>Python</b>. Strong in messaging, observability (Grafana · Prometheus), and microservices. I deliver with <b>Git flow</b>, <b>CI/CD pipelines</b>, and <b>automated tests</b>, with <b>proactive, transparent communication</b> and <b>technical responsibility for critical deliveries</b>. I also work in <b>DevOps</b> (Docker · Kubernetes) and build front ends with AI support when a project calls for it.`,
     `Desarrollador de software con 8 años de experiencia, especializado en <b>back-end e integraciones</b>, <b>sistemas orientados a eventos</b> y <b>procesamiento de datos en tiempo real</b> en <b>Go</b> y <b>Python</b>. Sólido en mensajería, observabilidad (Grafana · Prometheus) y microservicios. Entrego con <b>Git flow</b>, <b>pipelines CI/CD</b> y <b>pruebas automatizadas</b>, con <b>comunicación proactiva y transparente</b> y <b>responsabilidad técnica de entregas críticas</b>. También actúo en <b>DevOps</b> (Docker · Kubernetes) y armo front-end con apoyo de IA cuando el proyecto lo pide.`],
    [`Desenvolvimento de software com foco em <b>back end e integrações</b> em Go e Python.`,
     `Software development focused on <b>back end and integrations</b> in Go and Python.`,
     `Desarrollo de software enfocado en <b>back-end e integraciones</b> en Go y Python.`],
    [`<b>Responsável técnico por entregas críticas</b>: desenho de fluxos, decisões técnicas e apoio ao time.`,
     `<b>Technically responsible for critical deliveries</b>: flow design, technical decisions, and team support.`,
     `<b>Responsable técnico de entregas críticas</b>: diseño de flujos, decisiones técnicas y apoyo al equipo.`],
    [`Sistemas orientados a eventos, mensageria, observabilidade e <b>sustentação</b> com foco em confiabilidade.`,
     `Event-driven systems, messaging, observability, and <b>support</b> focused on reliability.`,
     `Sistemas orientados a eventos, mensajería, observabilidad y <b>soporte</b> con foco en confiabilidad.`],
    [`DevOps com Docker e Kubernetes e reuniões técnicas para traduzir requisitos em solução.`,
     `DevOps with Docker and Kubernetes, and technical meetings to turn requirements into solutions.`,
     `DevOps con Docker y Kubernetes, y reuniones técnicas para traducir requisitos en soluciones.`],
    [`API em <b>Go</b> integrando múltiplos bancos de dados com segurança e dashboards dinâmicos.`,
     `<b>Go</b> API integrating multiple databases securely with dynamic dashboards.`,
     `API en <b>Go</b> integrando múltiples bases de datos con seguridad y dashboards dinámicos.`],
    [`Monitoramento com <b>visão computacional</b> e microsserviços em Python e Go.`,
     `Monitoring with <b>computer vision</b> and microservices in Python and Go.`,
     `Monitoreo con <b>visión computacional</b> y microservicios en Python y Go.`],
    [`Integração e automação de bancos de dados via APIs e <b>web scraping</b>.`,
     `Database integration and automation via APIs and <b>web scraping</b>.`,
     `Integración y automatización de bases de datos vía APIs y <b>web scraping</b>.`],
    [`Automação conectando <b>hardware a software</b> para controle e análise.`,
     `Automation connecting <b>hardware to software</b> for control and analysis.`,
     `Automatización conectando <b>hardware con software</b> para control y análisis.`],
    [`Logs estruturados, métricas e alertas proativos.`,
     `Structured logs, metrics, and proactive alerts.`,
     `Logs estructurados, métricas y alertas proactivas.`],
    [`Do micro app local a plataformas com <b>várias versões e integrações</b>.`,
     `From a local micro app to platforms with <b>multiple versions and integrations</b>.`,
     `De una micro app local a plataformas con <b>varias versiones e integraciones</b>.`],
    [`Desenvolvimento back-end de <b>sistemas orientados a eventos em Go</b>, com mensageria e integrações de API.`,
     `Back-end development of <b>event-driven systems in Go</b>, with messaging and API integrations.`,
     `Desarrollo back-end de <b>sistemas orientados a eventos en Go</b>, con mensajería e integraciones de API.`],
    [`<b>Sustentação e evolução contínua</b> de sistemas, com correção de falhas e melhorias de confiabilidade.`,
     `<b>Continuous support and evolution</b> of systems, with bug fixes and reliability improvements.`,
     `<b>Soporte y evolución continua</b> de sistemas, con corrección de fallas y mejoras de confiabilidad.`],
    [`Protótipos para validar ideias de arquitetura antes de investir.`,
     `Prototypes to validate architecture ideas before investing.`,
     `Prototipos para validar ideas de arquitectura antes de invertir.`],
    /* ---- correções recrutador 2026-12 ---- */
    [`Do estágio à responsabilidade técnica por entregas críticas.`, `From intern to technical responsibility for critical deliveries.`, `De pasante a la responsabilidad técnica de entregas críticas.`],
    [`uso frequente`, `frequent use`, `uso frecuente`],
    [`conhecimento`, `working knowledge`, `conocimiento`],
    [`código aberto · monitoramento em tempo real`, `open source · real-time monitoring`, `código abierto · monitoreo en tiempo real`],
    [`Mercado autônomo — monitoramento de compras`, `Autonomous market — purchase monitoring`, `Mercado autónomo — monitoreo de compras`],
    [`API Go · eventos → regras de alerta → notificações`, `Go API · events → alert rules → notifications`, `API Go · eventos → reglas de alerta → notificaciones`],
    [`Projeto público de estudo: recebe eventos de compra, acesso e câmera, aplica regras de alerta (valor alto, fora de horário, duplicidade) e dispara notificações, com métricas e diagrama de arquitetura no repositório.`,
     `Public study project: receives purchase, access, and camera events, applies alert rules (high value, off-hours, duplicates), and sends notifications, with metrics and an architecture diagram in the repository.`,
     `Proyecto público de estudio: recibe eventos de compra, acceso y cámara, aplica reglas de alerta (valor alto, fuera de horario, duplicidad) y dispara notificaciones, con métricas y diagrama de arquitectura en el repositorio.`],
    [`ver código no GitHub ↗`, `view code on GitHub ↗`, `ver código en GitHub ↗`],
    [`mar 2021 — abr 2022`, `Mar 2021 — Apr 2022`, `mar 2021 — abr 2022`],
    [`Estágio — Data Science e Programação CNC`, `Internship — Data Science and CNC Programming`, `Pasantía — Data Science y Programación CNC`],
    [`Automação de tarefas e análise de dados (Python, Power BI), gestão de bancos de dados e apoio a processos e desenhos técnicos.`,
     `Task automation and data analysis (Python, Power BI), database management, and support for processes and technical drawings.`,
     `Automatización de tareas y análisis de datos (Python, Power BI), gestión de bases de datos y apoyo a procesos y dibujos técnicos.`],
    [`Arquiteturas baseadas em experiência real de produção, anonimizadas por confidencialidade — sem cliente ou empregador representado. Código aberto em github.com/LucasCosta-devpy.`,
     `Architectures based on real production experience, anonymized for confidentiality — with no client or employer represented. Open source at github.com/LucasCosta-devpy.`,
     `Arquitecturas basadas en experiencia real de producción, anonimizadas por confidencialidad, sin cliente ni empleador representado. Código abierto en github.com/LucasCosta-devpy.`],
    [`Projeto público <b>mercado-autonomo</b> (Go): eventos, regras de alerta e métricas — código aberto no GitHub.`,
     `Public <b>mercado-autonomo</b> project (Go): events, alert rules, and metrics — open source on GitHub.`,
     `Proyecto público <b>mercado-autonomo</b> (Go): eventos, reglas de alerta y métricas — código abierto en GitHub.`],
    [`Competências`, `Skills`, `Competencias`],
    [`Formação`, `Education`, `Formación`],
    [`Idiomas`, `Languages`, `Idiomas`],
    [`Resumo profissional`, `Professional summary`, `Resumen profesional`],
    [`Experiência`, `Experience`, `Experiencia`],
    [`Testes automatizados`, `Automated tests`, `Pruebas automatizadas`],
    [`Homologação / staging`, `Acceptance / staging`, `Validación / staging`],
    [`Currículo — Lucas dos Santos Costa`, `Resume — Lucas dos Santos Costa`, `Currículum — Lucas dos Santos Costa`],
    [`← portfólio`, `← portfolio`, `← portafolio`],
    [`Baixar PDF`, `Download PDF`, `Descargar PDF`]
  ];

  var MAP = { en: {}, es: {} };
  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  ROWS.forEach(function (r) {
    var k = norm(r[0]);
    MAP.en[k] = r.length > 1 ? r[1] : r[0];
    MAP.es[k] = r.length > 2 ? r[2] : (r.length > 1 ? r[1] : r[0]);
  });

  /* ---------------- estado ---------------- */
  function readLang() {
    var q = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    if (q && LANGS.indexOf(q) > -1) { save(q); return q; }
    var s = null;
    try { s = localStorage.getItem('lang'); } catch (e) {}
    return (s && LANGS.indexOf(s) > -1) ? s : 'pt';
  }
  function save(l) { try { localStorage.setItem('lang', l); } catch (e) {} }

  var lang = readLang();
  var miss = {};
  var listeners = [];

  /* traduz uma string em português (aceita HTML inline) */
  function T(pt) {
    if (lang === 'pt' || pt == null) return pt;
    var k = norm(pt);
    var v = MAP[lang][k];
    if (v === undefined) { miss[k] = 1; return pt; }
    return v;
  }

  /* ---------------- texto estático ---------------- */
  var origText = new WeakMap();   // nó de texto -> texto original (pt)
  var origHtml = new WeakMap();   // elemento [data-i18n] -> innerHTML original (pt)
  var origAttr = new WeakMap();   // elemento -> { atributo: valor original (pt) }
  var origHead = null;

  function walk(root) {
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE') return NodeFilter.FILTER_REJECT;
        if (p.closest && p.closest('[data-i18n],[data-i18n-skip]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (tw.nextNode()) nodes.push(tw.currentNode);
    nodes.forEach(function (n) {
      if (!origText.has(n)) origText.set(n, n.nodeValue);
      var raw = origText.get(n), core = norm(raw);
      if (!core) return;
      if (lang === 'pt') { if (n.nodeValue !== raw) n.nodeValue = raw; return; }
      var v = MAP[lang][core];
      if (v === undefined) { miss[core] = 1; if (n.nodeValue !== raw) n.nodeValue = raw; return; }
      n.nodeValue = raw.match(/^\s*/)[0] + v + raw.match(/\s*$/)[0];
    });
  }

  /* blocos com marcação interna: <p data-i18n>…<b>…</b>…</p> */
  function rich(root) {
    root.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (!origHtml.has(el)) origHtml.set(el, el.innerHTML);
      var raw = origHtml.get(el);
      if (lang === 'pt') { el.innerHTML = raw; return; }
      var v = MAP[lang][norm(raw)];
      if (v === undefined) { miss[norm(raw)] = 1; el.innerHTML = raw; return; }
      el.innerHTML = v;
    });
  }

  /* atributos: <button data-i18n-attr="aria-label,title"> */
  function attrs(root) {
    root.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      var store = origAttr.get(el);
      if (!store) { store = {}; origAttr.set(el, store); }
      el.getAttribute('data-i18n-attr').split(',').forEach(function (a) {
        a = a.trim();
        if (!(a in store)) store[a] = el.getAttribute(a) || '';
        var raw = store[a];
        if (lang === 'pt') { el.setAttribute(a, raw); return; }
        var v = MAP[lang][norm(raw)];
        if (v === undefined) { miss[norm(raw)] = 1; el.setAttribute(a, raw); return; }
        el.setAttribute(a, v);
      });
    });
  }

  function head() {
    if (!origHead) origHead = { title: document.title };
    document.title = lang === 'pt' ? origHead.title : T(origHead.title);
    document.documentElement.lang = HTML_LANG[lang];
  }

  function paintSwitch() {
    document.querySelectorAll('.lang button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function apply(initial) {
    head();
    if (!initial) listeners.forEach(function (f) { f(lang); });   // re-renderiza o conteúdo montado por JS
    rich(document);
    walk(document.body);
    attrs(document);
    paintSwitch();
  }

  function set(l) {
    if (LANGS.indexOf(l) < 0 || l === lang) return;
    lang = l; save(l); apply(false);
  }

  function start() {
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { set(b.getAttribute('data-lang')); });
    });
    apply(true);
  }

  window.I18N = {
    t: T,
    lang: function () { return lang; },
    set: set,
    start: start,
    onChange: function (fn) { listeners.push(fn); },
    missing: function () { var k = Object.keys(miss); console.log(k.length + ' textos sem tradução em "' + lang + '":'); console.log(k.join('\n')); return k; }
  };
})();
