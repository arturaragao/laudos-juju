const VERSAO_APP = "3.5.1";
const AJUDA_DADOS = [{"campo":["Invasão linfovascular","Invasão linfática e/ou vascular","Invasão angiolinfática","Invasão linfática","Invasão do espaço linfovascular","Invasão angiovascular","Invasão linfática e/ou vascular de pequenos vasos"],"t":"Procure êmbolo tumoral dentro de espaço revestido por endotélio, fora da borda do tumor (em geral a até 1 mm). O êmbolo não tem o mesmo contorno do espaço; retração do estroma imita invasão porque copia o formato do tumor. Não precisa separar linfático de vaso sanguíneo.","fonte":"CAP Breast.Invasive.Res 4.11, nota I (Table 3)"},{"campo":["Invasão angiolinfática"],"so":["mama-inv","mama-cdis"],"t":"Critérios CAP: fora da borda do tumor, núcleos endoteliais visíveis no revestimento, êmbolo sem o contorno exato do espaço. Pode simular CDIS quando preenche o linfático. Focal x extensa não tem definição consensual: a máscara usa 1–2 vasos num bloco (focal) x mais de 2 vasos ou 2+ blocos (extensa).","fonte":"CAP Breast.Invasive.Res 4.11, nota I"},{"campo":["Invasão angiolinfática dérmica"],"t":"Êmbolos tumorais em linfáticos da derme. Importa pela relação com carcinoma inflamatório (T4d), que é diagnóstico clínico-patológico: eritema e edema difusos em um terço ou mais da pele da mama. Não use para T4d só pelo achado histológico.","fonte":"CAP Breast.Invasive.Res 4.11, nota I e pT (T4d)"},{"campo":["Invasão linfática e/ou vascular"],"so":["colon"],"t":"Reporte separadamente invasão de pequenos vasos (parede fina, sem camada muscular ou lâmina elástica: linfáticos, capilares, vênulas) e invasão venosa (vaso com parede muscular). Pequenos vasos se associam a metástase linfonodal. D2-40 ajuda a achar linfático.","fonte":"CAP ColoRectal 4.4, nota G (Lymphatic and/or Vascular Invasion)"},{"campo":["Invasão linfovascular"],"so":["melanoma"],"t":"Células de melanoma no lúmen de vaso sanguíneo ou linfático. CD31, CD34, ERG ou D2-40 ajudam a destacar o lúmen. Por convenção AJCC não afeta o pT: os focos não entram na espessura de Breslow.","fonte":"CAP Skin.Inv_Melanoma.Res 1.2, nota Lymphovascular invasion"},{"campo":["Invasão do espaço linfovascular"],"so":["endometrio"],"t":"Êmbolo tumoral em espaço com endotélio, geralmente na frente de invasão. Imitadores: retração, células deslocadas por artefato e padrão MELF. Se ficar em dúvida entre real e artefato, diga no laudo. Substancial: 5 ou mais vasos (OMS, FIGO 2023, ESGO); o CAP usa 4 num único corte e o ICCR, 3. Diga no laudo o critério usado.","fonte":"CAP Uterus 5.1, nota Lymphovascular Invasion"},{"campo":["Invasão perineural","Neurotropismo","Extensão/tipo de invasão perineural"],"t":"Tumor ao redor do nervo (circunferencial) ou dentro dele. Procure na periferia e na frente de invasão. Em melanoma é típico do desmoplásico, mas ocorre em qualquer subtipo, e o foco não entra no Breslow. No cólon, tem valor prognóstico independente (fator PN do AJCC).","fonte":"CAP Skin.Inv_Melanoma.Res 1.2, nota Neurotropism; CAP ColoRectal 4.4, nota G"},{"campo":["Neurotropismo"],"so":["melanoma"],"t":"Melanoma abraçando bainha nervosa (perineural) ou dentro do nervo, ou formando estruturas neuroides (transformação neural). Melhor reconhecida na periferia do tumor. Células perto do nervo sem envolver o nervo não bastam. Não entra na medida de Breslow; pode sugerir risco de recidiva local.","fonte":"CAP Skin.Inv_Melanoma.Res 1.2, nota Neurotropism"},{"campo":["Extensão extranodal","Linfonodos com extensão extranodal","Maior medida da extensão extranodal"],"t":"Tumor que rompe a cápsula do linfonodo e invade a gordura ou o tecido ao redor. Registre presença e, quando o campo pedir, a distância do ponto extranodal mais distante até a cápsula. Em cabeça e pescoço a ENE entra no N: siga os critérios de consenso do protocolo (HNCIG/HN-CLEAR)."},{"campo":["Distância da extensão extranodal à cápsula do linfonodo"],"t":"Meça da superfície externa da cápsula até o ponto mais distante do tumor fora do linfonodo, em mm. Em cabeça e pescoço a ENE é critério de N; siga a definição de consenso (HNCIG/HN-CLEAR) citada no protocolo."},{"campo":["Número de linfonodos com micrometástase*","Linfonodos com micrometástase","Total de linfonodos pélvicos com micrometástase","Total de linfonodos para-aórticos com micrometástase","Número de linfonodos sentinela pélvicos com micrometástase","Número de linfonodos sentinela para-aórticos com micrometástase"],"t":"Micrometástase: foco maior que 0,2 mm até 2 mm e/ou mais de 200 células num corte. Na mama, só micrometástases = pN1mi; havendo macrometástase em outro nó, os nós com micro entram na contagem de positivos. No colorretal, 0,2–2,0 mm também é micrometástase e o nó é considerado positivo.","fonte":"CAP Breast.Invasive.Res 4.11, nota M (Lymph Node Sampling)"},{"campo":["Linfonodos com células tumorais isoladas","Número de linfonodos com células tumorais isoladas","Total de linfonodos pélvicos com células tumorais isoladas","Total de linfonodos para-aórticos com células tumorais isoladas","Número de linfonodos sentinela pélvicos com células tumorais isoladas","Número de linfonodos sentinela para-aórticos com células tumorais isoladas"],"t":"Células isoladas ou grupos de até 0,2 mm, até 200 células num corte. O nó que só tem isso não entra na contagem de positivos: é pN0(i+). Informe quantos nós têm CTI. Exceção: no melanoma e no Merkel, qualquer célula tumoral no nó já conta como positivo.","fonte":"CAP Breast.Invasive.Res 4.11, nota M; CAP ColoRectal 4.4, nota Isolated Tumor Cells"},{"campo":["Linfonodos com macrometástase","Total de linfonodos pélvicos com macrometástase","Total de linfonodos para-aórticos com macrometástase","Número de linfonodos sentinela pélvicos com macrometástase","Número de linfonodos sentinela para-aórticos com macrometástase"],"t":"Macrometástase: foco maior que 2 mm. Na mama, o linfonodo cortado a cada 2 mm no eixo longo existe para não perder nenhuma delas, porque são as que mudam prognóstico.","fonte":"CAP Breast.Invasive.Res 4.11, nota M"},{"campo":["Tamanho do maior depósito metastático nodal","Tamanho do maior depósito metastático","Tamanho do maior depósito metastático em linfonodo sentinela","Tamanho do maior depósito metastático em linfonodo não sentinela","Tamanho do maior depósito metastático em linfonodo pélvico","Tamanho do maior depósito metastático em linfonodo para-aórtico","Maior depósito linfonodal","Maior foco metastático","Maior metástase"],"t":"Meça a maior dimensão de qualquer grupo de células contíguas (confluentes), esteja dentro do nó, saindo dele ou na gordura. O que define o N é o tamanho da metástase, não do linfonodo. Focos separados por tecido nodal normal são focos distintos: vale o maior isolado. Fibrose pós-terapia entre grupos não entra na medida.","fonte":"CAP Breast.Invasive.Res 4.11, nota M (Size of metastases) e RCB"},{"campo":["Efeito do tratamento nos linfonodos"],"t":"Pós-neoadjuvância: procure fibrose, histiócitos e depósitos pequenos dentro de cicatriz. Para pN conta só o maior foco contíguo residual, sem a fibrose que o separa de outros grupos. Nó sem metástase mas com cicatriz/histiócitos sugere resposta completa.","fonte":"CAP Breast.Invasive.Res 4.11, nota K (RCB Assessment of Regional Lymph Nodes)"},{"campo":["Linfonodos comprometidos","Total de linfonodos examinados","Linfonodos examinados","Número de linfonodos regionais com neoplasia","Total de linfonodos regionais examinados"],"t":"Cada linfonodo é contado separadamente. Conte como positivo só o que tem metástase maior que CTI. Nódulo tumoral na gordura sem tecido linfoide residual não é nó positivo no cólon/reto (é depósito tumoral). O número exigido de nós varia por órgão.","fonte":"CAP ColoRectal 4.4, nota Lymph Nodes Replaced by Tumor"},{"campo":["Linfonodos sentinela examinados","Número de linfonodos sentinela examinados","Amostragem linfonodal"],"so":["mama"],"t":"Sentinela é o nó marcado pelo cirurgião com radiofármaco ou corante; na mama, se forem retirados menos de 6 nós ao todo, usa-se o sufixo (sn). Nó não marcado palpável removido junto também pode ser sentinela. Nó axilar grosseiramente negativo: cortes de 2 mm em todo o nó.","fonte":"CAP Breast.Invasive.Res 4.11, nota M"},{"campo":["Sufixo T"],"opcao":["múltiplos tumores primários sincrônicos*"],"t":"(m): vários tumores primários sincrônicos no mesmo órgão. O pT vem do maior. Na mama, (m) vale para focos macroscopicamente distintos, não para satélites só microscópicos. Em pós-tratamento use o prefixo y, e em recidiva, r.","fonte":"CAP Breast.Invasive.Res 4.11, nota B e AJCC pT"},{"campo":["Sufixo N"],"opcao":["procedimento do linfonodo sentinela*"],"t":"(sn): estado dos linfonodos definido só por biópsia de sentinela (na mama, menos de 6 nós removidos). (f): metástase confirmada só por PAAF ou agulha grossa, sem ressecção do nó.","fonte":"CAP Breast.Invasive.Res 4.11, nota M"},{"campo":["pM","Metástase à distância"],"t":"pM1 exige confirmação histológica no sítio da metástase. 'pM0' não existe e 'MX' foi eliminado do TNM: sem prova microscópica de metástase, deixe cM0 ou sem categoria M.","fonte":"CAP Breast.Invasive.Res 4.11, nota pTNM (Pathologic M)"},{"campo":["pN"],"t":"N depende do tamanho da metástase, não do linfonodo. CTI (até 0,2 mm) = N0, exceto em melanoma e Merkel, em que já conta como positivo. Extensão direta do tumor para linfonodo regional conta como nó positivo. No cólon/reto, nódulo na gordura sem tecido linfoide é depósito tumoral (N1c se não houver nó positivo).","fonte":"CAP ColoRectal 4.4, nota Lymph Nodes Replaced by Tumor; CAP Breast.Invasive.Res 4.11, nota pTNM"},{"campo":["Classificação pTNM"],"t":"Prefixo y: tumor já tratado (neoadjuvância); r: recidiva depois de intervalo livre de doença; m: múltiplos tumores. Segundo primário fora da janela de estadiamento (cerca de 4 meses) não leva y. Estágio prognóstico é do médico assistente, não do patologista.","fonte":"CAP Breast.Invasive.Res 4.11, nota pTNM"},{"campo":["Grau histológico (Nottingham)"],"so":["mama-inv"],"t":"Nottingham = formação tubular + pleomorfismo nuclear + mitoses, cada um de 1 a 3. Soma 3–5 grau 1, 6–7 grau 2, 8–9 grau 3. Todo carcinoma invasivo é graduado. Mitoses: 10 campos consecutivos na área mais ativa, só figuras claras (sem núcleos hipercromáticos, cariorréticos ou apoptóticos).","fonte":"CAP Breast.Invasive.Res 4.11, nota E (Histologic Grade)"},{"campo":["Formação tubular (Nottingham)"],"so":["mama"],"t":"Fração do tumor que forma túbulos com luz evidente: mais de 75% = 1; 10–75% = 2; menos de 10% = 3. Avalie o tumor todo, não só a área mais bem diferenciada.","fonte":"CAP Breast.Invasive.Res 4.11, nota E"},{"campo":["Pleomorfismo nuclear (Nottingham)"],"so":["mama"],"t":"Compare com núcleo de célula epitelial benigna: 1 = menor que 1,5x; 2 = 1,5 a 2x; 3 = maior que 2x, vesiculoso, nucléolo evidente. Gradue na área de maior atipia.","fonte":"CAP Breast.Invasive.Res 4.11, nota E"},{"campo":["Contagem mitótica (Nottingham)"],"so":["mama"],"t":"O escore depende do diâmetro do SEU campo de grande aumento, não de um número fixo. Exemplo com campo de 0,50 mm: até 7 mitoses = 1; 8–14 = 2; 15 ou mais = 3. Meça o campo e use a tabela do CAP. Conte 10 campos contíguos no ponto de maior atividade.","fonte":"CAP Breast.Invasive.Res 4.11, nota E (Table 1)"},{"campo":["Diâmetro do campo de grande aumento (para o escore mitótico)"],"t":"Meça com régua transparente ou micrômetro. Constante = ocular x objetiva x diâmetro do campo de pequeno aumento; diâmetro do campo de 40x = constante / (ocular x 40). Área = pi x raio ao quadrado.","fonte":"CAP Breast.Invasive.Res 4.11, nota E (Measuring the Size of a HPF)"},{"campo":["Mitoses em 10 campos (área de maior atividade)"],"t":"Conte os 10 campos seguidos a partir do hotspot, só mitoses inequívocas. Não conte núcleos picnóticos, hipercromáticos, cariorréticos ou apoptóticos.","fonte":"CAP Breast.Invasive.Res 4.11, nota E"},{"campo":["Tamanho do maior foco invasivo"],"t":"Maior dimensão do maior foco invasivo contíguo, em mm, sem CDIS. Una imagem, macroscopia e microscopia para o pT. A olho nu o tamanho engana em lobular, pós-neoadjuvância e in situ. Focos separados por 5 mm ou mais podem ser contados como focos distintos.","fonte":"CAP Breast.Invasive.Res 4.11, nota B e F"},{"campo":["Tamanho do tumor","Tamanho tumoral","Dimensão tumoral máxima em centímetros","Maior dimensão clínica ou patológica"],"t":"Maior dimensão do tumor invasivo, medida da forma que o campo pede. Combine macroscopia, microscopia e imagem; se um bloco não pega a maior área, amostre mais. Componente in situ não entra (no pulmão, o lepídico também não).","fonte":"CAP Breast.Invasive.Res 4.11, nota F (Tumor Size)"},{"campo":["Focalidade"],"so":["mama-inv"],"t":"Unifocal = um foco invasivo. Multifocal = mais de um: na mama, focos a 5 mm ou mais um do outro; satélites menores, êmbolo vascular e tumor fragmentado pela exérese podem gerar 'falsos' focos. Descreva se os focos são iguais ou diferentes (tipo, grau, biomarcadores).","fonte":"CAP Breast.Invasive.Res 4.11, nota B (Tumor Focality)"},{"campo":["Carcinoma ductal in situ (CDIS)"],"so":["mama"],"t":"Registre o CDIS junto ao invasivo: extensão (dentro, além ou separado do tumor), grau nuclear, necrose e padrão arquitetural. Grau nuclear e necrose predizem mais do que o padrão arquitetural.","fonte":"CAP Breast.DCIS 4.5, nota Architectural Pattern"},{"campo":["Necrose do CDIS"],"t":"Central (comedo): área de necrose expansiva no centro do ducto, visível em pequeno aumento, com fantasmas celulares e debris cariorréticos. Focal (puntiforme): focos pequenos, indistintos em pequeno aumento, ou célula isolada (<10%). Secreção também calcifica, mas não tem debris nucleares.","fonte":"CAP Breast.DCIS 4.5, nota Necrosis"},{"campo":["Grau nuclear do CDIS","Grau nuclear"],"t":"Avalia 6 aspectos nucleares. Grau 1: núcleos pequenos e monótonos (cerca de 1,5–2 hemácias), cromatina fina; grau 3: núcleos grandes (mais de 2,5 hemácias), pleomorfismo, nucléolos evidentes. Grau 2 é o intermediário. Grau alto costuma vir com necrose central."},{"campo":["Apenas microinvasão (≤1 mm)"],"t":"Microinvasão = invasão de até 1 mm. Em CDIS com microinvasão use o protocolo de carcinoma invasivo, incorporando o achado da biópsia anterior.","fonte":"CAP Breast.DCIS 4.5, escopo"},{"campo":["Margens para carcinoma invasivo"],"so":["mama"],"t":"Margem positiva: carcinoma invasivo ou CDIS na tinta, considerando também as margens adicionais ressecadas. Êmbolo em espaço linfovascular não conta. Informe qual margem (peça orientada) e a extensão do envolvimento. Registre a distância em mm; margem a até 2 mm é tratada como próxima na máscara, e a conduta cabe à equipe clínica.","fonte":"CAP Breast.Invasive.Res 4.11, nota L (Margins)"},{"campo":["Distância do carcinoma invasivo à margem mais próxima","Distância do tumor à margem mais próxima","Distância do tumor invasivo à margem mais próxima","Distância à margem mais próxima","Distância do carcinoma à margem mais próxima","Distância do tumor invasivo à margem do espécime mais próxima","Distância do tumor invasivo à superfície real da margem"],"t":"Meça no corte, em mm, da borda do tumor invasivo até a tinta (ou a superfície real da margem). Margem muito próxima na peça comprimida pelo raio X pode enganar; relate qual margem e a orientação.","fonte":"CAP Breast.Invasive.Res 4.11, nota L"},{"campo":["Extensão linear da margem comprometida","Extensão linear da margem comprometida por carcinoma","Focalidade do comprometimento da margem"],"t":"Relate o quanto a margem está envolvida: extensão linear do tumor na tinta e/ou número de focos e de blocos acometidos.","fonte":"CAP Breast.Invasive.Res 4.11, nota L"},{"campo":["Efeito do tratamento na mama"],"t":"Mama pós-neoadjuvância: ypT vem do maior foco único residual, e o leito fibroso ajuda a achar focos dispersos. Sem carcinoma invasivo e só CDIS = ypTis; sem tumor = ypT0. RCB não é válido para neoadjuvância endócrina.","fonte":"CAP Breast.Invasive.Res 4.11, nota K (Treatment Effect)"},{"campo":["Dimensão maior do leito tumoral com carcinoma residual (RCB)","Segunda maior dimensão do leito tumoral (RCB)"],"t":"Meça no leito a maior extensão de carcinoma invasivo residual confirmado ao microscópio, em duas dimensões. Não é o leito fibroso inteiro da macroscopia. Focos contíguos ou dispersos contam.","fonte":"CAP Breast.Invasive.Res 4.11, nota K (Figure K1)"},{"campo":["Celularidade tumoral global na área medida (RCB)","Percentual de doença in situ na área medida (RCB)"],"t":"Estime a celularidade global (invasivo + in situ) e a fração in situ; o cálculo subtrai o in situ para obter a celularidade do invasivo. Se só sobrar invasão vascular, a área com êmbolo é usada.","fonte":"CAP Breast.Invasive.Res 4.11, nota K"},{"campo":["Escore RCB","Classe RCB"],"t":"Use a calculadora do MD Anderson. NCCN recomenda relatar o RCB (categoria 2B). Não calcule escore/classe em neoadjuvância endócrina; parâmetros isolados, como celularidade, são opcionais.","fonte":"CAP Breast.Invasive.Res 4.11, nota K"},{"campo":["Pele"],"so":["mama"],"t":"Úlcera macroscópica e nódulos satélites cutâneos macroscópicos = pT4b. Invasão da derme/epiderme sem úlcera macroscópica não muda o pT. Satélites cutâneos costumam nascer de invasão linfovascular dérmica.","fonte":"CAP Breast.Invasive.Res 4.11, nota B, H e pT"},{"campo":["Invasão do músculo / parede torácica"],"so":["mama"],"t":"Músculo peitoral não altera o pT. Parede torácica (costelas, intercostais, serrátil anterior, sem o peitoral) = pT4a."},{"campo":["Microcalcificações"],"t":"Confirme que as calcificações alvo da biópsia estão na peça (radiografia). Se não aparecem nos cortes iniciais, faça níveis mais profundos e radiografia do bloco. Luz polarizada ajuda: oxalato de cálcio é birrefringente.","fonte":"CAP Breast.Invasive.Res 4.11, nota J (Microcalcifications)"},{"campo":["Tipo histológico"],"so":["mama-inv"],"t":"Tipos especiais puros (tubular, cribriforme, mucinoso) exigem 90% ou mais do tumor; menos que isso é misto. Metaplásico: especifique o subtipo (dois de baixo grau são favoráveis: adenoescamoso de baixo grau e fibromatose-símile). Raros vão em 'outro' com o nome da OMS.","fonte":"CAP Breast.Invasive.Res 4.11, nota D (Histologic Type)"},{"campo":["Tempo de isquemia fria ≤1 h e fixação em formalina 6–72 h"],"t":"Condição pré-analítica ASCO/CAP para RE, RP e HER2: isquemia fria até 1 hora e fixação em formol neutro tamponado por 6 a 72 horas. Fora disso o teste pode dar falso-negativo."},{"campo":["Resultado RE","Resultado RP","Porcentagem de células com positividade nuclear"],"t":"Positivo = 1% ou mais de núcleos tumorais corados, de qualquer intensidade. Entre 1% e 10% é 'baixo positivo'; descreva. Precisa de controle interno positivo; sem controle, repita ou ressalve. Informe também a intensidade média."},{"campo":["Intensidade média da coloração"],"t":"Fraca = 1+, moderada = 2+, forte = 3+, sempre como média do núcleo corado. A intensidade muda com a quantidade de proteína e o anticorpo.","fonte":"CAP Breast.Bmk 1.6, nota Intensity"},{"campo":["HER2 por imuno-histoquímica","Imuno-histoquímica para HER2","HER2","Sistema de escore da imuno-histoquímica para HER2"],"t":"Mama: 3+ = membrana completa, intensa, em mais de 10% das células. 2+ = completa fraca/moderada em mais de 10% (ou intensa em até 10%): vai para ISH. 1+ = incompleta e tênue em mais de 10%. 0 = sem coloração ou incompleta/tênue em até 10%. 1+ e 2+/ISH negativo = 'HER2-low'.","fonte":"CAP Breast.Bmk 1.6, notas HER2"},{"campo":["HER2 por imuno-histoquímica","Imuno-histoquímica para HER2","HER2","Sistema de escore da imuno-histoquímica para HER2"],"so":["estomago","esofago"],"t":"Gástrico/esofagogástrico: a coloração costuma ser basolateral ou lateral e incompleta, e vale mesmo assim. Ressecção: 3+ = forte em 10% ou mais das células. Biópsia: agrupamento de 5 ou mais células tumorais já conta, qualquer que seja a porcentagem. 2+ vai para ISH.","fonte":"CAP Gastric HER2 (biomarker) 2017, tabelas e nota"},{"campo":["Razão HER2/CEP17","Número médio de sinais de HER2 por célula","Número médio de sinais de HER2 por célula neoplásica","Número médio de sinais de CEP17 por célula"],"t":"ISH: combine a razão HER2/CEP17 com o número médio de sinais de HER2 por célula para achar o grupo ASCO/CAP (1 a 5). Os grupos 2, 3 e 4 pedem revisão: recontar, outro observador e IHQ concomitante."},{"campo":["Índice de marcação Ki-67","Índice Ki67","Ki-67","Metodologia do Ki-67"],"t":"Percentual de células tumorais com núcleo marcado, no hotspot de maior marcação (ainda sem método padronizado: contagem automática ou estimativa visual). Em NET: G1 abaixo de 3%, G2 de 3 a 20%, G3 acima de 20%. NET G3 bem diferenciado difere de carcinoma neuroendócrino pela morfologia.","fonte":"CAP Panc.Endo 5.0, nota Ki-67"},{"campo":["Status de PD-L1","Comentário sobre PD-L1","Interpretação da IHQ de PD-L1 22C3","Interpretação da IHQ de PD-L1 28-8","Interpretação da IHQ de PD-L1 SP142","Interpretação da IHQ de PD-L1 SP263"],"t":"Cada clone/plataforma tem seu ponto de corte e sua região de contagem. Use o clone aprovado para o tumor e o fármaco. Confirme tumor viável suficiente (para CPS e TPS costuma-se exigir pelo menos 100 células tumorais viáveis) e descreva o corte aplicado."},{"campo":["Número combinado de células tumorais e imunes marcadas por 100 células tumorais","Especificar a porcentagem de células imunes associadas ao tumor coradas"],"t":"CPS = (células PD-L1 positivas: tumorais, linfócitos e macrófagos) dividido pelo total de células tumorais viáveis, x 100, no máximo 100. Não é a soma de porcentagens; conte células, não áreas."},{"campo":["Especificar a porcentagem de células tumorais coradas"],"t":"TPS = porcentagem de células tumorais viáveis com marcação de membrana parcial ou completa, de qualquer intensidade. Células imunes não entram.","fonte":"CAP Lung.Bmk 2.2 (TPS)"},{"campo":["Brotamento tumoral","Número de brotos tumorais","Número de brotamentos tumorais"],"t":"Broto = célula única ou grupo de menos de 5 células na frente invasiva. Escolha o hotspot, conte numa área de 0,785 mm2 (objetiva de 20x em alguns microscópios; converta pela tabela ITBCC). Baixo 0–4, intermediário 5–9, alto 10 ou mais. Conte em H&E; IHQ só ajuda a enxergar. Não se aplica a mucinoso, anel de sinete ou pouco diferenciado puro.","fonte":"CAP ColoRectal 4.4, nota Tumor Budding (ITBCC 2016)"},{"campo":["Depósitos tumorais","Número de depósitos tumorais","Número de depósitos"],"t":"Nódulo de tumor na gordura peri-cólica/peri-retal sem tecido linfoide residual não é linfonodo positivo. É depósito tumoral (nódulo satélite) e, se nenhum nó estiver positivo, define N1c. Registre quantos.","fonte":"CAP ColoRectal 4.4, nota Lymph Nodes Replaced by Tumor"},{"campo":["Distância do carcinoma invasivo à margem radial"],"so":["colon"],"t":"Margem de tecido mole adventício mais próxima da maior penetração do tumor, nos segmentos sem revestimento peritoneal completo; no reto baixo é circunferencial. Avalie em todo carcinoma de reto. Margem radial positiva aumenta 3,5x a recidiva. Informe a distância em mm.","fonte":"CAP ColoRectal 4.4, nota Margins (radial)"},{"campo":["Efeito do tratamento"],"so":["colon","esofago","estomago"],"t":"Esquema de Ryan modificado: 0 = sem células viáveis; 1 = células isoladas ou raros grupos pequenos; 2 = regressão evidente, mas mais que isso; 3 = câncer extenso sem regressão. Só no tumor primário, nunca nos linfonodos. Amostre bem o leito; doença mínima tem prognóstico melhor.","fonte":"CAP ColoRectal 4.4, nota Tumor Regression Grade"},{"campo":["Extensão tumoral"],"so":["colon"],"t":"T4a = tumor na superfície da serosa (peritônio visceral). Aderência macroscópica sem tumor na aderência ao microscópio: pT1–T4a pela profundidade real, não cT4b. Reto abaixo da reflexão peritoneal tem margem radial de 360 graus.","fonte":"CAP ColoRectal 4.4, nota pTNM e Note A"},{"campo":["Grau histológico"],"so":["colon"],"t":"Pela fração de glândulas: bem diferenciado mais de 95%; moderadamente 50–95%; pouco menos de 50%; indiferenciado sem glândula ou mucina. Há muita variação entre observadores. Anel de sinete é grau alto.","fonte":"CAP ColoRectal 4.4, nota Histologic Grade"},{"campo":["Grau histológico"],"so":["estomago"],"t":"Grau 1: mais de 95% do tumor é glandular; grau 2: 50% a 95%; grau 3: 49% ou menos. Carcinoma de células em anel de sinete é grau 3. Carcinoma indiferenciado e neuroendócrino de pequenas células também entram no grau 3.","fonte":"CAP Stomach 4.4, nota Histologic Grade"},{"campo":["Resultado de MLH1","Resultado de MSH2","Resultado de MSH6","Resultado de PMS2","MLH1","MSH2","MSH6","PMS2","Imuno-histoquímica de MMR","Proteínas MMR"],"t":"Expressão nuclear. Só é perda se o controle interno (linfócitos, estroma, mucosa normal) estiver positivo. Perda de qualquer proteína = MMR deficiente (alta probabilidade de MSI-H). Perda de MLH1 costuma levar PMS2 junto; MSH2 com MSH6.","fonte":"CAP DNA.MMR.Bmk 1.0; Uterus 5.1, nota MMR IHC"},{"campo":["Instabilidade de microssatélites","Interpretação da instabilidade de microssatélites","Teste de instabilidade de microssatélites"],"t":"MSI-H = fenótipo de reparo deficiente por teste molecular (PCR/NGS). Em tumor com perda de MLH1, metilação do promotor de MLH1 e BRAF V600E apontam para causa esporádica; sua ausência pede aconselhamento por Lynch."},{"campo":["Análise de metilação do promotor de MLH1","BRAF"],"t":"Perda de MLH1 + metilação do promotor de MLH1 (ou mutação BRAF V600E no cólon) = causa esporádica provável. Sem isso, o achado sugere Lynch e justifica teste germinativo."},{"campo":["Configuração do pólipo","Tipo de pólipo em que surgiu o carcinoma"],"so":["colon-polipo","colon"],"t":"Pediculado tem haste (estratificação de Haggitt, níveis 0–4); séssil tem base larga, sem haste, e a profundidade na submucosa é medida direto. O tipo do pólipo de origem muda o risco de linfonodo e a conduta.","fonte":"CAP ColoRectal 4.4, nota Haggitt (referência)"},{"campo":["Distância do centro do tumor à junção esofagogástrica","Relação do tumor com a junção esofagogástrica"],"t":"AJCC 8ª ed.: tumor com epicentro no esôfago, na JEG ou até 2 cm abaixo dela, e que envolve a JEG, é estadiado como esofágico. Epicentro a mais de 2 cm, ou cárdia sem envolver a JEG, é estadiado como gástrico."},{"campo":["Taxa mitótica","Índice mitótico"],"t":"Conte só figuras de mitose inequívocas, na área de maior atividade, em campos contíguos, sem picnose, cariorrexe ou apoptose. A unidade muda conforme o tumor (mm2 ou 5 mm2 ou 2 mm2). Calibre o campo do seu microscópio."},{"campo":["Taxa mitótica","Índice mitótico","Mitoses"],"so":["gist"],"t":"GIST: conte em 5 mm2 de tumor (50 CGA em microscópio antigo; 20 a 25 CGA nos modernos). O corte entre baixo e alto grau é 5 mitoses por 5 mm2. Em biópsia, o material pode não ter 5 mm2 nem hotspot.","fonte":"CAP GIST 4.4, nota Histologic Grade"},{"campo":["Taxa mitótica","Índice mitótico","Mitoses"],"so":["pancreas","who-net-gi","apendice"],"t":"NET: mitoses por 2 mm2, avaliando pelo menos 10 mm2 no ponto de maior atividade. Calibre quantos CGA de 40x equivalem a 10 mm2 no seu microscópio. Só figuras claras. Junto com o Ki-67, define o grau.","fonte":"CAP Panc.Endo 5.0, nota Mitotic Rate"},{"campo":["Taxa mitótica","Índice mitótico","Índice mitótico dérmico","Mitoses"],"so":["melanoma"],"t":"Melanoma: conte no componente invasivo dérmico. Comece no hotspot e estenda a campos vizinhos sem sobreposição até 1 mm2. Sem hotspot, escolha uma mitose representativa e estenda. Se o invasivo ocupar menos de 1 mm2, registre o que achou (0,5 mm2 com 1 mitose = 1/mm2). Não mais é critério de T1, mas deve ser relatada.","fonte":"CAP Skin.Inv_Melanoma.Res 1.2, nota Mitotic Rate"},{"campo":["Estratificação de risco","Avaliação de risco"],"t":"O risco do GIST depende da localização, do tamanho, das mitoses por 5 mm2 e da ruptura. A estratificação de risco pressupõe tumor removido; em biópsia é pouco confiável, por falta de 5 mm2 e de hotspot.","fonte":"CAP GIST 4.4, nota Histologic Grade e biópsia"},{"campo":["Necrose tumoral","Necrose","Porcentagem de necrose","Extensão da necrose","Extensão da necrose tumoral","Porcentagem de necrose tumoral"],"t":"Necrose coagulativa do próprio tumor. Não conte a de biópsia prévia, embolização ou terapia neoadjuvante. Estime a fração do tumor. Em sarcoma (FNCLCC): 0 ausente, 1 menos de 50%, 2 50% ou mais. Em NET é sinal de agressividade.","fonte":"CAP Panc.Endo 5.0 e Soft.Tissue 4.2"},{"campo":["Escore de Gleason","Escore de Gleason total","Padrão de Gleason primário","Padrão de Gleason secundário"],"so":["prostata"],"t":"Biópsia: padrão predominante + o pior dos demais, em qualquer quantidade. Prostatectomia: predominante + segundo mais comum; padrão 5 com menos de 5% é relatado à parte, como minoritário (terciário), e com 5% ou mais entra como secundário.","fonte":"CAP Prostate 4.3, nota Gleason (tertiary and 3+4)"},{"campo":["Padrão terciário"],"t":"Padrão 5 como terciário (menos de 5%) em prostatectomia: laudar como 7 (3+4) 'com padrão 5 terciário minoritário', por exemplo. Se for 5% ou mais e o terceiro mais comum, passa a secundário.","fonte":"CAP Prostate 4.3, nota Gleason Score"},{"campo":["Porcentagem do padrão 4","Porcentagem do padrão 5","Percentual de padrão 4","Percentual de padrão 5"],"t":"Estime a % do tumor com padrão 4 (e 5). No Gleason 7, a % de padrão 4 e a presença de arquitetura cribriforme estratificam o prognóstico. Em múltiplos tumores, grade o dominante separado; não faça média entre os escores.","fonte":"CAP Prostate 4.3, nota Gleason Score"},{"campo":["Grupo de grau"],"t":"Grupo 1 = 6 (3+3); 2 = 3+4; 3 = 4+3; 4 = 8; 5 = 9–10. Em tumor com mais de 95% de glândulas mal formadas/fusionadas/cribriformes, ignore os menos de 5% de glândulas bem formadas: grupo 4.","fonte":"CAP Prostate 4.3, nota Grade Group"},{"campo":["Padrão cribriforme","Glândulas cribriformes"],"t":"Cribriforme (padrão 4, ISUP): lâmina confluente de células malignas com várias luzes bem visíveis em pequeno aumento, sem estroma entre as luzes. Comente sua presença sempre que o Gleason for 7, pelo pior prognóstico.","fonte":"CAP Prostate 4.3, nota Gleason pattern 4 (ISUP 2021)"},{"campo":["Carcinoma intraductal","CID incorporado ao grau"],"t":"Carcinoma intraductal (IDC-P): distinga de PIN de alto grau e de proliferação intraductal atípica. Não dê Gleason a IDC puro. Com invasivo associado, ISUP manda incorporar ao grau e GUPS manda não incorporar: diga qual critério usou.","fonte":"CAP Prostate 4.3, nota Intraductal Carcinoma"},{"campo":["Extensão extraprostática","Invasão da gordura periprostática","Margem comprometida em área de EEP","Comprometimento da margem por carcinoma invasivo em área de extensão extraprostática"],"t":"EEP: tumor misturado a gordura ou em tecido conjuntivo frouxo no plano da gordura, mesmo sem tocar adipócito. No ápice, anterior e colo vesical (pouca gordura) é tumor além do limite da glândula normal. Focal = poucas glândulas ou menos de 1 CGA em 1–2 cortes; não focal = mais extensa.","fonte":"CAP Prostate 4.3, nota Extraprostatic Extension"},{"campo":["Invasão do colo da bexiga","Invasão do colo vesical"],"t":"Glândulas neoplásicas entre os feixes grossos de músculo liso do colo vesical, sem tecido prostático benigno junto. Vale também para a margem 'colo vesical' separada. Microscópica já é pT3a.","fonte":"CAP Prostate 4.3, nota Bladder Neck"},{"campo":["Invasão de vesícula seminal"],"so":["prostata"],"t":"Conta como invasão (pT3b) o tumor na parede muscular da vesícula seminal fora da próstata, não só no ducto ejaculatório dentro da próstata. Cheque se o tumor realmente se aprofunda na parede, não apenas se aproxima da junção."},{"campo":["Percentual estimado da próstata comprometido pelo tumor","Porcentagem de tecido prostático comprometido por neoplasia","Maior dimensão do nódulo dominante"],"t":"Volume tumoral: pode-se estimar a olho, ou medir o nódulo dominante em 2 dimensões e informar blocos comprometidos / blocos totais. Não é independente do grau e do estágio, mas é pedido.","fonte":"CAP Prostate 4.3, nota Tumor Quantification"},{"campo":["pT"],"so":["prostata"],"t":"pT2 não tem subdivisão no AJCC 8. EEP = pT3a; invasão microscópica do colo vesical = pT3a; vesícula seminal = pT3b; bexiga (fora colo), reto ou parede pélvica = pT4. Margem positiva não muda o pT.","fonte":"CAP Prostate 4.3, nota pTNM e Bladder Neck"},{"campo":["pT"],"so":["mama-inv"],"t":"Tumor invasivo contíguo maior define o pT (CDIS não conta). Úlcera macroscópica/satélites cutâneos = T4b; parede torácica sem peitoral = T4a; derme sem úlcera não muda. Após neoadjuvância: ypT pelo maior foco residual. (m) se múltiplos, usando o maior.","fonte":"CAP Breast.Invasive.Res 4.11, nota B, F, K e pTNM"},{"campo":["pT"],"so":["melanoma"],"t":"Espessura de Breslow e ulceração definem o T. Mitoses não definem mais o T1 no AJCC 8, mas devem ser relatadas. Nível de Clark prediz menos e não define T. Satélites, neurotropismo e invasão vascular não entram na espessura.","fonte":"CAP Skin.Inv_Melanoma.Res 1.2, nota Breslow, Ulceration, Mitotic Rate"},{"campo":["pT"],"so":["tireoide"],"t":"pT3b = extensão extratireoidiana macroscópica em músculo estriado, que exige conferir macroscopia, ato operatório e imagem. Extensão extratireoidiana só microscópica não faz mais pT3.","fonte":"CAP Thyroid 4.4, nota Extrathyroidal Extension"},{"campo":["pT"],"so":["endometrio"],"t":"Invasão da metade interna do miométrio = pT1a; metade externa = pT1b (FIGO 2009). Invasão do estroma cervical = pT2. LVSI em cérvix, ovário, tuba ou paramétrio sem invasão estromal não muda o estágio.","fonte":"CAP Uterus 5.1, notas Myometrial Invasion e LVI"},{"campo":["pT"],"so":["colon"],"t":"pT4a = serosa (peritônio visceral). Aderência macroscópica sem tumor na aderência, ao microscópio, é pT1–T4a pela profundidade da parede. Depósitos tumorais não alteram o pT; contam em N1c.","fonte":"CAP ColoRectal 4.4, nota Staging notes"},{"campo":["Espessura de Breslow","Espessura tumoral máxima em milímetros","Espessura do tumor"],"t":"Meça perpendicular à superfície, do alto da camada granulosa (ou do fundo da úlcera) até o ponto mais profundo de invasão. Não meça por extensão periadnexal, exceto se for o único foco; não inclua satélites, neurotropismo nem invasão vascular. Use micrômetro ocular calibrado.","fonte":"CAP Skin.Inv_Melanoma.Res 1.2, nota Breslow Thickness"},{"campo":["Ulceração","Extensão da ulceração"],"so":["melanoma"],"t":"Só vale ulceração tumoral (não traumática); a causada por biópsia prévia não conta. Em melanoma in situ, ulceração não altera o estágio. A extensão (largura ou % da largura do invasivo) prediz melhor que presença/ausência.","fonte":"CAP Skin.Inv_Melanoma.Res 1.2, nota Ulceration"},{"campo":["Microssatélite","Microssatelitose"],"t":"Foco microscópico de melanoma descontínuo, ao lado ou abaixo do primário, separado por estroma normal. Fibrose ou inflamação entre o nódulo e o tumor não vale, pode ser regressão. Sem tamanho ou distância mínima. Muda o N e leva a pensar em reexcisão se estiver na margem.","fonte":"CAP Skin.Inv_Melanoma.Res 1.2, nota Satellites and Microsatellites"},{"campo":["Linfócitos infiltrantes de tumor","Linfócitos infiltrantes do tumor"],"t":"Só conta o linfócito que rodeia e rompe células tumorais do componente invasivo. Ausente: nenhum linfócito ou sem infiltrar. Não brisk: infiltração focal ou não ao longo de toda a base. Brisk: infiltração difusa de toda a base ou permeação difusa do tumor.","fonte":"CAP Skin.Inv_Melanoma.Res 1.2, nota Tumor-Infiltrating Lymphocytes"},{"campo":["Regressão tumoral","Regressão","Extensão da regressão tumoral"],"t":"Substituição do tumor por inflamação linfo-histiocitária, adelgaçamento da epiderme e fibrose não lamelada com melanófagos e telangiectasia. Regressão na margem periférica sugere doença residual além da margem e leva a considerar reexcisão.","fonte":"CAP Skin.Inv_Melanoma.Res 1.2, nota Regression"},{"campo":["Nível de invasão"],"t":"Nível de Clark: prediz menos que mitoses e ulceração e não entra no pT. Espessura de Breslow é o dado principal.","fonte":"CAP Skin.Inv_Melanoma.Res 1.2, nota Pathologic Staging"},{"campo":["Disseminação através de espaços aéreos"],"t":"STAS: grupos micropapilares, ninhos sólidos ou células isoladas além da borda do tumor, dentro de espaços aéreos do parênquima vizinho. É fator prognóstico independente (pior após ressecção limitada). Não entra na medida do tamanho. Diferencie de artefato de corte.","fonte":"CAP Lung 5.1, nota Histologic Type (STAS)"},{"campo":["Classificação do adenocarcinoma","Padrão histológico"],"t":"Classifique pelo padrão predominante e liste os demais em passos de 5%. Grau IASLC: G1 lepídico com menos de 20% de padrão de alto grau; G2 acinar ou papilar com menos de 20%; G3 qualquer tumor com 20% ou mais de sólido, micropapilar, cribriforme ou glandular complexo.","fonte":"CAP Lung 5.1, nota Histologic Grade (IASLC)"},{"campo":["Invasão da pleura visceral"],"t":"Presente se o tumor passa da camada elástica externa da pleura visceral (PL1) ou chega à superfície (PL2). Elástica (EVG) resolve os casos duvidosos. Em tumor até 3 cm muda pT1 para pT2a. Nódulo pleural não contíguo é M1a.","fonte":"CAP Lung 5.1, nota Visceral Pleural Invasion"},{"campo":["Tamanho do tumor invasivo"],"t":"Adenocarcinoma não mucinoso com componente lepídico: o pT usa só o tamanho do invasivo (qualquer padrão que não seja lepídico, ou células em estroma miofibroblástico). Se o invasivo não for um foco único, estime % invasiva x tamanho total. STAS não conta.","fonte":"CAP Lung 5.1, nota Tumor Size"},{"campo":["Extensão extratireoidiana"],"t":"A tireoide não tem cápsula bem definida e gordura pode existir dentro da glândula, então só gordura não basta. Extensão microscópica não aumenta mais o pT. pT3b exige extensão macroscópica a músculo estriado (confira macro e imagem). Microscópica ainda é relevante no relato.","fonte":"CAP Thyroid 4.4, nota Extrathyroidal Extension"},{"campo":["Invasão capsular","Invasão da cápsula tumoral"],"t":"Sem consenso: alguns exigem transgressão completa da cápsula, outros não. Inclua toda a periferia da cápsula e o parênquima adjacente, use níveis, e considere o efeito de biópsia prévia, que pode confundir.","fonte":"CAP Thyroid 4.4, nota Capsular Invasion"},{"campo":["Invasão miometrial","Espessura miometrial","Comentário sobre a invasão miometrial"],"so":["endometrio"],"t":"Estime da junção endomiometrial ao ponto mais profundo, em relação à espessura do miométrio: metade interna = pT1a, externa = pT1b. Cuidado com adenomiose (se o mais profundo está na metade externa, pT1b com comentário), segmento uterino inferior e padrão MELF.","fonte":"CAP Uterus 5.1, nota Myometrial Invasion"},{"campo":["Grau FIGO","Grau histológico"],"so":["endometrio"],"t":"Só o endometrioide é graduado: grau 1 até 5% de crescimento sólido não escamoso, grau 2 6–50%, grau 3 mais de 50%. Atipia nuclear grave em mais de 50% sobe um grau. Todos os não endometrioides são alto grau. Binário: baixo (G1–2) x alto (G3).","fonte":"CAP Uterus 5.1, nota Histologic Grade"},{"campo":["Classificação molecular","Grau histológico-molecular integrado"],"t":"POLE mutado (~7%, melhor prognóstico), MSI-H/MMR deficiente (~28%), baixa cópia/TP53 selvagem (~39%) e alta cópia/TP53 anormal (~26%, pior). Na prática (ProMisE): POLE + IHQ de MMR + p53.","fonte":"CAP Uterus 5.1, nota Molecular Classification"},{"campo":["p53","Imuno-histoquímica para p53"],"t":"p53 selvagem: coloração nuclear de intensidade variável. Anormal (mutação): superexpressão forte difusa, ausência total (nulo) ou citoplasmática. Raro: mutação com padrão selvagem. Subclonal anormal existe e pede comentário.","fonte":"CAP Uterus 5.1, nota p53 IHC"},{"campo":["Invasão do estroma cervical","Comprometimento cervical","Porcentagem da parede cervical comprometida"],"t":"Invasão do estroma cervical por carcinoma de endométrio = pT2 / FIGO II. Procure resposta desmoplásica ou arquitetura alterada em relação às glândulas endocervicais normais.","fonte":"CAP Uterus 5.1, nota Cervical Stromal Invasion"},{"campo":["Profundidade de invasão estromal","Extensão da profundidade da invasão estromal"],"so":["colo-res"],"t":"Mede-se da base do epitélio de origem (superfície ou glândula endocervical envolvida por HSIL) até o ponto mais profundo de invasão. Define o subestádio do estágio I (FIGO 2018).","fonte":"CAP Cervix 5.1, nota Depth of Invasion"},{"campo":["Extensão horizontal da invasão estromal","Maior extensão horizontal"],"t":"Opcional: não subdivide mais o estágio I (FIGO 2018, AJCC 2020), mas a coleta é incentivada. Pode ser longitudinal (superior-inferior) ou circunferencial.","fonte":"CAP Cervix 5.1, nota Horizontal Extent"},{"campo":["Padrão de invasão de Silva","Sistema de Silva para invasão","Pior padrão de invasão"],"t":"Só para adenocarcinoma endocervical associado ao HPV. A: glândulas bem delimitadas, sem invasão destrutiva, células isoladas ou LVI. B: invasão destrutiva localizada (grupos pequenos ou isolados em estroma desmoplásico/inflamado), sem sólido. C: invasão difusa com desmoplasia, confluente ou sólida.","fonte":"CAP Cervix 5.1, nota Silva Pattern of Invasion"},{"campo":["Momento da ruptura"],"t":"Distinga se o tumor está íntegro ou rompido, e se a ruptura foi antes ou durante a cirurgia: ela pode ter espalhado células na cavidade. Ruptura pré-operatória piorou mais a sobrevida livre de progressão.","fonte":"CAP Ovary_FT_Perit 1.5, nota Tumor Rupture"},{"campo":["Grau nucleolar OMS/ISUP","Grau histológico"],"so":["rim"],"t":"Gradue pelo pior grau em um único campo de grande aumento, não pelo padrão predominante. G1–3 pelo nucléolo (G1 inconspícuo, G2 visível em 400x, G3 evidente em 100x); G4 = pleomorfismo extremo, células gigantes, rabdoide ou sarcomatoide. Validado só para células claras e papilar; nos demais, descrição.","fonte":"CAP Kidney 4.3, nota Histologic Grade"},{"campo":["Diferenciação sarcomatoide","Diferenciação rabdoide","Aspectos rabdoides","Aspectos sarcomatoides"],"t":"Presença de diferenciação sarcomatoide ou rabdoide põe o tumor em grau 4 OMS/ISUP. Relate presença e fração do tumor.","fonte":"CAP Kidney 4.3, nota Histologic Grade"},{"campo":["Muscular própria na amostra","Muscular própria"],"t":"Em RTU, diga se o material tem músculo detrusor. Sem muscular própria não dá para excluir invasão muscular (pT2), e a profundidade fica limitada à lâmina própria. Cuidado: muscular da mucosa não é detrusor."},{"campo":["Profundidade de invasão"],"t":"Meça perpendicularmente do ponto de referência que o protocolo define até o ponto mais profundo da invasão. Em cavidade oral, a DOI parte da membrana basal do epitélio normal vizinho e define o pT (AJCC 8); em tumor ulcerado a espessura subestima a profundidade real.","fonte":"CAP HN.Oral 4.3, nota Depth of Invasion"},{"campo":["Margens para carcinoma invasivo","Margens"],"t":"Margem positiva = tumor na tinta. Relate a distância mínima (mm) e qual margem. Margens orientadas (tinta de cores, fios) permitem direcionar reexcisão.","fonte":"CAP Breast.Invasive.Res 4.11, nota L"},{"campo":["Classificação modificada","Descritor TNM"],"t":"m: vários tumores primários sincrônicos no mesmo órgão (o pT vem do maior). y: tumor já tratado antes da cirurgia (neoadjuvância); a categoria reflete o que sobrou, não o estágio inicial. r: recidiva após intervalo livre de doença. Segundo primário fora da janela (cerca de 4 meses) não leva y.","fonte":"CAP Breast.Invasive.Res 4.11, nota pTNM (Multiple tumors, y, r)"},{"campo":["Estado dos linfonodos regionais"],"t":"'Livres' só vale se houve linfonodo regional examinado e nenhum tem tumor. Sem nó enviado ou encontrado, o pN fica não atribuído (não é pN0). O N vem do tamanho da metástase e não do nó; CTI não conta como positivo; depósitos tumorais seguem a regra do órgão.","fonte":"CAP Breast.Invasive.Res 4.11, nota M e pN"},{"campo":["Integridade do espécime"],"t":"Espécime fragmentado ou aberto limita a medida do tumor e a avaliação de margens: descreva e evite afirmar margem livre. Em fragmentos de um mesmo tumor, considere que o tumor pode ter sido transeccionado, sem inferir multifocalidade.","fonte":"CAP Breast.Invasive.Res 4.11, nota B (Transection of a single carcinoma)"},{"campo":["Múltiplos sítios primários"],"t":"Mais de um primário sincrônico no mesmo órgão: o pT usa o maior (ou o mais invasivo) com o sufixo (m); cada tumor precisa de descrição própria se tiver tipo, grau ou biomarcadores diferentes.","fonte":"CAP Breast.Invasive.Res 4.11, nota pTNM (Multiple tumors)"},{"campo":["Tamanho agregado, soma de todos os focos de carcinoma invasivo","Componente invasivo como porcentagem do tumor total"],"t":"Em carcinoma invasivo multifocal associado a neoplasia intraductal ou cística (IPMN, mucinosa cística, papilar intracolecística), registre o maior foco, a soma de todos os focos invasivos e/ou a % de invasivo no tumor macroscópico. O pT usa o foco mais profundo.","fonte":"CAP Panc.Exo 4.3 e Gallbladder 4.3, notas sobre componente invasivo"},{"campo":["Margem do colo pancreático","Margem da artéria mesentérica superior","Margem do colédoco","Margem do sulco da VMS / veia porta","Margem mais próxima e distância"],"so":["pancreas"],"t":"CAP: tumor na margem ou a até 1 mm dela é margem positiva (R1 por esse critério; o limiar de 0 mm costuma ser citado em outras diretrizes). Colo pancreático e colédoco: cortes em face (en face). Diga qual margem e a distância.","fonte":"CAP Panc.Exo 4.3, nota Margins"},{"campo":["Escore de Allred","Sistema de escore"],"so":["mama-bmk"],"t":"Allred = proporção de núcleos (0–5) + intensidade (0–3), total de 0 a 8; positivo com 3 ou mais. O ASCO/CAP 2020 considera positivo qualquer RE/RP em 1% ou mais; informe a porcentagem."},{"campo":["Controle interno"],"so":["mama-bmk"],"t":"Células epiteliais normais da mama ou outro tecido interno da lâmina com marcação esperada validam o teste. Resultado negativo ou baixo sem controle interno positivo não é confiável: repita ou ressalve."},{"campo":["Escore 0"],"so":["mama-bmk"],"t":"HER2 0 com coloração de membrana: incompleta, tênue, em até 10% das células tumorais. Difere do 0 sem nenhuma marcação; informe a subcategoria quando o campo pedir.","fonte":"CAP Breast.Bmk 1.6, tabela de escore IHC"},{"campo":["Necrose do CDIS"],"so":["mama"],"t":"Central (comedo): necrose expansiva no centro do ducto, visível em pequeno aumento, com fantasmas celulares e debris cariorréticos. Focal (puntiforme): focos pequenos ou células isoladas (<10%). Secreção também calcifica, mas não tem debris nucleares.","fonte":"CAP Breast.DCIS 4.5, nota Necrosis"},{"campo":["Estratificação de risco"],"so":["gist"],"t":"Risco do GIST (Miettinen/AFIP) depende de localização, tamanho, mitoses por 5 mm2 e ruptura. Em biópsia é pouco confiável: pode faltar 5 mm2 de tumor e o hotspot.","fonte":"CAP GIST 4.4, nota Histologic Grade"},{"campo":["Invasão angiolinfática"],"so":["mama"],"t":"Êmbolo tumoral em espaço com endotélio, fora da borda do tumor (a maioria a até 1 mm). Pode simular CDIS quando preenche o linfático; retração do estroma imita porque copia o contorno do tumor. Focal x extensa não tem definição consensual: a máscara usa 1–2 vasos num bloco (focal) x mais de 2 vasos ou 2+ blocos.","fonte":"CAP Breast.Invasive.Res 4.11, nota I"},{"campo":["Extensão tumoral"],"opcao":["Estende-se ao seio renal*"],"t":"Tumor no seio renal: em contato com a gordura do seio, infiltrando tecido frouxo do seio além do parênquima, ou em qualquer espaço com endotélio do seio (linfático, veia). Amostre generosamente, sobretudo em tumores de 7 cm ou mais: em mais de 90% deles há invasão do seio.","fonte":"CAP Kidney 4.3, nota Tumor Extension (Renal Sinus)"},{"campo":["Implantes peritoniais","Implantes peritoneais","Implantes / metástases peritoneais","Comprometimento do peritônio/líquido ascítico"],"t":"Amostre todo implante visível. Omento macroscopicamente normal também deve ser amostrado no estadiamento; após quimioterapia neoadjuvante, 4 a 6 cortes das áreas mais alteradas permitem avaliar a resposta. Registre o maior foco peritoneal e se é pélvico ou extrapélvico.","fonte":"CAP Ovary_FT_Perit 1.5, nota Omentum"},{"campo":["Focalidade","Focalidade do tumor","Focalidade tumoral"],"t":"Unifocal = um único foco de tumor; multifocal = mais de um. Informe o número de focos e qual é o maior. Se os focos diferem em tipo, grau ou biomarcadores, descreva cada um. Vários tumores primários no mesmo órgão levam o sufixo (m) no pT.","fonte":"CAP Breast.Invasive.Res 4.11, nota B (Tumor Focality)"},{"campo":["Interpretação da IHQ"],"t":"Perda de expressão nuclear de qualquer proteína MMR com controle interno positivo = MMR deficiente. Perda de MLH1+PMS2 pede metilação do promotor de MLH1 e/ou BRAF V600E (cólon): se presente, causa esporádica provável; se ausente, pensar em Lynch. Perda de MSH2+MSH6 ou isolada de MSH6/PMS2 sugere Lynch.","fonte":"CAP DNA.MMR.Bmk 1.0, interpretação"},{"campo":["Margem comprometida por carcinoma invasivo","Margem comprometida por tumor","Margem do espécime comprometida por tumor invasivo","Margem comprometida por carcinoma","Margem mais próxima do carcinoma invasivo","Margem mais próxima do tumor","Margem do espécime mais próxima do tumor invasivo","Margens do espécime para tumor invasivo","Margens para tumor invasivo","Margem mais próxima do tumor invasivo","Margem mais próxima do carcinoma","Margens periféricas","Margem profunda"],"t":"Positiva = tumor na tinta; liste TODAS as margens positivas. 'Mais próxima' só se aplica quando a margem está livre; informe a distância em mm. Margens orientadas (tinta de cores, fios) permitem direcionar a reexcisão.","fonte":"CAP Breast.Invasive.Res 4.11, nota L (Margins)"},{"campo":["Margens para tumor não invasivo","Margem do espécime comprometida por tumor não invasivo","Margem comprometida por HSIL","Margens do espécime para tumor não invasivo","Margem comprometida por AIS","Margens para HSIL ou AIS","Margens para neoplasia intraepitelial de alto grau e/ou displasia de alto grau","Margem comprometida por neoplasia intraepitelial de alto grau e/ou displasia de alto grau","Margem comprometida por displasia de alto grau e/ou neoplasia intraepitelial de alto grau","Margens para displasia e neoplasia intraepitelial","Margens para carcinoma in situ / carcinoma urotelial papilar não invasivo"],"t":"Relate o componente in situ (CDIS, carcinoma in situ, displasia de alto grau) na margem separadamente do invasivo. Na mama, CDIS na tinta também torna a margem positiva; no CAP o status final de margem vale para invasivo e CDIS.","fonte":"CAP Breast.Invasive.Res 4.11, nota L"},{"campo":["Distância do CDIS à margem mais próxima"],"t":"Meça em mm até a tinta. O consenso SSO-ASTRO-ASCO adota 2 mm como margem adequada para CDIS tratado com cirurgia conservadora e radioterapia. Peça muito comprimida na radiografia pode falsear a distância.","fonte":"CAP Breast.Invasive.Res 4.11, nota L (referência Morrow 2016)"},{"campo":["Maior percentual de fragmento comprometido","Porcentagem do tecido prostático total comprometido por neoplasia","Total de milímetros lineares de tecido de biópsia por agulha"],"t":"Extensão do tumor na biópsia: % do cilindro ocupada pelo tumor (ou mm lineares de tumor sobre mm de tecido). Informe o maior % em um único cilindro e o total; é dado de decisão em vigilância ativa."},{"campo":["Invasão"],"so":["bexiga"],"t":"Lâmina própria = pT1; muscular própria (detrusor) = pT2. Cuidado: a muscular da mucosa (feixes finos e irregulares) não é detrusor, e cautério ou corte tangencial dificultam. Se não há músculo no material, não se exclui pT2."},{"campo":["Extensão da invasão da lâmina própria"],"so":["bexiga"],"t":"Quantifique a invasão da lâmina própria (mm ou relação com a muscular da mucosa): em pT1 a extensão da invasão tem valor prognóstico. Descreva padrão (nódulos, grupos, células isoladas) quando houver."},{"campo":["Status de POLE"],"so":["endometrio"],"t":"Só mutação patogênica no domínio exonuclease (hotspots) define o grupo POLE-mutado (ultramutado, ~7%, prognóstico em geral excelente). Variante de significado incerto não classifica. O tumor pode lembrar carcinoma seroso.","fonte":"CAP Uterus 5.1, nota Molecular Classification"},{"campo":["Teste de mutação de TP53"],"so":["endometrio"],"t":"Mutação de TP53 corresponde ao padrão p53 anormal por IHQ (grupo de alta cópia, prognóstico pior). Discordância entre IHQ e sequenciamento é rara: revise o padrão da IHQ e o controle.","fonte":"CAP Uterus 5.1, nota p53 IHC"},{"campo":["Profundidade da invasão da submucosa","Invasão da submucosa","Extensão da invasão da submucosa"],"so":["colon"],"t":"Em pT1, meça a profundidade em mm a partir da muscular da mucosa (em pólipo pediculado, use o nível de Haggitt). Profundidade e largura da invasão, brotamento, grau e invasão vascular orientam a necessidade de ressecção complementar.","fonte":"CAP ColoRectal 4.4, nota Haggitt (referência)"},{"campo":["Grau histológico"],"so":["pancreas"],"t":"Pâncreas exócrino: grau 3 é fator prognóstico desfavorável. O esquema de Kloeppel combina diferenciação glandular, produção de mucina, mitoses e pleomorfismo nuclear; não há diferença de valor preditivo entre os esquemas comparados.","fonte":"CAP Panc.Exo 4.3, nota Histologic Grade"},{"campo":["Nível de invasão","Nível de Clark"],"so":["melanoma"],"t":"Nível de Clark prediz menos que Breslow, ulceração e mitoses e não define o T. Registre, mas apoie-se na espessura de Breslow.","fonte":"CAP Skin.Inv_Melanoma.Res 1.2, nota Pathologic Staging"}];
const COERENCIA_DADOS = {"regras":[{"termos":["pérolas córneas","pontes intercelulares","disceratose"],"contra":["adenocarcinoma","melanoma","linfoma","sarcoma"],"motivo":"são achados de diferenciação escamosa e o diagnóstico do caso não é escamoso."},{"termos":["formação de glândulas","estruturas glandulares","mucina intracitoplasmática","células em anel de sinete"],"contra":["carcinoma de células escamosas","carcinoma epidermoide","carcinoma espinocelular","melanoma","linfoma","sarcoma"],"motivo":"são achados de diferenciação glandular e o diagnóstico do caso não é glandular."},{"termos":["ninhos juncionais","melanócitos atípicos","células névicas","melanina intracitoplasmática"],"contra":["adenocarcinoma","carcinoma de células escamosas","carcinoma ductal","carcinoma lobular","linfoma"],"motivo":"são achados melanocíticos e o diagnóstico do caso é de outra linhagem."},{"termos":["células de reed-sternberg","células de hodgkin","centroblastos","imunoblastos"],"contra":["adenocarcinoma","carcinoma de células escamosas","carcinoma ductal","carcinoma lobular","melanoma"],"motivo":"são achados de linfoma e o diagnóstico do caso é de outra linhagem."},{"termos":["matriz osteoide","osteoblastos atípicos"],"contra":["adenocarcinoma","carcinoma de células escamosas","carcinoma ductal","carcinoma lobular","melanoma","linfoma"],"motivo":"matriz osteoide indica tumor ósseo e o diagnóstico do caso é de outra linhagem."},{"termos":["rabdomioblastos","estriações transversais"],"contra":["adenocarcinoma","carcinoma de células escamosas","carcinoma ductal","carcinoma lobular","melanoma"],"motivo":"são achados de diferenciação muscular esquelética e o diagnóstico do caso é de outra linhagem."},{"termos":["corpúsculos de psammoma"],"contra":["linfoma","melanoma"],"motivo":"psamomas não fazem parte do diagnóstico do caso; confira o tipo histológico."},{"termos":["glândulas mucosas","células caliciformes"],"contra":["carcinoma de células escamosas","carcinoma epidermoide","papiloma escamoso"],"motivo":"são achados glandulares e o diagnóstico do caso é escamoso."},{"termos":["granulomas epitelioides"],"contra":["carcinoma ductal in situ"],"motivo":"granulomas não combinam com o diagnóstico do caso; confira o texto."},{"termos":["células ganglionares","neurópilo"],"contra":["adenocarcinoma","carcinoma de células escamosas","carcinoma ductal","carcinoma lobular","melanoma"],"motivo":"são achados de tecido nervoso e o diagnóstico do caso é de outra linhagem."},{"termos":["núcleos em vidro fosco","fendas nucleares","pseudoinclusões nucleares"],"contra":["carcinoma de células escamosas","carcinoma ductal","carcinoma lobular","melanoma","linfoma"],"motivo":"são achados do carcinoma papilar da tireoide e o diagnóstico do caso é de outra linhagem."}],"orgaos":{"próstata":["escore de gleason","padrão de gleason","grupo de grau isup"],"mama":["grau de nottingham","escore de nottingham","grau histológico de nottingham"],"pele":["nível de clark","níveis de clark"],"testículo":["túbulos seminíferos","neoplasia de células germinativas in situ"],"tireoide|glândula tireoide":["folículos tireoidianos","cápsula tireoidiana"],"rim":["glomérulos","túbulos contorcidos"],"ovário":["corpo lúteo","folículos ovarianos"],"pulmão":["pneumócitos","padrão lepídico"]}};
/* ================= utilidades ================= */
const $ = id => document.getElementById(id);
const store = {
  get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },
  set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
};
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const fold = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim();
const nowIso = () => new Date().toISOString();
const fmtNum = v => String(v).replace(".", ",");
let sample = null, db = null;

/* ================= protocolos: parser ================= */
function parseProto(block){
  const p = { id:"", titulo:"", grupo:"Outros", cap:"", calc:"", secs:[], notas:[], texto: block.trim() };
  let sec = null, se = null;   // se: condição "?se Pai = a | b" que vale para o campo da linha seguinte
  for (const raw of block.split("\n")){
    const l = raw.trim(); if (!l) continue;
    let m = l.match(/^\?se\s+(.+?)\s+=\s+(.+)$/);
    if (m){ se = { pai: m[1].trim().replace(/\*$/, "").trim(), ops: m[2].split("|").map(s => { s = s.trim(); const k = s.indexOf(" = "); return k < 0 ? s : s.slice(0, k).trim(); }).filter(Boolean) }; continue; }
    m = l.match(/^@nota(\?)?\s+(.+)$/);
    if (m){ p.notas.push({ texto: m[2].trim(), on: !m[1] }); continue; }
    m = l.match(/^@ref\s+(.+)$/);
    if (m){ (p.refs = p.refs || []).push(m[1].trim()); continue; }
    m = l.match(/^@micro\s+(?:\[([^\]]*)\]\s*)?(.*)$/);   // "@micro [Nome] <p>…": o nome só serve ao seletor de variante, nunca vai ao laudo
    if (m){ (p.micros = p.micros || []).push(m[2].trim()); (p.microNomes = p.microNomes || []).push((m[1] || "").trim()); if (!p.micro) p.micro = m[2].trim(); continue; }
    /* guia "o que procurar": uma linha por item */
    m = l.match(/^@(essencial|desejavel)\s+(.+)$/);
    if (m){ (p[m[1]] = Array.isArray(p[m[1]]) ? p[m[1]] : []).push(m[2].trim()); continue; }
    m = l.match(/^@dif\s+(.+?)\s+=\s+(.+)$/);
    if (m){ (p.dif = Array.isArray(p.dif) ? p.dif : []).push({ nome: m[1].trim(), t: m[2].trim() }); continue; }
    m = l.match(/^@subtipo\s+(.+?)\s+=\s+(.+)$/);
    if (m){
      const k = m[2].indexOf(">>"), fr = k < 0 ? "" : m[2].slice(k + 2).trim(), v = fr.match(/^variante\s*:\s*(.+)$/i);
      (p.subtipos = p.subtipos || []).push({ nome: m[1].trim(), como: (k < 0 ? m[2] : m[2].slice(0, k)).trim(), frase: v ? "" : fr, variante: v ? v[1].trim() : "", imgs: [] }); continue;
    }
    m = l.match(/^@img\s+(\S+?)\s*(?:=\s*(.*))?$/);
    if (m){ const im = { arq: m[1], leg: (m[2] || "").trim() }, st = p.subtipos && p.subtipos[p.subtipos.length - 1]; if (st) st.imgs.push(im); else (p.imgs = p.imgs || []).push(im); continue; }
    m = l.match(/^@incompativel\s+(.+?)\s+=\s+(.+)$/);
    if (m){ (p.incompativel = Array.isArray(p.incompativel) ? p.incompativel : []).push({ termos: m[1].split(";").map(s => s.trim()).filter(Boolean), motivo: m[2].trim() }); continue; }
    m = l.match(/^@(\w+)\s+(.*)$/);
    if (m){ p[m[1]] = m[2].trim(); continue; }
    m = l.match(/^##\s*(.+)$/);
    if (m){ sec = { nome:m[1].trim(), fields:[] }; p.secs.push(sec); se = null; continue; }
    m = l.match(/^(.+?)\s+(::|:)\s+(.+)$/);
    if (!m) continue;
    if (!sec){ sec = { nome:"", fields:[] }; p.secs.push(sec); }
    let label = m[1].trim(), req = false;
    if (label.endsWith("*")){ req = true; label = label.slice(0,-1).trim(); }
    const spec = m[3].trim(), f = { label, req, multi: m[2] === "::", type:"opt", unit:"", opts:[] };
    let n = spec.match(/^#\s*(.*)$/);
    if (n){ const [u, ...alt] = n[1].split("|").map(s => s.trim()); f.type = "num"; f.unit = u; f.opts = alt.filter(Boolean); }   // "# cm | Não aplicável": número ou uma das alternativas
    else if (/^_{2,}$/.test(spec)) f.type = "text";
    else {
      f.defs = {};
      f.opts = spec.split("|").map(s => s.trim()).filter(Boolean).map(o => { const k = o.indexOf(" = "); if (k < 0) return o; const c = o.slice(0, k).trim(); f.defs[c] = o.slice(k + 3).trim(); return c; });
    }
    if (se){ f.se = se; se = null; }
    sec.fields.push(f);
  }
  return p;
}
function splitProtos(text){
  return text.split(/\n(?=@id\s)/).map(b => b.trim()).filter(b => b.startsWith("@id")).map(parseProto).filter(p => p.id);
}
const DEFAULTS = splitProtos($("protosDefault").textContent);
const DEF_BY_ID = Object.fromEntries(DEFAULTS.map(p => [p.id, p]));
let custom = {};           // id -> {texto, excluido}
let PROTOS = [];
function rebuildProtos(){
  const out = [];
  for (const d of DEFAULTS){
    const c = custom[d.id];
    if (c && c.excluido) continue;
    out.push(c && c.texto ? Object.assign(parseProto(c.texto), { id:d.id, editado:true }) : d);
  }
  for (const [id, c] of Object.entries(custom)){
    if (DEF_BY_ID[id] || c.excluido || !c.texto) continue;
    const p = parseProto(c.texto); p.id = id; p.editado = true; out.push(p);
  }
  PROTOS = out;
}
const GROUP_ORDER = ["Rotina","Mama","Próstata","Gastrointestinal","Pele","Endócrino","Ginecológico","Urológico","Cabeça e pescoço","Tórax","Ossos e partes moles","Sistema nervoso","Hematológico","Citologia","Biomarcadores","Geral"];
function groupRank(g){ const i = GROUP_ORDER.indexOf(g); return i < 0 ? 50 : i; }

/* ================= estado do caso ================= */
let cur = null;                      // protocolo atual
let vals = {}, spec = {};            // valores por rótulo; textos de "(especificar)"
let src = {};                        // origem do valor: "manual" | "ai" | "calc"
let notaSel = {};                    // notas padrão marcadas neste caso (índice → bool)
let caseId = store.get("sin.caseId") || null;
let caseInfo = { clin:"", mat:"", consenso:false };   // informações clínicas, material e consenso do caso
const allFields = p => p ? p.secs.flatMap(s => s.fields.map(f => Object.assign({ sec:s.nome }, f))) : [];
const needsSpec = o => /\(especificar/i.test(o);
const isRoutine = p => !!p && /^n[aã]o/i.test(p.sinoptico || "");
function temValor(f){
  const v = vals[f.label];
  if (v == null) return false;
  if (Array.isArray(v)) return v.length > 0;
  return String(v).trim() !== "";
}
function isFilled(f){ return temValor(f) && (!f.se || visivel(f)); }
/* campo condicional (?se Pai = a | b): visível quando o pai está respondido com uma das opções; pai sem resposta só deixa à mostra o filho que já tem valor */
function visivel(f, fundo = 0){
  if (!f.se || !cur || fundo > 6) return true;
  const pai = allFields(cur).find(x => fold(x.label) === fold(f.se.pai));
  if (!pai || pai.label === f.label) return true;
  if (!visivel(pai, fundo + 1)) return false;
  const v = vals[pai.label], a = (Array.isArray(v) ? v : v == null || v === "" ? [] : [v]).map(x => fold(x));
  if (!a.length) return temValor(f);
  return f.se.ops.some(o => a.includes(fold(o)));
}
/* valor de campo que ficou oculto sai de vals (cálculo e laudo nunca o leem) e volta se o campo reaparecer */
let reserva = {};
function aplicaCondicional(){
  if (!cur) return;
  const fs = allFields(cur).filter(f => f.se);
  for (let volta = 0; volta < 4; volta++){
    let mexeu = false;
    for (const f of fs){
      const vis = visivel(f), r = reserva[f.label], pre = f.label + "|";
      if (!vis && temValor(f)){
        const sp = {}; for (const k of Object.keys(spec)) if (k.startsWith(pre)){ sp[k] = spec[k]; delete spec[k]; }
        reserva[f.label] = { v: vals[f.label], src: src[f.label], sp };
        delete vals[f.label]; delete src[f.label]; mexeu = true;
      } else if (vis && r){
        if (!temValor(f)){ vals[f.label] = r.v; if (r.src) src[f.label] = r.src; Object.assign(spec, r.sp); mexeu = true; }
        delete reserva[f.label];
      }
    }
    if (!mexeu) break;
  }
}
function microTemplate(p, i){
  if (!p) return "";
  if (p.micros && p.micros.length > 1) return p.micros[i != null ? i : (p === cur ? microVar : 0)] || p.micro;
  if (p.micro) return p.micro;
  // máscara sem microscopia padrão: monta um texto corrido com lacunas a partir dos itens obrigatórios
  const parts = [];
  for (const s of p.secs){
    const fs = s.fields.filter(f => f.req && !/^p[TNM]$|^Descritor|^Sufixo/.test(f.label));
    if (!fs.length) continue;
    parts.push("<p>" + fs.map(f => {
      const g = f.type === "num" ? `{#${f.unit}}` : f.type === "text" ? "{__}" : "{" + (f.multi ? "+" : "") + f.opts.filter(o => !/^Outro/.test(o)).map(o => o.replace(/[{}|]/g, "").replace(/\s*\(especificar[^)]*\)/i, "")).join("|") + "}";
      return esc(f.label) + ": " + g;
    }).join(". ") + ".</p>");
  }
  return parts.join("");
}
/* ================= lista de protocolos ================= */
function renderList(target, onPick, filter){
  const box = $(target); box.innerHTML = "";
  const q = fold(filter || "").trim();
  const list = q
    ? (() => { const r = PROTOS.map(p => ({ p, s: maskScore(p, q) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s || groupRank(a.p.grupo) - groupRank(b.p.grupo)); const top = r.length ? r[0].s : 0; return r.filter(x => top < 40 || x.s >= 6).map(x => x.p); })()
    : PROTOS.slice().sort((a,b) => groupRank(a.grupo) - groupRank(b.grupo) || a.grupo.localeCompare(b.grupo));
  let g = null;
  if (q && list.length){ const h = document.createElement("div"); h.className = "pgroup"; h.textContent = "Mais parecidas com a busca"; box.append(h); }
  for (const p of list){
    if (!q && p.grupo !== g){ g = p.grupo; const h = document.createElement("div"); h.className = "pgroup"; h.textContent = g; box.append(h); }
    const b = document.createElement("button");
    b.type = "button"; b.className = "pitem"; b.dataset.id = p.id;
    b.setAttribute("aria-pressed", String(target === "plist" ? cur && cur.id === p.id : editId === p.id));
    const ver = (p.cap.match(/\d+\.\d+\.\d+\.\d+/) || [""])[0];
    const tag = (p.fonte ? " · PDF CAP" : p.editado ? " · editado" : "") + (p.micros && p.micros.length > 1 ? ` · ${p.micros.length} variantes` : "");
    b.innerHTML = `<span>${esc(p.titulo)}</span><small>${esc([q ? p.grupo : "", ver, ...tag.split(" · ").filter(Boolean)].filter(Boolean).join(" · "))}</small>`;
    b.onclick = () => onPick(p.id);
    if (target === "plist") b.ondblclick = () => { openProtoEditor(p.id); openModal("protoModal"); };
    box.append(b);
  }
  if (!list.length){ const e = document.createElement("p"); e.className = "hint"; e.style.padding = "8px"; e.textContent = "Nenhum protocolo com esse termo."; box.append(e); }
  if (q){ const f0 = box.querySelector(".pitem"); if (f0) f0.classList.add("kb"); }
}
/* teclado na busca: setas movem a seleção, Enter abre */
function kbMark(items, i){ items.forEach((b, k) => b.classList.toggle("kb", k === i)); if (items[i]) items[i].scrollIntoView({ block:"nearest" }); }
function kbNav(inputId, listId, onEnter){
  const inp = $(inputId);
  inp.addEventListener("keydown", e => {
    if (e.isComposing) return;
    const items = [...$(listId).querySelectorAll(".pitem")];
    if (e.key === "Escape" && inp.value){ e.preventDefault(); e.stopPropagation(); inp.value = ""; inp.dispatchEvent(new Event("input")); return; }
    if (!items.length) return;
    let i = items.findIndex(b => b.classList.contains("kb"));
    if (e.key === "ArrowDown" || e.key === "ArrowUp"){ e.preventDefault(); i = e.key === "ArrowDown" ? Math.min(items.length - 1, i + 1) : Math.max(0, i - 1); kbMark(items, i); }
    else if (e.key === "Home" && e.ctrlKey){ e.preventDefault(); kbMark(items, 0); }
    else if (e.key === "End" && e.ctrlKey){ e.preventDefault(); kbMark(items, items.length - 1); }
    else if (e.key === "Enter"){ e.preventDefault(); const b = items[i >= 0 ? i : 0]; if (b) onEnter ? onEnter(b) : b.click(); }
  });
}
let lastTpl = "", microVar = 0;
function selectProto(id, keep){
  const p = PROTOS.find(x => x.id === id); if (!p) return;
  const switching = !!(cur && cur.id !== id);
  if (!keep && switching){ vals = {}; spec = {}; src = {}; reserva = {}; notaSel = {}; notaEdit = {}; nocalc = new Set(); lastFilled = ""; }
  cur = p; store.set("sin.pid", id);
  if (!keep) microVar = 0;
  // microscopia: coloca a máscara padrão se a caixa estiver vazia ou ainda com a máscara anterior intacta
  const tpl = microTemplate(p);
  if (!keep){
    const prevHtml = $("micro").innerHTML, prevId = switching ? cur.id : null, touched = switching && microTouched();
    setMicro(tpl);
    if (touched){
      fillStatus(`A microscopia foi trocada pela máscara de ${p.titulo}. `);
      const b = document.createElement("button"); b.className = "btn small"; b.type = "button"; b.textContent = "Desfazer";
      b.onclick = () => { poeHtml($("micro"), prevHtml); gapCount(); saveDraft(); fillStatus("Texto anterior da microscopia recuperado."); };
      $("fillStatus").append(b);
    }
  }
  lastTpl = tpl; renderMicroVar();
  const routine = isRoutine(p);
  $("pTitle").textContent = p.grupo + " · " + p.titulo;
  $("pCap").textContent = /^sem protocolo/i.test(p.cap) ? p.cap : "Base: CAP " + p.cap + (p.fonte ? " · " + p.fonte : "") + (p.editado && !p.fonte ? " · editado" : "");
  $("microProto").textContent = p.titulo;
  $("checkLabel").textContent = routine ? "Diagnóstico" : "Checklist CAP";
  $("checkLegend").hidden = routine;
  $("prog").hidden = routine;
  if (!$("plist").querySelector(`.pitem[data-id="${id}"]`)) renderList("plist", selectProto, $("busca").value);
  $("plist").querySelectorAll(".pitem").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
  renderNotas(); renderForm(); saveDraft(); gapCount();
}
function microTouched(){ return [...$("micro").querySelectorAll(".gap")].some(g => g.dataset.f) || microRealText().replace(/\s+/g, " ").trim() !== nodeText(caixaHtml(tplToHtml(lastTpl)), () => "").replace(/\s+/g, " ").trim(); }
function notaDefault(i){ return !!(cur && cur.notas[i] && cur.notas[i].on && cfg.notasOn); }
let notaEdit = {};                  // textos de nota alterados só neste caso (índice → texto)
function renderNotas(){
  const box = $("notasBox"); box.innerHTML = "";
  if (!cur) return;
  cur.notas.forEach((n, i) => {
    const l = document.createElement("label"); if (notaEdit[i] != null) l.classList.add("custom");
    const c = document.createElement("input"); c.type = "checkbox"; c.checked = notaSel[i] ?? notaDefault(i);
    c.onchange = () => { notaSel[i] = c.checked; saveDraft(); };
    const t = document.createElement("span"); t.className = "t"; t.textContent = notaEdit[i] ?? n.texto;
    const x = document.createElement("button"); x.type = "button"; x.className = "x"; x.textContent = "✕"; x.title = "Remover esta nota da máscara"; x.setAttribute("aria-label", "Remover nota");
    x.onclick = e => { e.preventDefault(); e.stopPropagation(); if (!confirmArmEl(x, "remover?")) return; saveMaskNotas(cur.notas.filter((_, k) => k !== i)); };
    l.append(c, t, x);
    l.addEventListener("dblclick", e => { e.preventDefault(); editNota(l, i); });
    box.append(l);
  });
  extraNotas().forEach((n, k) => {
    const l = document.createElement("label"); l.classList.add("custom", "extra"); l.title = "Nota só deste caso";
    const c = document.createElement("input"); c.type = "checkbox"; c.checked = n.on !== false;
    c.onchange = () => { n.on = c.checked; saveDraft(); };
    const t = document.createElement("span"); t.className = "t"; t.textContent = n.texto;
    const x = document.createElement("button"); x.type = "button"; x.className = "x"; x.textContent = "✕"; x.title = "Remover esta nota do caso"; x.setAttribute("aria-label", "Remover nota");
    x.onclick = e => { e.preventDefault(); e.stopPropagation(); extraNotas().splice(k, 1); saveDraft(); renderNotas(); };
    l.append(c, t, x);
    l.addEventListener("dblclick", e => { e.preventDefault(); editNota(l, "x" + k); });
    box.append(l);
  });
  renderImuno(); autoImuno(); syncCaseInfo();
}
function renderNotasAll(){ renderNotas(); }
function extraNotas(){ if (!Array.isArray(notaEdit._extra)) notaEdit._extra = []; return notaEdit._extra; }
function confirmArmEl(el, label){
  if (el.dataset.arm){ delete el.dataset.arm; return true; }
  const old = el.textContent; el.dataset.arm = "1"; el.textContent = label; el.style.opacity = 1;
  setTimeout(() => { if (el.dataset.arm){ delete el.dataset.arm; el.textContent = old; el.style.opacity = ""; } }, 3000);
  return false;
}
function editNota(l, i, isNew){
  const xk = typeof i === "string" && i[0] === "x" ? +i.slice(1) : null;   // nota só deste caso
  const n = xk != null ? extraNotas()[xk] : cur.notas[i] || { texto:"", on:true };
  if (xk != null) i = "_x";
  l.innerHTML = ""; l.onclick = null;
  const ta = document.createElement("textarea"); ta.className = "field ed"; ta.value = notaEdit[i] ?? n.texto; ta.setAttribute("aria-label", "Texto da nota");
  const bar = document.createElement("div"); bar.className = "nbar";
  const mk = (txt, cls, fn) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn small " + cls; b.textContent = txt; b.onclick = e => { e.preventDefault(); e.stopPropagation(); fn(); }; bar.append(b); return b; };
  mk("Usar só neste caso", "", () => {
    const v = ta.value.trim();
    if (xk != null){ if (v) Object.assign(n, { texto:v, on:true }); else extraNotas().splice(xk, 1); }
    else if (isNew){ if (v) extraNotas().push({ texto:v, on:true }); }
    else { if (v && v !== n.texto) notaEdit[i] = v; else delete notaEdit[i]; notaSel[i] = true; }
    saveDraft(); renderNotas();
  });
  mk(isNew || xk != null ? "Adicionar à máscara" : "Salvar na máscara", "primary", () => {
    const v = ta.value.trim(); if (!v) return;
    const list = cur.notas.map(x => ({ ...x }));
    if (isNew || xk != null) list.push({ texto:v, on:true }); else list[i] = { ...list[i], texto:v };
    if (xk != null) extraNotas().splice(xk, 1);
    delete notaEdit[i]; notaSel[isNew || xk != null ? list.length - 1 : i] = true; saveMaskNotas(list);
  });
  mk("Cancelar", "ghost", () => renderNotas());
  const pad = document.createElement("span");
  l.append(pad, ta, bar);
  ta.addEventListener("click", e => e.preventDefault());
  ta.addEventListener("keydown", e => { e.stopPropagation(); if (e.key === "Escape") renderNotas(); });
  ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
}
$("notaAdd").onclick = () => {
  if (!cur) return;
  const l = document.createElement("label"); $("notasBox").append(l); editNota(l, cur.notas.length, true);
};
async function saveMaskNotas(list){
  const lines = cur.texto.split("\n").filter(x => !/^@nota\??\s/.test(x));
  const hi = lines.reduce((k, x, j) => /^@/.test(x) ? j : k, 0) + 1;
  lines.splice(hi, 0, ...list.map(n => (n.on ? "@nota " : "@nota? ") + n.texto.replace(/\n+/g, " ")));
  const id = cur.id; await persistCustom(id, { texto: lines.join("\n") });
  cur = PROTOS.find(p => p.id === id) || cur;
  renderNotas(); saveDraft(); fillStatus("Notas padrão da máscara atualizadas.", "ok");
}
function notasText(){
  if (!cur) return [];
  return cur.notas.map((n, i) => (notaSel[i] ?? notaDefault(i)) ? (notaEdit[i] ?? n.texto) : null).filter(Boolean)
    .concat(extraNotas().filter(n => n.on !== false).map(n => n.texto), [imunoNota()].filter(Boolean));
}
/* ================= checklist ================= */
function renderForm(){
  const box = $("form"), scroll = box.closest(".pbody"), st = scroll ? scroll.scrollTop : 0;
  const closed = new Set([...box.querySelectorAll("details.sec:not([open])")].map(d => d.dataset.i));
  box.innerHTML = "";
  if (!cur) return;
  aplicaCondicional();
  cur.secs.forEach((s, si) => {
    const d = document.createElement("details"); d.className = "sec"; d.open = !closed.has(String(si)); d.dataset.i = si;
    d.innerHTML = `<summary>${esc(s.nome || "Campos")}<span class="cnt" data-cnt="${si}"></span></summary>`;
    const body = document.createElement("div"); body.className = "sec-body";
    s.fields.forEach(f => body.append(fieldRow(f)));
    d.append(body); box.append(d);
  });
  refreshState();
  if (scroll) scroll.scrollTop = st;
}
function setVal(f, v, origin){
  if (v == null || v === "" || (Array.isArray(v) && !v.length)){ if (src[f.label] === "calc") nocalc.add(f.label); delete vals[f.label]; delete src[f.label]; }
  else { vals[f.label] = v; src[f.label] = origin || "manual"; }
}
function fieldRow(f){
  const row = document.createElement("div"); row.className = "frow" + (f.se ? " filho" : ""); row.dataset.label = f.label; row.hidden = !visivel(f);
  const lab = document.createElement("div"); lab.className = "flab";
  lab.innerHTML = `<span>${esc(f.label)}${f.req && !isRoutine(cur) ? '<span class="req" title="Obrigatório no CAP">*</span>' : ""}</span><span class="badge" hidden></span>`;
  const ctl = document.createElement("div"); ctl.className = "fctl";
  const id = "f_" + Math.abs(hash(f.label)).toString(36);
  const hasDefs = f.defs && Object.keys(f.defs).length;
  const long = f.opts.some(o => o.length > 26) || f.opts.join("").length > 110;
  if (f.type === "num"){
    ctl.innerHTML = `<div class="numrow"><input class="field" id="${id}" type="text" inputmode="decimal" autocomplete="off" aria-label="${escAttr(f.label)}"><span class="meta">${esc(f.unit)}</span></div>`;
    const inp = ctl.querySelector("input"), alt = f.opts.length ? document.createElement("div") : null;
    inp.value = vals[f.label] != null && !f.opts.includes(vals[f.label]) ? fmtNum(vals[f.label]) : "";
    inp.oninput = () => { setVal(f, inp.value.trim().replace(",", ".")); if (alt) syncChips(alt, f); changed(true); };
    if (alt){   // alternativas ao número ("Não pode ser determinado"): chip ao lado; um limpa o outro
      ctl.classList.add("numalt"); alt.className = "chips"; alt.setAttribute("role", "group"); alt.setAttribute("aria-label", f.label + ": alternativas");
      for (const o of f.opts){
        const b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.dataset.o = o; b.textContent = o;
        b.onclick = () => { setVal(f, vals[f.label] === o ? "" : o); inp.value = ""; syncChips(alt, f); changed(); };
        alt.append(b);
      }
      ctl.append(alt); syncChips(alt, f);
    }
  } else if (f.type === "text"){
    ctl.innerHTML = `<input class="field" id="${id}" type="text" autocomplete="off" aria-label="${escAttr(f.label)}">`;
    const inp = ctl.querySelector("input"); inp.value = vals[f.label] || "";
    inp.oninput = () => { setVal(f, inp.value.trim() ? inp.value : ""); changed(true); };
  } else if (!f.multi && !hasDefs && f.opts.length > 12){
    const sel = document.createElement("select"); sel.className = "field"; sel.id = id; sel.setAttribute("aria-label", f.label);
    sel.innerHTML = `<option value="">— escolher —</option>` + f.opts.map(o => `<option>${esc(o)}</option>`).join("");
    sel.value = vals[f.label] || "";
    sel.onchange = () => { setVal(f, sel.value); renderSpec(ctl, f); changed(); };
    ctl.append(sel);
  } else {
    const list = document.createElement("div");
    list.className = (long || hasDefs ? "opts" : "chips") + (f.multi ? " multi" : "");
    list.setAttribute("role", "group"); list.setAttribute("aria-label", f.label);
    for (const o of f.opts){
      const b = document.createElement("button"); b.type = "button"; b.dataset.o = o;
      if (list.className.startsWith("opts")) b.innerHTML = hasDefs && f.defs[o] ? `<span><b>${esc(o)}</b><span class="def">${esc(f.defs[o])}</span></span>` : `<span>${esc(o)}</span>`;
      else { b.className = "chip"; b.textContent = o; }
      b.onclick = () => {
        if (f.multi){
          const a = Array.isArray(vals[f.label]) ? vals[f.label].slice() : [];
          const i = a.indexOf(o); if (i >= 0) a.splice(i, 1); else a.push(o);
          setVal(f, a);
        } else setVal(f, vals[f.label] === o ? "" : o);
        syncChips(list, f); renderSpec(ctl, f); changed();
      };
      list.append(b);
    }
    ctl.append(list); syncChips(list, f);
  }
  renderSpec(ctl, f);
  const sug = document.createElement("div"); sug.className = "sugg-slot"; ctl.append(sug);
  row.append(lab, ctl);
  return row;
}
function syncChips(list, f){
  const v = vals[f.label], a = Array.isArray(v) ? v : v ? [v] : [];
  list.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(a.includes(b.dataset.o))));
}
function renderSpec(ctl, f){
  ctl.querySelectorAll(".spec").forEach(n => n.remove());
  const v = vals[f.label], a = Array.isArray(v) ? v : v ? [v] : [];
  for (const o of a.filter(needsSpec)){
    const k = f.label + "|" + o;
    const inp = document.createElement("input"); inp.className = "field spec"; inp.type = "text"; inp.autocomplete = "off";
    inp.placeholder = o.replace(/.*\((especificar[^)]*)\).*/i, "$1"); inp.value = spec[k] || "";
    inp.setAttribute("aria-label", f.label + ": " + inp.placeholder);
    inp.oninput = () => { if (inp.value.trim()) spec[k] = inp.value; else delete spec[k]; changed(true); };
    const slot = ctl.querySelector(".sugg-slot"); slot ? ctl.insertBefore(inp, slot) : ctl.append(inp);
  }
}
function hash(s){ let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }
let saveT = null;
function changed(typing){ refreshState(typing); clearTimeout(saveT); saveT = setTimeout(saveDraft, 400); }
function refreshState(typing){
  if (!cur) return;
  const routine = isRoutine(cur);
  aplicaCondicional();
  const fs = allFields(cur), req = fs.filter(f => f.req && visivel(f)), ok = req.filter(isFilled).length;
  const pr = $("prog"); pr.textContent = ok === req.length ? `Completo ${ok}/${req.length}` : `Faltam ${req.length - ok} de ${req.length}`; pr.className = "prog " + (ok === req.length ? "done" : "pend");
  document.querySelectorAll("#form .frow").forEach(r => {
    const f = fs.find(x => x.label === r.dataset.label); if (!f) return;
    const vis = visivel(f);
    if (!vis){ r.hidden = true; r.classList.remove("missing", "filled"); }
    else if (r.hidden){ const n = fieldRow(f); r.replaceWith(n); r = n; }   // reaparece já com o valor devolvido
    if (!vis) return;
    const fill = isFilled(f);
    r.classList.toggle("filled", fill);
    r.classList.toggle("missing", !routine && f.req && !fill);
    const bd = r.querySelector(".badge"), o = src[f.label];
    bd.hidden = !(fill && (o === "ai" || o === "calc"));
    bd.textContent = o === "calc" ? "calculado" : "Gemini";
    bd.title = o === "calc" ? "Calculado pela página a partir dos outros itens" : "Preenchido pelo Gemini a partir da microscopia";
  });
  cur.secs.forEach((s, i) => {
    const c = document.querySelector(`[data-cnt="${i}"]`); if (!c) return;
    const vs = s.fields.filter(f => visivel(f)), miss = routine ? 0 : vs.filter(f => f.req && !isFilled(f)).length;
    c.textContent = miss ? `faltam ${miss}` : `${vs.filter(isFilled).length}/${vs.length}`;
    c.classList.toggle("miss", !!miss);
  });
  renderSuggestions();
}
$("prog").onclick = () => {
  const r = document.querySelector("#form .frow.missing"); if (!r) return;
  r.closest("details").open = true; r.scrollIntoView({ block:"center", behavior:"smooth" });
  const c = r.querySelector("input,select,button"); if (c) c.focus({ preventScroll:true });
};

/* ================= pTNM e grau calculados pelos dados (sem IA) ================= */
/* Cada ficha devolve sugestões { label, value, why, so }. so = ainda não dá para preencher sozinho: aparece só como sugestão.
   Quem decide isso é calcList: se um campo lido pela ficha está sem resposta e respondê-lo mudaria o resultado, o valor não entra no laudo (falta = quais campos). */
let lidos = new Set();   // campos que a ficha consultou na última conta
function F(re){ return allFields(cur).find(f => re.test(f.label)); }
function V(re){ const f = F(re); if (f) lidos.add(f.label); return f && (!f.se || visivel(f)) ? vals[f.label] : undefined; }   // campo oculto pelo ?se não entra na conta
function N(re){ const f = F(re), v = V(re); if (v == null || v === "") return null; const n = parseFloat(String(v).replace(",", ".")); if (isNaN(n)) return null; return f.unit === "cm" ? Math.round(n * 100) / 10 : n; }  // tamanhos sempre em mm
const tam = re => { const n = N(re); return n > 0 ? n : null; };   // tamanho zero não é tumor medido: não dá pT
function lnCount(s){
  // "todos livres" sem número → 0 comprometidos
  const st = V(/^Estado dos linfonodos/), f = F(/^Linfonodos comprometidos$/);
  if (f && has(st, "Todos") && (!isFilled(f) || src[f.label] === "calc")) s.push({ label:f.label, value:"0", why:"todos livres", text:true });
  return N(/^Linfonodos comprometidos$/) ?? (has(st, "Todos") ? 0 : null);
}
/* "Estado dos linfonodos" pela contagem: sem linfonodo examinado (total zero ou em branco) não há estado a dizer */
function estadoLn(s, pos){
  const f = F(/^Estado dos linfonodos/);
  if (f && (!isFilled(f) || src[f.label] === "calc") && pos != null && N(/^Total de linfonodos/) > 0) sug(s, /^Estado dos linfonodos/, pos > 0 ? "Neoplasia presente" : "Todos", "contagem");
}
const has = (v, t) => Array.isArray(v) ? v.some(x => fold(x).startsWith(fold(t))) : v != null && fold(v).startsWith(fold(t));
function opt(re, prefix){ const f = F(re); if (!f) return null; return f.opts.find(o => fold(o) === fold(prefix)) || f.opts.find(o => fold(o).startsWith(fold(prefix))) || null; }
function sug(list, re, prefix, why, so){ const f = F(re), o = opt(re, prefix); if (f && o) list.push({ label:f.label, value:o, why, ...(so ? { so:true } : {}) }); }
function nByCount(pos, cuts){ for (const [max, cat] of cuts) if (pos <= max) return cat; return cuts[cuts.length-1][1]; }
const CALC = {
  mama(s){
    const size = tam(/maior foco invasivo|extensão do carcinoma invasivo/i);
    if (size != null && !/biópsia/i.test(cur.titulo)){
      let t = size <= 1 ? "pT1mi" : size <= 5 ? "pT1a" : size <= 10 ? "pT1b" : size <= 20 ? "pT1c" : size <= 50 ? "pT2" : "pT3";
      const pele = V(/^Pele$/), par = V(/parede torácica/);
      if (has(par, "Invasão da parede")) t = "pT4a";
      if (has(pele, "Ulceração") || has(pele, "Nódulos")) t = "pT4b";
      sug(s, /^pT$/, t, `${fmtNum(size)} mm`);
    }
    const sc = [/Formação tubular/, /Pleomorfismo/, /Contagem mitótica/].map(r => { const v = V(r); const m = v && String(v).match(/Escore (\d)/); return m ? +m[1] : null; });
    if (sc.every(x => x)){ const t = sc[0] + sc[1] + sc[2]; sug(s, /^Grau histológico \(Nottingham\)$/, t <= 5 ? "Grau 1" : t <= 7 ? "Grau 2" : "Grau 3", `escore ${t}`); }
    const macro = N(/macrometástase/), micro = N(/micrometástase/), itc = N(/células tumorais isoladas/), tot = N(/^Total de linfonodos/);
    if (tot != null){
      const n = macro >= 1 ? macro + (micro || 0) : 0;   // havendo macrometástase, os linfonodos com micrometástase entram na contagem (CAP Breast.Invasive.Res 4.11.0.0)
      sug(s, /^pN$/, n >= 10 ? "pN3a" : n >= 4 ? "pN2a" : n >= 1 ? "pN1a" : micro >= 1 ? "pN1mi" : itc >= 1 ? "pN0(i+)" : "pN0", "linfonodos axilares");
    }
  },
  prostata(s){
    const p = parseInt(V(/Gleason primário/)), q = parseInt(V(/Gleason secundário/));
    if (p && q){
      const t = p + q, g = t <= 6 ? 1 : t === 7 ? (p === 3 ? 2 : 3) : t === 8 ? 4 : 5;
      sug(s, /Grupo de grau/, "Grupo de grau " + g, `${p}+${q}=${t}`);
      const f = F(/Escore de Gleason total/); if (f) s.push({ label:f.label, value:`${p}+${q}=${t}`, why:"soma dos padrões", text:true });
    }
    if (/Prostatectomia/.test(cur.titulo)){
      const ves = V(/Invasão de vesícula seminal/), eep = V(/Extensão extraprostática/), col = V(/Invasão do colo vesical/);
      if (ves || eep){ sug(s, /^pT$/, has(ves, "Presente") ? "pT3b" : (has(eep, "Presente") || has(col, "Invasão")) ? "pT3a" : "pT2", "extensão"); }
    }
    const tot = N(/^Total de linfonodos/), pos = N(/^Linfonodos comprometidos/);
    if (tot != null && pos != null) sug(s, /^pN$/, pos > 0 ? "pN1" : "pN0", `${pos}/${tot}`);
  },
  colon(s){
    const ext = V(/^Extensão tumoral/);
    const map = [["Sem evidência","pT0"],["Sem invasão","pTis"],["Invade a lâmina própria","pTis"],["Carcinoma intramucoso","pTis"],["Invade a submucosa","pT1"],["Invade a muscular própria","pT2"],["Invade através","pT3"],["Invade o peritônio","pT4a"],["Invade diretamente","pT4b"],["Adere","pT4b"]];
    for (const [k, t] of map) if (has(ext, k)){ sug(s, /^pT$/, t, "extensão tumoral"); break; }
    const pos = lnCount(s), td = has(V(/^Depósitos tumorais$/), "Presentes");
    if (pos != null){ const n = pos === 0 ? (td ? "pN1c" : "pN0") : nByCount(pos, [[1,"pN1a"],[3,"pN1b"],[6,"pN2a"],[1e9,"pN2b"]]); sug(s, /^pN$/, n, `${pos} linfonodo(s)` + (td && pos === 0 ? " + depósitos" : "")); }
    estadoLn(s, pos);
  },
  apendice(s){
    const ext = V(/^Extensão tumoral/), tipo = V(/^Tipo histológico/);
    const order = [["Tumor invade a lâmina","pTis"],["Mucina acelular invade a submucosa","pT1"],["Tumor invade a submucosa","pT1"],["Mucina acelular invade a muscular","pT2"],["Tumor invade a muscular","pT2"],["Mucina acelular invade a subserosa","pT3"],["Tumor invade através","pT3"],["Mucina acelular invade o peritônio","pT4a"],["Tumor invade o peritônio","pT4a"],["Tumor invade diretamente","pT4b"]];
    let best = null;
    for (const [k, t] of order) if (has(ext, k)) best = t;
    if (best){
      if (has(tipo, "Neoplasia mucinosa apendicular de baixo grau") && ["pTis","pT1","pT2"].includes(best)) best = "pTis (LAMN)";
      sug(s, /^pT$/, best, "extensão mais profunda");
    }
    const pos = lnCount(s), td = has(V(/^Depósitos tumorais$/), "Presentes");
    if (pos != null) sug(s, /^pN$/, pos === 0 ? (td ? "pN1c" : "pN0") : nByCount(pos, [[1,"pN1a"],[3,"pN1b"],[1e9,"pN2"]]), `${pos} linfonodo(s)`);
  },
  estomago(s){
    const ext = V(/^Extensão tumoral/);
    const map = [["Sem evidência","pT0"],["Carcinoma in situ","pTis"],["Invade a lâmina própria","pT1a"],["Invade a muscular da mucosa","pT1a"],["Invade a submucosa","pT1b"],["Invade a muscular própria","pT2"],["Penetra o tecido conjuntivo subseroso","pT3"],["Invade o tecido conjuntivo","pT3"],["Invade a serosa","pT4a"],["Invade diretamente","pT4b"],["Invade estruturas","pT4b"]];
    for (const [k, t] of map) if (has(ext, k)){ sug(s, /^pT$/, t, "extensão tumoral"); break; }
    const pos = lnCount(s); if (pos != null) sug(s, /^pN$/, nByCount(pos, [[0,"pN0"],[2,"pN1"],[6,"pN2"],[15,"pN3a"],[1e9,"pN3b"]]), `${pos} linfonodo(s)`);
    estadoLn(s, pos);
  },
  esofago(s){
    const ext = V(/^Extensão tumoral/);
    const map = [["Displasia","pTis"],["Invade a lâmina","pT1a"],["Invade a muscular da mucosa","pT1a"],["Invade a submucosa","pT1b"],["Invade a muscular própria","pT2"],["Invade a adventícia","pT3"],["Invade a pleura","pT4a"],["Invade aorta","pT4b"]];
    for (const [k, t] of map) if (has(ext, k)){ sug(s, /^pT$/, t, "extensão tumoral"); break; }
    const pos = N(/^Linfonodos comprometidos/); if (pos != null) sug(s, /^pN$/, nByCount(pos, [[0,"pN0"],[2,"pN1"],[6,"pN2"],[1e9,"pN3"]]), `${pos} linfonodo(s)`);
  },
  pancreas(s){
    const size = tam(/^Tamanho do tumor/), ext = V(/^Extensão tumoral/);
    if (has(ext, "Artéria mesentérica superior") || has(ext, "Tronco celíaco")) sug(s, /^pT$/, "pT4", "envolve AMS, tronco celíaco ou hepática comum");
    else if (size != null) sug(s, /^pT$/, size <= 5 ? "pT1a" : size < 10 ? "pT1b" : size <= 20 ? "pT1c" : size <= 40 ? "pT2" : "pT3", `${fmtNum(size)} mm (pT4 se envolver AMS, tronco celíaco ou hepática comum)`);
    const pos = N(/^Linfonodos comprometidos/); if (pos != null) sug(s, /^pN$/, nByCount(pos, [[0,"pN0"],[3,"pN1"],[1e9,"pN2"]]), `${pos} linfonodo(s)`);
  },
  vesicula(s){
    const ext = V(/^Extensão tumoral/);
    const map = [["Carcinoma in situ","pTis"],["Invade a lâmina","pT1a"],["Invade a camada muscular","pT1b"],["Invade o tecido perimuscular, lado peritoneal","pT2a"],["Invade o tecido perimuscular, lado hepático","pT2b"],["Perfura","pT3"],["Invade veia porta","pT4"]];
    for (const [k, t] of map) if (has(ext, k)){ sug(s, /^pT$/, t, "extensão tumoral"); break; }
    const pos = N(/^Linfonodos comprometidos/); if (pos != null) sug(s, /^pN$/, nByCount(pos, [[0,"pN0"],[3,"pN1"],[1e9,"pN2"]]), `${pos} linfonodo(s)`);
  },
  chc(s){
    const n = tam(/Número de tumores/), size = tam(/Tamanho do maior tumor/), vas = V(/^Invasão vascular/);
    if (n == null || size == null) return;
    let t;
    if (has(vas, "Grandes")) t = "pT4";
    else if (n === 1) t = size <= 20 ? "pT1a" : has(vas, "Não identificada") ? "pT1b" : "pT2";
    else t = size <= 50 ? "pT2" : "pT3";
    sug(s, /^pT$/, t, `${n} tumor(es), maior ${fmtNum(size)} mm`);
  },
  gist(s){
    const size = tam(/^Tamanho do tumor/);
    if (size != null) sug(s, /^pT$/, size <= 20 ? "pT1" : size <= 50 ? "pT2" : size <= 100 ? "pT3" : "pT4", `${fmtNum(size)} mm`);
    const mit = N(/Índice mitótico/); if (mit != null) sug(s, /^Grau histológico/, mit <= 5 ? "G1" : "G2", `${fmtNum(mit)}/5 mm²`);
  },
  melanoma(s){
    let b = tam(/Breslow/); if (b == null) return;
    b = Math.round(b * 10) / 10; const u = has(V(/^Ulceração$/), "Presente");
    const t = b < 0.8 ? (u ? "pT1b" : "pT1a") : b <= 1 ? "pT1b" : b <= 2 ? (u ? "pT2b" : "pT2a") : b <= 4 ? (u ? "pT3b" : "pT3a") : (u ? "pT4b" : "pT4a");
    sug(s, /^pT$/, t, `Breslow ${fmtNum(b.toFixed(1))} mm${u ? ", ulcerado" : ""}`);
  },
  cec(s){
    const size = tam(/Maior dimensão/), dep = N(/Profundidade de invasão/);
    if (size == null) return;
    let t = size <= 20 ? "pT1" : size <= 40 ? "pT2" : "pT3", why = `${fmtNum(size)} mm`;
    const pni = V(/Invasão perineural/), fat = V(/além da gordura/), os = V(/Invasão óssea/);
    if ((dep != null && dep > 6) || has(fat, "Presente") || has(pni, "Presente, nervo ≥") || has(os, "Erosão")){ t = "pT3"; why += ", fator de alto risco"; }
    if (has(os, "Invasão da medular")) t = "pT4a";
    sug(s, /^pT$/, t, why);
  },
  tireoide(s){
    const size = tam(/Tamanho do maior tumor/), ete = V(/Extensão extratireoidiana/);
    let t = null, why = "";
    if (has(ete, "Macroscópica, fáscia")) { t = "pT4b"; why = "extensão macroscópica"; }
    else if (has(ete, "Macroscópica, tecido")) { t = "pT4a"; why = "extensão macroscópica"; }
    else if (has(ete, "Macroscópica, apenas")) { t = "pT3b"; why = "músculos pré-tireoidianos"; }
    else if (size != null){ t = size <= 10 ? "pT1a" : size <= 20 ? "pT1b" : size <= 40 ? "pT2" : "pT3a"; why = `${fmtNum(size)} mm`; }
    if (t) sug(s, /^pT$/, t, why);
  },
  rim(s){
    const size = tam(/^Tamanho do tumor/), ext = V(/^Extensão tumoral/);
    let t = null, why = "extensão";
    if (has(ext, "Além da fáscia") || has(ext, "Adrenal")) t = "pT4";
    else if (has(ext, "Veia cava acima")) t = "pT3c";
    else if (has(ext, "Veia cava inferior abaixo")) t = "pT3b";
    else if (has(ext, "Gordura") || has(ext, "Veia renal") || has(ext, "Sistema pielocalicial")) t = "pT3a";
    else if (size != null){ t = size <= 40 ? "pT1a" : size <= 70 ? "pT1b" : size <= 100 ? "pT2a" : "pT2b"; why = `${fmtNum(size)} mm, limitado ao rim`; }
    if (t) sug(s, /^pT$/, t, why);
    const pos = N(/^Linfonodos comprometidos/); if (pos != null) sug(s, /^pN$/, pos > 0 ? "pN1" : "pN0", `${pos} linfonodo(s)`);
  }
};
let nocalc = new Set();
function contaDoCaso(){
  const list = []; if (cur && CALC[cur.calc]) try{ CALC[cur.calc](list); }catch(e){}
  // nenhum linfonodo examinado não é pN0
  return N(/^Total de linfonodos/) === 0 ? list.filter(s => !/^pN0/.test(s.value)) : list;
}
/* em branco ou "não pode ser determinado": o cálculo não tem essa resposta */
const semResposta = f => !isFilled(f) || ((f.type === "opt" || f.type === "num") && [].concat(vals[f.label]).some(x => /não (pode ser )?determinad/i.test(x)));
const HIPOTESES = [0, .5, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 15, 16, 20, 21, 40, 41, 50, 51, 70, 71, 100, 101, 1000].map(String);
/* sugestões do caso; cada campo lido e sem resposta é testado com todas as respostas possíveis: o que mudaria fica só como sugestão, dizendo do que depende */
function calcList(){
  lidos = new Set(); const list = contaDoCaso(), campos = list.length ? allFields(cur).filter(f => lidos.has(f.label) && semResposta(f) && !list.some(s => s.label === f.label)) : [];
  for (const f of campos){
    const tinha = f.label in vals, era = vals[f.label];
    for (const x of f.type === "opt" ? f.opts : HIPOTESES){
      vals[f.label] = f.multi ? [x] : x; const nova = contaDoCaso();
      for (const s of list){ const n = nova.find(y => y.label === s.label), v = n ? n.value : ""; if (v === s.value) continue; s.so = true; (s.falta = s.falta || new Set()).add(f.label); (s.pode = s.pode || new Set()).add(v); }
    }
    if (tinha) vals[f.label] = era; else delete vals[f.label];
  }
  if (cur && cur.tabela === "ihq" && hansResult()) sug(list, /Hans/, hansResult(), "CD10, BCL6 e MUM1", true);
  return list;
}
const dependeDe = sg => sg.falta ? `${sg.label.replace(/ \(.*/, "")} depende de: ${[...sg.falta].map(l => l.replace(/ \(.*/, "")).join("; ")}.` : "";
/* refaz tudo que está marcado como calculado a partir do que ela preencheu; o que perdeu a base se esvazia. Devolve os rótulos que mudaram. */
function recalcula(){
  if (!cur) return [];
  const antes = { ...vals }, eram = new Set(Object.keys(src).filter(k => src[k] === "calc"));
  for (const k of eram){ delete vals[k]; delete src[k]; }
  for (let volta = 0, mudou = true; mudou && volta < 5; volta++){
    mudou = false;
    for (const sg of calcList()){
      const f = allFields(cur).find(x => x.label === sg.label); if (!f || vals[sg.label] === sg.value) continue;
      if (isFilled(f) && src[sg.label] !== "calc") continue;                                        // escolha dela não muda
      if (!eram.has(sg.label) && (sg.so || nocalc.has(sg.label) || !cfg.autoCalc)) continue;         // sugestão, campo que ela limpou ou cálculo desligado
      if (sg.so && !/Hans/.test(sg.label)) continue;
      vals[sg.label] = sg.value; src[sg.label] = "calc"; mudou = true;
    }
  }
  return [...new Set([...Object.keys(antes), ...Object.keys(vals)])].filter(k => JSON.stringify(antes[k]) !== JSON.stringify(vals[k]));
}
/* ela aceitou o valor sugerido: segue os dados dali em diante, a não ser que ainda falte responder algo (aí vale como escolha dela) */
function aplicaSugestao(sg){ vals[sg.label] = sg.value; src[sg.label] = sg.so && !/Hans/.test(sg.label) ? "manual" : "calc"; nocalc.delete(sg.label); renderForm(); changed(); }
/* valor "calculado" de um caso antigo cuja base não foi guardada passa a ser escolha dela, em vez de sumir */
function firmaCalculados(){
  const eram = Object.keys(src).filter(k => src[k] === "calc"); if (!cur || !eram.length) return;
  const v = { ...vals }, s = { ...src }; recalcula(); const some = eram.filter(k => vals[k] == null);
  vals = v; src = s; for (const k of some) src[k] = "manual";
}
/* troca só as linhas dadas do formulário, menos a que ela está digitando */
function redesenhaLinhas(rotulos){
  for (const f of cur ? allFields(cur) : []) if (rotulos.includes(f.label)){ const r = [...document.querySelectorAll("#form .frow")].find(x => x.dataset.label === f.label); if (r && !(r.contains(document.activeElement) && document.activeElement.tagName === "INPUT")) r.replaceWith(fieldRow(f)); }
}
function renderSuggestions(){
  document.querySelectorAll("#form .sugg-slot").forEach(n => n.innerHTML = "");
  if (!cur) return;
  for (const sg of calcList()){
    if (vals[sg.label] === sg.value) continue;
    const row = [...document.querySelectorAll("#form .frow")].find(r => r.dataset.label === sg.label); if (!row) continue;
    const slot = row.querySelector(".sugg-slot");
    const d = document.createElement("span"); d.className = "sugg";
    d.innerHTML = `Pelos dados: <b>${esc(sg.value)}</b> <span class="meta">(${esc(sg.why)})${sg.falta ? ". " + esc(dependeDe(sg)) : ""}</span>`;
    const b = document.createElement("button"); b.type = "button"; b.textContent = "Aplicar";
    b.onclick = () => aplicaSugestao(sg);
    d.append(b); slot.append(d);
  }
}

/* ================= texto do sinóptico e do laudo ================= */
function displayOpt(f, o){
  if (!needsSpec(o)) return o;
  const t = (spec[f.label + "|" + o] || "").trim();
  const base = o.replace(/\s*\(especificar[^)]*\)/i, "").trim();
  if (!t) return base;
  if (/^(outro|outra)s?$/i.test(base)) return t;
  return base + ": " + t;
}
function displayVal(f){
  const v = vals[f.label];
  if (f.type === "num"){ if (f.opts.includes(v)) return v; const u = f.unit; return fmtNum(v) + (u ? (/^[%/]/.test(u) ? "" : " ") + u : ""); }
  if (f.type === "text") return String(v).trim();
  if (Array.isArray(v)) return v.map(o => displayOpt(f, o)).join("; ");
  return displayOpt(f, v);
}
function tnmString(){
  if (!cur) return "";
  const g = re => { const f = allFields(cur).find(x => re.test(x.label) && isFilled(x)); return f ? String(vals[f.label]) : ""; };
  let t = g(/^pT$/); if (!t) return "";
  let n = g(/^pN$/), m = g(/^pM$/);
  const d = vals["Descritor TNM"], ds = Array.isArray(d) ? d.map(x => x.split(" ")[0]) : [];
  const y = ds.includes("y") ? "y" : "", r = ds.includes("r") ? "r" : "";
  const mult = ds.includes("m") || /^\(m\)/.test(g(/^Sufixo T$/));
  t = /não atribuído/i.test(t) ? "pTX" : t.replace(/\s*\(.*\)$/, "").replace(/\s+/g, "");
  let s = r + y + t + (mult ? "(m)" : "");
  if (n && !/^Não aplicável/i.test(n)){
    n = /não atribuído/i.test(n) ? "NX" : n.replace(/^p/, "").replace(/\s*\((?!i\+|mol\+|sn|f).*\)$/, "");
    s += n + (/^\(sn\)/.test(g(/^Sufixo linfonodal/)) ? "(sn)" : "");
  }
  if (m && /M1/.test(m)) s += m.replace(/^p/, "").replace(/\s*\(.*\)$/, "");
  return s;
}
const EMPTY_VAL = /^(nenhum(a)?( identificad[oa]s?)?|não (solicitad|realizad|aplicável|identificad)[oa]s?|sem (alterações|achados)|ausentes?|—|-)\.?$/i;
/* campo que vira o diagnóstico do quadro (não se repete no CHECKLIST): "– {Campo}" do @diag ou o primeiro Diagnóstico/Tipo histológico */
function campoDiagPrincipal(){
  if (!cur) return "";
  if (cur.diag){ const n = (cur.diag.match(/–\s*\{([^{}]+)\}/) || cur.diag.match(/\{([^{}]+)\}/) || [])[1]; return n ? fold(n) : ""; }
  if (cfg.diagMode === "completo") return "";
  const f = allFields(cur).find(x => /^Diagnóstico$/.test(x.label) && isFilled(x)) || allFields(cur).find(x => /^Tipo histológico|^Subtipo histológico|^Diagnóstico$|^Tipo$/.test(x.label) && isFilled(x));
  return f ? fold(f.label) : "";
}
/* @checklist sim (20/12/2026): máscara sem resumo sinóptico (OMS, rotina) que leva ao laudo o CHECKLIST dos campos marcados */
const comChecklist = p => !!p && /^sim/i.test(p.checklist || "");
function synLines(){
  const out = [];
  if (!cur || (isRoutine(cur) && !comChecklist(cur))) return out;
  const principal = campoDiagPrincipal();
  for (const s of cur.secs){
    const ehDiag = /^diagn[oó]stico$/i.test(s.nome.trim());
    if (ehDiag && !comChecklist(cur)) continue;   // o diagnóstico já vai no quadro
    const isTnm = /pTNM/i.test(s.nome);
    let items = s.fields.filter(isFilled).filter(f => fold(f.label) !== principal).filter(f => !(isTnm && /^(pT|pN|pM|Descritor TNM|Sufixo linfonodal|Sufixo T)$/.test(f.label))).map(f => ({ label:f.label, value:displayVal(f) }));
    if (isTnm && tnmString()){
      const defs = [];
      if (cfg.tnmDefs) for (const k of ["pT","pN","pM"]){
        const f = s.fields.find(x => x.label === k); if (!f || !isFilled(f)) continue;
        const v = vals[f.label], d = f.defs && f.defs[v];
        if (d) defs.push({ label:v, value:d });
      }
      items.unshift({ label:"Estadiamento patológico (pTNM)", value:tnmString() }, ...defs);
    }
    if (/achados adicionais|estudos (especiais|auxiliares|complementares)|coment[aá]rios?$|^outros achados/i.test(s.nome) || /achados adicionais|estudos especiais|coment/i.test(s.nome))
      items = items.filter(it => !EMPTY_VAL.test(String(it.value).trim()));
    if (!items.length) continue;
    if (s.nome && cfg.sec === "caps" && !ehDiag && !/^checklist$/i.test(s.nome.trim())) out.push({ sec:s.nome.toUpperCase().replace("PTNM", "pTNM").replace(" ED.)", " ed.)").replace(" VERSÃO)", " versão)") });
    out.push(...items);
  }
  if (out.length) out.unshift({ sec:"CHECKLIST:" });   // título único acima das partes (20/12/2026)
  return out;
}
function fieldsText(){ return cur ? allFields(cur).filter(isFilled).map(f => `${f.label}: ${displayVal(f)}`).join("\n") : ""; }
function synText(){ return synLines().map(l => l.sec ? l.sec : `${l.label}: ${l.value}`).join("\n"); }
function fillPattern(pat){
  // {Rótulo} = valor do campo; [ ... ] some se algum {Rótulo} de dentro estiver vazio
  const val = lab => { const f = allFields(cur).find(x => fold(x.label) === fold(lab)); return f && isFilled(f) ? displayVal(f) : ""; };
  const sub = t => t.replace(/\{([^{}]+)\}/g, (m, k) => k === "pTNM" ? tnmString() : val(k));
  let s = pat.replace(/\[([^\[\]]*)\]/g, (m, inner) => { const ks = [...inner.matchAll(/\{([^{}]+)\}/g)].map(x => x[1]); return ks.every(k => (k === "pTNM" ? tnmString() : val(k))) ? sub(inner) : ""; });
  s = sub(s).replace(/\s+([,.;])/g, "$1").replace(/([,;])\s*([.;])/g, "$2").replace(/\s{2,}/g, " ").trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}
/* frase da máscara (@diag). Sem o diagnóstico não há frase; o que faltar em volta some com os parênteses e o travessão. */
function diagDoPadrao(pat){
  const nome = (pat.match(/–\s*\{([^{}]+)\}/) || pat.match(/\{([^{}]+)\}/) || [])[1];
  if (nome && !allFields(cur).some(f => fold(f.label) === fold(nome) && isFilled(f))) return "";
  return fillPattern(pat).replace(/\s*\(\s*\)/g, "").replace(/^\s*–\s*/, "").replace(/\s*–\s*\.?$/, "").replace(/\s{2,}/g, " ").trim();
}
/* "Órgão (procedimento) – diagnóstico." nas máscaras sem frase própria */
function diagComOrgao(nome){
  const limpo = f => f && isFilled(f) ? displayVal(f).replace(/\s*\([^()]*\)\s*$/, "").trim() : "", generico = /^(Tumor|Tumor neuroendócrino)$/i.test(cur.topo || "");
  const org = limpo(F(/^Sítio( primário)?$/)) || (generico ? limpo(F(/^Localização do tumor$/)) : cur.topo) || "", proc = limpo(F(/^Procedimento/));
  if (!org || !F(/^Procedimento/)) return nome;
  return org + (proc && !/^(não especificad|outr[oa]$)/i.test(proc) ? " (" + proc + ")" : "") + " – " + nome.replace(/\.$/, "") + ".";
}
function autoDiagnosis(){
  if (!cur) return "";
  if (cur.diag) return diagDoPadrao(cur.diag);
  if (cfg.diagMode !== "completo"){
    const com = cfg.diagMode === "tipo" ? t => t : diagComOrgao;
    const f = allFields(cur).find(x => /^Diagnóstico$/.test(x.label) && isFilled(x)) || allFields(cur).find(x => /^Tipo histológico|^Subtipo histológico|^Diagnóstico$|^Tipo$/.test(x.label) && isFilled(x));
    if (f) return com(displayVal(f).replace(/\s*\((ductal|OMS)\)$/i, ""));
    const t = microRealText().match(/compatível com ([^.,;]+)/i);
    return t ? com(t[1].charAt(0).toUpperCase() + t[1].slice(1)) : "";
  }
  const pick = re => { const f = allFields(cur).find(x => re.test(x.label) && isFilled(x)); return f ? displayVal(f) : null; };
  const parts = [];
  const tipo = pick(/^Tipo histológico|^Subtipo histológico/);
  if (tipo) parts.push(tipo);
  const grau = pick(/^Grupo de grau|^Grau histológico \(Nottingham\)|^Grau histológico|^Grau FIGO|^Grau nucleolar|^Grau nuclear|^Grau$/);
  if (grau){
    let g = grau.replace(/^Grau (\d) \(escore [^)]*\)/, "grau histológico $1 (Nottingham)").replace(/^FIGO grau/, "grau FIGO").replace(/^G(\d), (.+)$/, "$2 (G$1)");
    parts.push(/^grau|^grupo|diferenciad/i.test(g) ? g.charAt(0).toLowerCase() + g.slice(1) : "grau histológico: " + g.charAt(0).toLowerCase() + g.slice(1));
  }
  const gl = pick(/Escore de Gleason total/); if (gl) parts.push("escore de Gleason " + gl);
  const tam = allFields(cur).find(x => /^Tamanho|maior foco invasivo|^Maior dimensão|Breslow|^Extensão \(tamanho\)|Maior extensão horizontal/.test(x.label) && isFilled(x) && !x.opts.includes(vals[x.label]));
  if (tam) parts.push((/Breslow/.test(tam.label) ? "espessura de Breslow de " : "medindo ") + displayVal(tam));
  let txt = parts.join(", ");
  const marg = allFields(cur).filter(x => /^Margens?\b/.test(x.label) && isFilled(x) && x.type === "opt");
  if (marg.length){
    const all = marg.map(x => fold(displayVal(x)));
    if (all.some(v => /comprometid|presente na margem/.test(v))) txt += "; margem cirúrgica comprometida (ver resumo sinóptico)";
    else if (all.every(v => /livre|nao aplicavel/.test(v))) txt += "; margens cirúrgicas livres";
  }
  const pos = pick(/^Linfonodos comprometidos$|^Linfonodos com macrometástase/), tot = pick(/^Total de linfonodos examinados$/);
  if (pos != null && tot != null) txt += `; ${pos === "0" ? "ausência de metástase em" : pos + " de"} ${tot} linfonodo(s) examinado(s)` + (pos === "0" ? "" : " com metástase");
  const tnm = tnmString(); if (tnm) txt += `; ${tnm}`;
  const figo = pick(/^FIGO/); if (figo) txt += `; FIGO ${figo}`;
  return txt ? txt.charAt(0).toUpperCase() + txt.slice(1) + "." : "";
}
function capsDiag(t){
  if (!cfg.caps) return t;
  const keep = [];
  const s = t.replace(/\b(r?y?p[TNM][\w()+]*|mm²?|cm|mitoses\/\d+ mm²|\/\d+ mm²)/g, m => { keep.push(m); return `\u0000${keep.length - 1}\u0000`; });
  return s.toUpperCase().replace(/\u0000(\d+)\u0000/g, (m, i) => keep[+i]);
}
/* ---------- modelo e formato ---------- */
const TPL_OLD = `MICROSCOPIA:
{microscopia}

DIAGNÓSTICO:
{diagnostico}

NOTA:
{nota}

{sinoptico}

Relatório baseado no protocolo do College of American Pathologists (CAP) {cap}; estadiamento pela {ajcc}.`;
const TPL_V2 = `INFORMAÇÕES CLÍNICAS: {clinica}
MATERIAL: {material}

MICROSCOPIA:
{microscopia}

DIAGNÓSTICO:
{diagnostico}

{sinoptico}

NOTAS:
{nota}

REFERÊNCIAS:
{referencias}

{consenso}`;
const TPL_DEFAULT = `MICROSCOPIA:
{microscopia}

DIAGNÓSTICO:
{diagnostico}

{sinoptico}

NOTAS:
{nota}

REFERÊNCIAS:
{referencias}

{consenso}`;
const CFG_DEF = { tpl: TPL_DEFAULT, font: "Arial", size: "12", sec: "caps", lab: "frase", labV3: true, caps: true, theme: "", microSize: 15, zoom: 100, density: "comfy", autoFill: true, autoDelay: 3, autoCalc: true, notasOn: true, tabGap: true, autoNext: true, tnmDefs: true, refLine: true, gapMode: "blank", tier: "default", confCopy: false, startMask: "", learn: true, autoConf: true, diagBox: true, notaDash: true, diagMode: "orgao" };
let cfg = Object.assign({}, CFG_DEF);
try{ Object.assign(cfg, JSON.parse(store.get("sin.cfg") || "{}")); }catch(e){}
const FONTS = ["Arial","Calibri","Cambria","Georgia","Segoe UI","Tahoma","Times New Roman","Verdana"];
const SIZES = ["9","10","10.5","11","12","13","14"];
/* o modelo vem do aparelho, da nuvem ou de uma cópia: fonte e tamanho vão dentro do estilo da folha, então só valem os da lista */
function migrateTpl(){
  if (!FONTS.includes(cfg.font)) cfg.font = CFG_DEF.font; if (!SIZES.includes(String(cfg.size))) cfg.size = CFG_DEF.size;
  if (typeof cfg.tpl !== "string") cfg.tpl = TPL_DEFAULT;
  if (!cfg.diagV2){ if (cfg.diagMode === "tipo") cfg.diagMode = "orgao"; cfg.diagV2 = true; }   // v2: órgão e procedimento na frase; "tipo" continua nas configurações
  if (!cfg.tpl || cfg.tpl.trim() === TPL_OLD.trim() || cfg.tpl.trim() === TPL_V2.trim()) cfg.tpl = TPL_DEFAULT;
  if (!cfg.labV3){ if (cfg.lab === "plain") cfg.lab = "frase"; cfg.labV3 = true; }
  if (/\{macroscopia\}/.test(cfg.tpl) && /8ª edição do AJCC\.$/.test(cfg.tpl.trim())) cfg.tpl = TPL_DEFAULT;
  cfg.tpl = cfg.tpl.replace(/^RESUMO SINÓPTICO[^\n]*\{protocolo\}:\s*\n\{sinoptico\}\n?/m, "{sinoptico}\n\n");
}
migrateTpl();
const pstyle = () => `margin:0;font-family:${cfg.font},Helvetica,sans-serif;font-size:${cfg.size}pt`;
function applyFormat(){
  const r = document.documentElement.style;
  r.setProperty("--doc-font", cfg.font);
  r.setProperty("--doc-size", cfg.size + "pt");
  r.setProperty("--micro-size", (cfg.microSize || 15) + "px");
  r.setProperty("--sheet-zoom", (cfg.zoom || 100) / 100);
  document.body.classList.toggle("compact", cfg.density === "compact");
  if (typeof applyTheme === "function") applyTheme(cfg.theme || "");
  $("fmtLabel").textContent = `${cfg.font} ${fmtNum(cfg.size)}`;
}
const isHeading = t => /:\s*$/.test(t) && t === t.toUpperCase() && /[A-ZÀ-Ý]/.test(t);
function P(inner){ return `<p style="${pstyle()}">${inner || "<br>"}</p>`; }
function frase(label, value){
  let v = String(value).trim();
  if (/^[A-ZÀ-Ý][a-zà-ÿ]/.test(v) && !/^(Nottingham|Gleason|Breslow|Clark|Lauren|Silva|Banff|Paget|Hans)\b/.test(v)) v = v.charAt(0).toLowerCase() + v.slice(1);
  if (!/[.!?)]$/.test(v) || /\)$/.test(v)) v += /[.!?]$/.test(v) ? "" : ".";
  return `${label}: ${v}`;
}
function synHtml(){
  return synLines().map(l => {
    if (l.sec) return P(`<b>${esc(l.sec)}</b>`);
    if (cfg.lab === "bold") return P(`<b>${esc(l.label)}:</b> ${esc(l.value)}`);
    if (cfg.lab === "dash") return P(`- ${esc(l.label)}: ${esc(l.value)}`);
    if (cfg.lab === "frase") return P(esc(frase(l.label, l.value)));
    return P(`${esc(l.label)}: ${esc(l.value)}`);
  });
}
const BOX_STYLE = "border:1.5px solid #3A9CA6;padding:6px 12px;margin:2px 0";
const smallStyle = () => `margin:0;font-family:${cfg.font},Helvetica,sans-serif;font-size:${Math.max(7, (+cfg.size || 12) - 3)}pt`;
function caseMaterial(){ const m = (caseInfo.mat || "").trim() || (cur && cur.material && !/__/.test(cur.material) ? cur.material : ""); return m.replace(/:\s*$/, ""); }
function diagBlock(diagText, notas){
  const mat = (caseMaterial().split(/\.\s+/).filter(x => x.trim()).pop() || "").replace(/\.$/, "");
  const lines = [];
  if (mat) lines.push(P(`<b>${esc(mat)}:</b>`));
  for (const t of String(diagText).split("\n").filter(x => x.trim())) lines.push(P(esc(t)));
  if (lines.length && cur && /^s/i.test(cur.vernotas || "") && notas && notas.length) lines.push(P("Ver notas."));
  const hf = cur && allFields(cur).find(f => /Hans/.test(f.label) && isFilled(f));
  if (hf && !/^Não aplicável/i.test(vals[hf.label])) lines.push(P(esc(`Subtipo, segundo HANS et al. (2004): ${vals[hf.label]}.`)));
  if (!lines.length) return [];
  return cfg.diagBox ? [`<div data-box="1" style="${BOX_STYLE}">${lines.join("")}</div>`] : lines;
}
function buildReport(parts){
  const notas = parts.nota != null ? [parts.nota] : [...notasText(), $("nota").value.trim()].filter(Boolean);
  const diag = capsDiag((parts.diagnostico ?? autoDiagnosis()).trim());
  const refs = cfg.refLine ? refsFor(cur) : [];
  const map = {
    macroscopia: "",
    clinica: (caseInfo.clin || "").trim(),
    material: caseMaterial(),
    ajcc: cur && cur.ajcc ? cur.ajcc : "8ª edição do AJCC",
    diagnostico: diag,
    nota: notas.map(n => cfg.notaDash && notas.length && !/^[-•]/.test(n) ? "- " + n : n).join("\n").trim(),
    referencias: refs.length ? "x" : "",
    consenso: caseInfo.consenso ? "* Este caso foi submetido à reunião de consenso entre os médicos patologistas desta instituição." : "",
    protocolo: cur ? `${cur.grupo} · ${cur.titulo}` : "",
    cap: cur && !/^sem protocolo/i.test(cur.cap) && cfg.refLine ? cur.cap.replace(/\s*\(confira.*\)$/i, "") : ""
  };
  const micro = parts.microscopia != null ? String(parts.microscopia).split(/\n+/).filter(Boolean).map(t => P(esc(t))) : [...(typeof ihqTableHtml === "function" ? ihqTableHtml() : []), ...microReportBlocks()];
  map.microscopia = micro.length ? "x" : "";
  const syn = synHtml();
  const out = [], BL = P("");
  const tpl = cur && cur.tpl ? cur.tpl.replace(/\\n/g, "\n") : cfg.tpl;
  for (const line of tpl.split("\n")){
    const k = line.trim();
    if (k === "{sinoptico}"){ if (syn.length) out.push(...syn); continue; }
    if (k === "{microscopia}"){ if (micro.length) out.push(...micro); continue; }
    if (k === "{diagnostico}"){ out.push(...diagBlock(diag, notas)); continue; }
    if (k === "{referencias}"){ for (const r of refs) out.push(`<p style="${smallStyle()}">${esc(r)}</p>`); continue; }
    if (k === "{consenso}"){ if (map.consenso) out.push(`<p style="${smallStyle()}">${esc(map.consenso)}</p>`); continue; }
    const phs = [...line.matchAll(/\{(\w+)\}/g)].map(m => m[1]);
    const bare = line.replace(/\{\w+\}/g, "").trim();
    const head = bare && bare === bare.toUpperCase() && /[A-ZÀ-Ý]/.test(bare) && /:\s*$/.test(line);
    if (phs.length && phs.every(k => !map[k]) && !head) continue;
    const text = line.replace(/\{(\w+)\}/g, (m, k) => map[k] != null ? map[k] : m);
    if (!text.trim()){ if (out.length && out[out.length-1] !== BL) out.push(BL); continue; }
    if (head){ out.push(`<p data-h="1" style="${pstyle()}"><b>${esc(text)}</b></p>`); continue; }
    const lab = text.match(/^([A-ZÀ-ÝÇ][A-ZÀ-ÝÇ ()/]+:)\s*(\S[\s\S]*)$/);
    if (lab){ const [first, ...rest] = lab[2].split("\n"); out.push(P(`<b>${esc(lab[1])}</b> ${esc(first)}`)); rest.forEach(r => out.push(P(esc(r)))); continue; }
    for (const sub of text.split("\n")) out.push(P(esc(sub)));
  }
  // remove títulos que ficaram sem conteúdo (ex.: NOTAS: vazia)
  const res = [];
  for (let i = 0; i < out.length; i++){
    if (out[i].includes("data-h") && (i + 1 >= out.length || out[i+1] === BL || out[i+1].includes("data-h"))) continue;
    res.push(out[i]);
  }
  const html = [];
  for (const h of res){ if (h === BL && (!html.length || html[html.length-1] === BL)) continue; html.push(h); }
  while (html.length && html[html.length-1] === BL) html.pop();
  return html.join("").replace(/ data-h="1"/g, "");
}
function laudoText(){
  const el = $("laudo");
  const ps = [...el.querySelectorAll("p,div,li,tr")].filter(n => n.tagName === "TR" ? true : !n.querySelector("p,div,li,table") && !n.closest("tr"));
  if (ps.some(n => n.tagName === "TR")) return [...ps].map(n => n.tagName === "TR" ? [...n.cells].map(c => c.innerText.trim()).join(" | ") : n.innerText.replace(/\n$/, "")).join("\n").trim();
  if (!ps.length) return el.innerText.trim();
  return [...ps].map(p => p.innerText.replace(/\n$/, "")).join("\n").trim();
}

/* ================= painel de imuno-histoquímica sugerido ================= */
// marcador: [nome, para que serve, 1ª linha?]
const PAINEIS = [
  { id:"linfoma", nome:"Proliferação linfoide atípica / suspeita de linfoma", fin:"caracterização da proliferação linfoide",
    re:/linfom|linfoide.{0,25}at[ií]pic|at[ií]pic.{0,25}linf|prolifera[cç][aã]o linfoide|infiltrado linfoide (denso|monomórfico|difuso)|células linfoides (grandes|at[ií]picas)/i,
    m:[["CD45 (LCA)","linhagem hematolinfoide",1],["CD20","linfócitos B",1],["PAX5","linfócitos B",0],["CD3","linfócitos T",1],["CD5","T; aberrante em LLC e manto",1],["CD10","centro germinativo",1],["BCL6","centro germinativo",1],["BCL2","folicular × hiperplasia",1],["MUM1","pós-centro germinativo",0],["Ciclina D1","linfoma de manto",1],["SOX11","linfoma de manto",0],["CD23","LLC / células dendríticas",0],["CD21","rede de células dendríticas",0],["CD30","anaplásico / Hodgkin",0],["CD15","Hodgkin",0],["MYC","linfoma de alto grau",0],["TdT","linfoblástico",0],["CD34","precursores",0],["Ki-67","índice proliferativo",1],["EBER (ISH)","vírus Epstein-Barr",0],["Kappa / lambda (ISH)","clonalidade plasmocitária",0]] },
  { id:"hodgkin", nome:"Suspeita de linfoma de Hodgkin", fin:"investigação de linfoma de Hodgkin",
    re:/hodgkin|reed[- ]?sternberg|células de hodgkin/i,
    m:[["CD30","células de Hodgkin/RS",1],["CD15","células de Hodgkin/RS",1],["PAX5 (fraco)","células de Hodgkin/RS",1],["CD20","B (predomínio linfocitário nodular)",1],["CD3","fundo T",1],["CD45","negativo nas células RS",1],["MUM1","",0],["OCT2","",0],["BOB1","",0],["EBER (ISH)","",0],["PD-L1","",0]] },
  { id:"primario", nome:"Carcinoma metastático / sítio primário indeterminado", fin:"investigação do sítio primário",
    re:/s[ií]tio primário|primário (desconhecido|indeterminado|oculto)|metást.{0,40}(carcinoma|adenocarcinoma)|adenocarcinoma metastático/i,
    m:[["CK7","",1],["CK20","",1],["CDX2","intestinal",1],["SATB2","colorretal",0],["TTF-1","pulmão / tireoide",1],["Napsina A","pulmão",0],["GATA3","mama / urotélio",1],["RE","mama / ginecológico",0],["PAX8","ginecológico / renal / tireoide",1],["WT1","seroso / mesotélio",0],["NKX3.1","próstata",0],["PSA","próstata",0],["HepPar-1 / arginase-1","fígado",0],["p40","escamoso",0],["SOX10","afastar melanoma",0]] },
  { id:"indif", cue:1, nome:"Neoplasia maligna pouco diferenciada / indiferenciada (triagem)", fin:"definição da linhagem da neoplasia",
    re:/pouco diferenciad|indiferenciad|neoplasia maligna (de padrão )?(sólido|epitelioide)|linhagem (indefinida|indeterminada)/i,
    m:[["AE1/AE3 (pancitoqueratina)","epitelial",1],["CD45 (LCA)","hematolinfoide",1],["SOX10","melanocítico",1],["S100","melanocítico / neural",1],["Desmina","muscular",0],["CD34","vascular / estromal",0],["Sinaptofisina","neuroendócrino",0],["SALL4","células germinativas",0],["INI1 (SMARCB1)","perda em tumores rabdoides",0],["Ki-67","",0]] },
  { id:"fuso", cue:1, nome:"Neoplasia de células fusiformes", fin:"caracterização da neoplasia de células fusiformes",
    re:/células fusiformes|fusocelular|sarcomatoide|mesenquimal/i,
    m:[["AE1/AE3","carcinoma sarcomatoide",1],["S100","bainha neural / melanoma",1],["SOX10","melanoma / bainha neural",1],["Desmina","músculo liso / esquelético",1],["AML (actina de músculo liso)","músculo liso / miofibroblasto",1],["h-caldesmon","músculo liso",0],["CD34","TFS, DFSP",1],["STAT6","tumor fibroso solitário",0],["CD117 (KIT)","GIST",1],["DOG1","GIST",1],["β-catenina (nuclear)","fibromatose",0],["MDM2 / CDK4","lipossarcoma",0],["ALK","tumor miofibroblástico inflamatório",0],["Ki-67","",0]] },
  { id:"redondas", nome:"Neoplasia de pequenas células redondas azuis", fin:"investigação de neoplasia de pequenas células redondas",
    re:/pequenas células redondas|células redondas azuis|small round/i,
    m:[["CD99","Ewing (membrana)",1],["NKX2.2","Ewing",1],["FLI1","Ewing",0],["Desmina","rabdomiossarcoma",1],["Miogenina","rabdomiossarcoma",1],["MyoD1","rabdomiossarcoma",0],["WT1","tumor desmoplásico",0],["Sinaptofisina","neuroendócrino / neuroblastoma",1],["Cromogranina A","neuroendócrino",0],["PHOX2B","neuroblastoma",0],["TdT","linfoblástico",1],["CD45","hematolinfoide",1],["AE1/AE3","carcinoma",1]] },
  { id:"ne", cue:1, nome:"Neoplasia neuroendócrina", fin:"confirmação da diferenciação neuroendócrina e graduação",
    re:/neuroend[oó]crin|carcin[oó]ide|sal e pimenta|rosetas/i,
    m:[["Sinaptofisina","",1],["Cromogranina A","",1],["INSM1","",1],["Ki-67","graduação",1],["AE1/AE3","",0],["SSTR2","",0],["TTF-1","pulmão",0],["CDX2","intestinal",0],["ISL1","pâncreas",0],["p53 / Rb","NEC × NET G3",0]] },
  { id:"melano", cue:1, nome:"Lesão melanocítica", fin:"caracterização da lesão melanocítica",
    re:/melan[oó]|nevo|melanocít/i,
    m:[["SOX10","",1],["S100","",0],["Melan-A","",1],["HMB-45","padrão de maturação",1],["PRAME","melanoma × nevo",1],["Ki-67","",1],["p16","",0],["BRAF V600E (VE1)","",0]] },
  { id:"mama", cue:1, nome:"Mama: biomarcadores do carcinoma", fin:"avaliação dos biomarcadores do carcinoma mamário",
    re:/carcinoma (invasivo|ductal|lobular|mamário)|mama/i, grupo:/^Mama$/,
    m:[["RE","receptor de estrógeno",1],["RP","receptor de progesterona",1],["HER2","",1],["Ki-67","",1],["E-caderina","ductal × lobular",0],["GATA3","",0]] },
  { id:"mioepi", cue:1, nome:"Mama: invasão × lesão in situ / esclerosante (mioepitélio)", fin:"avaliação da camada mioepitelial",
    re:/cicatriz radial|esclerosante|adenose|papilífer|papiloma|microinvas/i,
    m:[["p63","mioepitélio",1],["Calponina","mioepitélio",1],["SMMHC","mioepitélio",0],["CK5/6","hiperplasia usual × atípica",1],["E-caderina","lobular",0],["RE","",0]] },
  { id:"prostata", cue:1, nome:"Próstata: foco atípico (ASAP)", fin:"avaliação de foco glandular atípico",
    re:/asap|foco (glandular )?at[ií]pico|proliferação microacinar|pequenas glândulas at[ií]picas/i, grupo:/^Próstata$/,
    m:[["p63","células basais",1],["CK 34βE12","células basais",1],["AMACR (P504S)","",1],["ERG","",0],["NKX3.1","origem prostática",0],["PSA","origem prostática",0]] },
  { id:"pulmao", cue:1, nome:"Pulmão: adenocarcinoma × escamoso", fin:"classificação do carcinoma de pulmão",
    re:/pulm[aã]o|pulmonar|brônqu/i,
    m:[["TTF-1","",1],["Napsina A","",0],["p40","escamoso",1],["CK5/6","",0],["Sinaptofisina","",0],["PD-L1 (22C3)","preditivo",0],["ALK (D5F3)","preditivo",0],["ROS1","preditivo",0]] },
  { id:"gist", cue:1, nome:"GIST", fin:"confirmação de GIST", re:/\bgist\b|estromal gastrointestinal/i,
    m:[["CD117 (KIT)","",1],["DOG1","",1],["CD34","",0],["SDHB","GIST deficiente em SDH",0],["Desmina","",0],["S100","",0],["Ki-67","",0]] },
  { id:"germ", nome:"Tumor de células germinativas", fin:"classificação do tumor de células germinativas",
    re:/germinativ|seminoma|disgerminoma|saco vitelino|coriocarcinoma/i,
    m:[["SALL4","",1],["OCT3/4","seminoma / embrionário",1],["CD117","seminoma",1],["D2-40","seminoma",0],["CD30","carcinoma embrionário",1],["AFP","saco vitelino",1],["Glipican-3","saco vitelino",0],["β-hCG","coriocarcinoma",0]] },
  { id:"meso", nome:"Mesotelioma × adenocarcinoma", fin:"diferenciação entre mesotelioma e adenocarcinoma",
    re:/mesotel|pleura|serosa at[ií]pica/i,
    m:[["Calretinina","",1],["WT1","",1],["D2-40","",1],["CK5/6","",1],["BAP1 (perda)","mesotelioma",1],["MTAP (perda)","mesotelioma",0],["Claudina-4","adenocarcinoma",1],["MOC-31","",0],["Ber-EP4","",0],["TTF-1","",0]] },
  { id:"gineco", cue:1, nome:"Ginecológico: seroso / endometrial", fin:"classificação do carcinoma ginecológico",
    re:/seroso|endometri|ovário|tuba/i, grupo:/^Ginecológico$/,
    m:[["PAX8","",1],["WT1","",1],["p53","",1],["p16","",1],["RE","",1],["RP","",0],["MLH1","MMR",1],["PMS2","MMR",1],["MSH2","MMR",1],["MSH6","MMR",1],["Napsina A","células claras",0],["HNF-1β","células claras",0]] },
  { id:"crc", cue:1, nome:"Colorretal / trato gastrointestinal", fin:"avaliação complementar do adenocarcinoma gastrointestinal",
    re:/c[oó]lon|colorretal|reto\b|gástric|estômago/i, grupo:/^Gastrointestinal$/,
    m:[["MLH1","MMR",1],["PMS2","MMR",1],["MSH2","MMR",1],["MSH6","MMR",1],["CDX2","",0],["SATB2","",0],["CK7","",0],["CK20","",0],["HER2","estômago / JEG",0],["Claudina 18.2","estômago",0],["PD-L1 (CPS)","",0]] },
  { id:"colo", cue:1, nome:"Colo uterino: lesão escamosa / glandular", fin:"avaliação da associação com HPV e do grau da lesão",
    re:/nic|hsil|lsil|intraepitelial|colo uterino|cérvi/i,
    m:[["p16","associação com HPV",1],["Ki-67","",1],["p53","",0],["PAX8","",0]] },
  { id:"figado", cue:1, nome:"Nódulo hepático", fin:"caracterização da lesão hepatocelular",
    re:/hepatocel|hepatócit|fígado|hepátic/i,
    m:[["HepPar-1","",1],["Arginase-1","",1],["Glipican-3","",1],["Glutamina sintetase","",1],["CK7","",0],["CK19","",0],["CD34","capilarização sinusoidal",0]] },
  { id:"rim", cue:1, nome:"Neoplasia renal", fin:"classificação da neoplasia renal",
    re:/renal|rim\b/i, grupo:/^Urológico$/,
    m:[["PAX8","",1],["CA-IX","",1],["CD10","",1],["CK7","",1],["AMACR","papilífero",0],["CD117","cromófobo / oncocitoma",0],["FH","",0],["SDHB","",0],["TFE3","",0]] },
  { id:"uro", cue:1, nome:"Urotelial", fin:"confirmação da origem urotelial",
    re:/urotel|bexiga|vesical/i,
    m:[["GATA3","",1],["p63","",1],["CK7","",1],["CK20","",1],["Uroplaquina II","",0],["p53","CIS",0],["CD44","CIS × reativo",0]] },
  { id:"tireoide", cue:1, nome:"Tireoide", fin:"caracterização da neoplasia tireoidiana",
    re:/tireo|folicular|papilífero da tireoide|medular/i, grupo:/^Endócrino$/,
    m:[["TTF-1","",1],["Tireoglobulina","",1],["PAX8","",0],["Calcitonina","medular",1],["CEA","medular",0],["BRAF V600E (VE1)","",0]] }
];
const PAINEL_BY = Object.fromEntries(PAINEIS.map(p => [p.id, p]));
function imunoState(){
  if (!notaEdit._imuno || typeof notaEdit._imuno !== "object") notaEdit._imuno = { painel:"", sel:[], extra:[], on:false, texto:"", auto:"" };
  if (notaEdit._imuno.on && !notaEdit._imuno.touchedOn) notaEdit._imuno.on = false;
  return notaEdit._imuno;
}
function imunoPainel(st){ return st.painel === "claude" && st.claude ? st.claude : PAINEL_BY[st.painel] || null; }
function imunoMarkers(st){ const p = imunoPainel(st); return [...(p ? p.m : []), ...st.extra.filter(x => !(p && p.m.some(m => m[0] === x))).map(x => [x, "", 0])]; }
function imunoDefaultText(st){
  const p = imunoPainel(st); if (!st.sel.length) return "";
  return `Sugere-se estudo imuno-histoquímico complementar${p ? " para " + p.fin : ""}, com os marcadores: ${joinList(st.sel)}.`;
}
function imunoContext(){ return [microRealText(), $("nota").value, typeof fieldsText === "function" ? fieldsText() : ""].join(" \n"); }
function detectPainel(){
  const t = imunoContext();
  // painéis de suspeita (linfoma, primário oculto…) valem direto; os demais só quando o texto indica dúvida diagnóstica
  const cue = /suspeit|a esclarecer|indetermin|sugestiv|favorec|afastar|diferencia[lç]|investiga|imuno-?histoq|não classific|at[ií]pic/i.test(t);
  for (const p of PAINEIS) if (!p.cue && p.re.test(t)) return p.id;
  if (cue) for (const p of PAINEIS) if (p.cue && p.re.test(microRealText() + " " + $("nota").value)) return p.id;
  return "";
}
function renderImuno(){
  if (!cur) return;
  const st = imunoState(), box = $("imunoBox");
  const sel = $("imunoPainel");
  sel.innerHTML = `<option value="">— escolher a suspeita —</option>` + (st.claude ? `<option value="claude">Sugestão do Gemini: ${esc(st.claude.nome)}</option>` : "") + PAINEIS.map(p => `<option value="${p.id}">${esc(p.nome)}</option>`).join("");
  sel.value = st.painel || "";
  if (st.painel && !st.sel.length && !st.manual) applyPainelFirst(st);
  const p = imunoPainel(st), grid = $("imunoGrid"); grid.innerHTML = "";
  for (const [n, why, first] of imunoMarkers(st)){
    const l = document.createElement("label"); if (first) l.className = "first";
    const c = document.createElement("input"); c.type = "checkbox"; c.checked = st.sel.includes(n);
    c.onchange = () => { if (c.checked){ if (!st.sel.includes(n)) st.sel.push(n); } else st.sel = st.sel.filter(x => x !== n); if (!st.textoEd) st.texto = ""; syncImunoText(); renderIhqTable(); saveDraft(); };
    const s = document.createElement("span"); s.innerHTML = esc(n) + (why ? `<small>${esc(why)}</small>` : "");
    l.append(c, s); grid.append(l);
  }
  $("imunoHint").textContent = p ? (st.auto === st.painel && st.painel ? "Sugerido pela microscopia. " : "") + "Os marcados como 1ª linha formam o painel inicial; marque os que for pedir." : "Escolha a suspeita clínica/diagnóstica" + (sample ? ", ou peça uma sugestão ao Gemini." : ".");
  box.classList.toggle("sugerido", !!(st.auto && st.auto === st.painel && !st.sel.length));
  $("imunoMeta").textContent = st.sel.length ? `${st.sel.length} marcador(es)${st.on ? " · no laudo" : ""}` : p ? "painel sugerido" : "";
  $("imunoOn").checked = !!st.on;
  const ihq = isIhq();
  $("imunoTextoWrap").hidden = ihq; $("imunoOnWrap").hidden = ihq;
  document.querySelector("#imunoBox > .imuno-cab .label").textContent = ihq ? "Anticorpos do estudo (tabela do laudo)" : "Painel de imuno-histoquímica";
  const body = document.querySelector(".micro-body");
  if (ihq && box.nextElementSibling !== $("micro")) $("micro").before(box);
  if (!ihq && box.parentElement === body) $("casoConsenso").parentElement.after(box);
  body.classList.toggle("ihq-mode", ihq);
  syncImunoText(); renderIhqTable();
}
function syncImunoText(){
  const st = imunoState();
  if (!st.textoEd) st.texto = imunoDefaultText(st);
  if (document.activeElement !== $("imunoTexto")) $("imunoTexto").value = st.texto;
  $("imunoMeta").textContent = st.sel.length ? `${st.sel.length} marcador(es)${st.on ? " · no laudo" : ""}` : imunoPainel(st) ? "painel sugerido" : "";
}
function autoImuno(){
  if (!cur) return;
  const st = imunoState(); if (st.sel.length || st.manual) return;
  const id = detectPainel();
  if (id && id !== st.painel){ st.painel = id; st.auto = id; renderImuno(); }
}
function applyPainelFirst(st){ st.sel = imunoMarkers(st).filter(m => m[2]).map(m => m[0]); st.textoEd = false; }
$("imunoPainel").onchange = () => { const st = imunoState(); st.painel = $("imunoPainel").value; st.manual = true; st.sel = []; applyPainelFirst(st); renderImuno(); saveDraft(); };
$("imunoOn").onchange = () => { const st = imunoState(); st.on = $("imunoOn").checked; st.touchedOn = true; syncImunoText(); saveDraft(); if (typeof refreshState === "function") refreshState(); };
$("imunoTexto").oninput = () => { const st = imunoState(); st.texto = $("imunoTexto").value; st.textoEd = true; saveDraft(); };
$("imunoLimpar").onclick = () => { const st = imunoState(); st.sel = []; st.manual = true; st.textoEd = false; st.texto = ""; renderImuno(); syncImunoText(); renderIhqTable(); saveDraft(); };   // manual: sem isso o painel sugerido remarcava tudo na hora
$("imunoAdd").onkeydown = e => {
  if (e.key !== "Enter") return; e.preventDefault();
  const v = $("imunoAdd").value.trim(); if (!v) return;
  const st = imunoState(); if (!st.extra.includes(v)) st.extra.push(v); if (!st.sel.includes(v)) st.sel.push(v);
  $("imunoAdd").value = ""; if (!st.textoEd) st.texto = ""; renderImuno(); saveDraft();
};
$("imunoClaude").onclick = async () => {
  const b = $("imunoClaude"); b.disabled = true; $("imunoHint").textContent = "O Gemini está lendo a microscopia…";
  const prompt = `Você ajuda uma médica patologista brasileira. Com base na microscopia e na suspeita abaixo, sugira o PAINEL INICIAL de imuno-histoquímica mais custo-efetivo (OMS atual), em português.

MÁSCARA: ${cur ? cur.grupo + " · " + cur.titulo : "livre"}
MICROSCOPIA / ACHADOS:
"""${microRealText().slice(0, 4000)}"""
${$("nota").value.trim() ? "NOTA: " + $("nota").value.trim() : ""}

Dê de 4 a 12 marcadores: os de primeira linha (primeira=true) e alguns de segunda linha para os diferenciais. "motivo" em até 6 palavras.
Responda só com JSON: {"suspeita":"nome curto da suspeita","finalidade":"para quê (ex.: caracterização da proliferação linfoide)","marcadores":[{"nome":"CD20","motivo":"linfócitos B","primeira":true}]}`;
  try{
    const out = await sample.json(prompt, { modelTier:"quick", cache:false });
    const ms = (Array.isArray(out.marcadores) ? out.marcadores : []).filter(x => x && x.nome).slice(0, 16);
    if (!ms.length) throw { code:"empty_completion" };
    const st = imunoState();
    st.claude = { id:"claude", nome: String(out.suspeita || "painel sugerido"), fin: String(out.finalidade || "complementação diagnóstica"), m: ms.map(x => [String(x.nome), String(x.motivo || ""), x.primeira ? 1 : 0]) };
    st.extra = [...new Set([...st.extra, ...st.sel])]; st.painel = "claude"; st.manual = true;      // proposta: ela marca os que for pedir; nada vai ao laudo antes disso
    renderImuno(); saveDraft(); $("imunoHint").textContent = "Proposta do Gemini: marque os que for pedir.";
  }catch(e){ $("imunoHint").textContent = errMsg(e); }
  finally{ b.disabled = false; }
};
function imunoNota(){ if (isIhq()) return ""; const st = notaEdit && notaEdit._imuno; return st && st.on && st.sel && st.sel.length ? (st.texto || imunoDefaultText(st)) : ""; }
/* ================= dados do caso (informações clínicas, material, consenso) ================= */
function syncCaseInfo(){
  $("casoConsenso").checked = !!caseInfo.consenso;
}
function materialHint(){
  if (!cur) return "Ex.: Biópsia de linfonodo axilar esquerdo";
  if (cur.material) return "Ex.: " + cur.material;
  const proc = vals["Procedimento"]; const topo = cur.topo || cur.grupo;
  return "Ex.: " + (proc && typeof proc === "string" && !/outro/i.test(proc) ? proc.replace(/\s*\(.*\)$/, "") + " (" + topo.toLowerCase() + ")" : topo);
}
$("casoConsenso").onchange = () => { caseInfo.consenso = $("casoConsenso").checked; saveDraft(); };

/* ================= referências (ABNT) ================= */
const WHO_REFS = {
  dig5: "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Digestive system tumours. 5th ed. v. 1. Lyon: IARC, 2019.",
  cp:   "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Head and neck tumours. 5th ed. v. 9. Lyon: IARC, 2024.",
  tor:  "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Thoracic tumours. 5th ed. v. 5. Lyon: IARC, 2021.",
  snc:  "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Central nervous system tumours. 5th ed. v. 6. Lyon: IARC, 2021.",
  dig:  "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Digestive system tumours. 6th ed. v. 1. Lyon: IARC, 2026.",
  mama: "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Breast tumours. 6th ed. (beta). Lyon: IARC, 2026. Disponível em: https://tumourclassification.iarc.who.int.",
  gin:  "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Female genital tumours. 6th ed. (beta). Lyon: IARC, 2026. Disponível em: https://tumourclassification.iarc.who.int.",
  uro:  "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Urinary and male genital tumours. 5th ed. v. 8. Lyon: IARC, 2022.",
  pele: "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Skin tumours. 5th ed. v. 12. Lyon: IARC, 2023. Disponível em: https://tumourclassification.iarc.who.int.",
  endo: "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Endocrine and neuroendocrine tumours. 5th ed. v. 10. Lyon: IARC, 2022.",
  hem:  "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Haematolymphoid tumours. 5th ed. v. 11. Lyon: IARC, 2024.",
  pm:   "WHO CLASSIFICATION OF TUMOURS EDITORIAL BOARD. Soft tissue and bone tumours. 6th ed. (beta). Lyon: IARC, 2026. Disponível em: https://tumourclassification.iarc.who.int."
};
const AJCC8 = "AMIN, M. B. et al. (ed.). AJCC cancer staging manual. 8th ed. New York: Springer, 2017.";
const AJCC9_APP = "AMERICAN JOINT COMMITTEE ON CANCER. AJCC cancer staging system: appendix. Version 9. Chicago: American College of Surgeons, 2023.";
function whoKey(p){
  if (p.who) return p.who;
  const g = { "Cabeça e pescoço":"cp", "Tórax":"tor", "Sistema nervoso":"snc", "Ossos e partes moles":"pm", "Hematológico":"hem" }[p.grupo]; if (g) return g;
  const t = fold(p.id + " " + p.titulo + " " + (p.topo || ""));
  if (/apendic|colecist|vesicul|figado|hepat|colon|estomag|esofag|pancrea|gist|intest|gastr|barrett|net-gi/.test(t)) return "dig";
  if (/leiomio|hsil|colo|endometri|ovario|anexo|utero|tuba/.test(t)) return "gin";
  if (/linfom|linfono/.test(t)) return "hem";
  if (/lipoma|partes moles/.test(t)) return "pm";
  return { "Gastrointestinal":"dig", "Mama":"mama", "Ginecológico":"gin", "Próstata":"uro", "Urológico":"uro", "Pele":"pele", "Endócrino":"endo", "Partes moles":"pm" }[p.grupo] || "";
}
function capRef(cap){
  if (!cap || /^sem protocolo/i.test(cap)) return "";
  const code = (cap.match(/^([A-Za-z_.]+[A-Za-z])/) || [])[1] || "";
  const ver = (cap.match(/(\d+\.\d+\.\d+\.\d+)/) || [])[1] || "";
  const yr = (cap.match(/\/(\d{4})\)/) || [])[1] || "";
  if (!code || !ver) return "";
  return `COLLEGE OF AMERICAN PATHOLOGISTS. Cancer protocol templates: ${code.replace(/[_.]/g, " ")}. Version ${ver}. Northfield: CAP${yr ? ", " + yr : ""}.`;
}
/* a mesma fonte citada pela máscara e pelo sistema vira uma só, a mais completa (com versão e endereço); edições e versões diferentes ficam */
function refsUnicas(lista){
  const so = t => fold(t).replace(/[^a-z0-9]+/g, "");
  const chave = r => {
    const oms = r.match(/^WHO Classification of Tumours Editorial Board\.\s*([^.]+)\.\s*(\d+)/i); if (oms) return "oms|" + so(oms[1]) + "|" + oms[2];
    const cap = /^(CAP\b|College of American)/i.test(r) && (r.match(/templates:\s*(.+?)\.?\s*Version\s*(\d+(?:\.\d+)+)/i) || r.match(/([A-Za-z_]+(?:\.[A-Za-z_]+)*)\s+(\d+(?:\.\d+){3})/)); if (cap) return "cap|" + so(cap[1]) + "|" + cap[2];
    return so(r.replace(/disponível em:?/i, ""));
  };
  const pontos = r => (/https?:/.test(r) ? 1e4 : 0) + (/\d+(\.\d+){2,}|version|ed\./i.test(r) ? 1e3 : 0) + r.length, por = new Map();
  for (const r of lista){ const k = chave(r), x = por.get(k); if (!x || pontos(r) > pontos(x)) por.set(k, r); }
  return [...por.values()];
}
function refsFor(p){
  if (!p) return [];
  const out = [];
  const own = p.refs || [];
  {
    const k = whoKey(p); if (k && WHO_REFS[k]) out.push(WHO_REFS[k]);
    const c = capRef(p.cap); if (c) out.push(c);
    if (allFields(p).some(f => f.label === "pT")) out.push(/9/.test(p.ajcc || "") ? AJCC9_APP : AJCC8);
  }
  out.push(...own);
  const st = notaEdit && notaEdit._imuno;
  if (isIhq() && st && /linfoma|hodgkin/.test(st.painel || "") || /ICC/.test(String(vals["Classificação de referência"] || ""))){
    out.push(WHO_REFS.hem, "CAMPO, E. et al. The International Consensus Classification of mature lymphoid neoplasms: a report from the Clinical Advisory Committee. Blood, v. 140, n. 11, p. 1229–1253, 2022.");
  }
  const hf = allFields(p).find(f => /Hans/.test(f.label) && isFilled(f));
  if ((hf && !/^Não aplicável/i.test(vals[hf.label])) || hansResult()) out.push("HANS, C. P. et al. Confirmation of the molecular classification of diffuse large B-cell lymphoma by immunohistochemistry using a tissue microarray. Blood, v. 103, n. 1, p. 275–282, 2004.");
  return refsUnicas(out).sort((a, b) => a.localeCompare(b, "pt"));
}

/* ================= laudo de imuno-histoquímica em tabela ================= */
const CLONES_DEF = { "CD3":"Policlonal", "CD20":"L26", "CD5":"4C7", "CD10":"DAK-CD10", "BCL2":"124", "BCL6":"PG-B6p", "CD23":"DAK-CD23", "LEF1":"ZR336", "Ciclina D1":"EP12", "SOX11":"SOX11-C1", "Ki-67":"MIB-1" };
const clonesOf = n => Object.assign({}, CLONES_DEF, cfg.clones || {})[n] || "";
const RESULTADOS = ["Positivo", "Negativo", "Positivo focal", "Positivo fraco", "Positivo em células não neoplásicas", "Perda de expressão", "Expressão preservada", "Inconclusivo"];
const isIhq = () => !!(cur && cur.tabela === "ihq");
function ihqRows(){ const st = imunoState(); st.res = st.res || {}; return (st.sel || []).map(n => ({ n, clone: (st.res[n] || {}).clone ?? clonesOf(n), r: (st.res[n] || {}).r || "", obs: (st.res[n] || {}).obs || "" })); }
function ihqTableHtml(){
  if (!isIhq()) return [];
  const rows = ihqRows(); if (!rows.length) return [];
  const cs = `border:1px solid #9aa3ad;padding:3px 8px;font-family:${cfg.font},Helvetica,sans-serif;font-size:${cfg.size}pt`;
  const head = ["Anticorpo", "Clone", "Resultado", "Observação"].map(h => `<td style="${cs};font-weight:bold;background:#eef1f4">${h}</td>`).join("");
  const body = rows.map(r => `<tr><td style="${cs}">${esc(r.n.replace(/\s*\(.*\)$/, ""))}</td><td style="${cs}">${esc(r.clone)}</td><td style="${cs}">${/^positiv/i.test(r.r) ? "<b>" + esc(r.r) + "</b>" : esc(r.r || "____")}</td><td style="${cs}">${esc(r.obs)}</td></tr>`).join("");
  return [`<table style="border-collapse:collapse;width:100%"><tr>${head}</tr>${body}</table>`];
}
function renderIhqTable(){
  const host = $("ihqHost"); if (!host) return;
  if (!isIhq()){ host.hidden = true; return; }
  host.hidden = false;
  const st = imunoState(); st.res = st.res || {};
  const rows = ihqRows();
  if (!rows.length){ host.innerHTML = '<p class="hint">Marque os anticorpos no painel acima: cada um vira uma linha da tabela do laudo.</p>'; return; }
  host.innerHTML = `<table class="ihq-tab"><tr><th>Anticorpo</th><th>Clone</th><th>Resultado</th><th>Observação</th></tr></table><p class="ihq-hans" id="ihqHans"></p>`;
  const t = host.querySelector("table");
  for (const r of rows){
    const tr = document.createElement("tr");
    const set = (k, v) => { st.res[r.n] = Object.assign({}, st.res[r.n], { [k]: v }); saveDraft(); hansShow(); };
    const c0 = document.createElement("td"); c0.textContent = r.n;
    const c1 = document.createElement("td"); const i1 = document.createElement("input"); i1.className = "field"; i1.value = r.clone; i1.placeholder = "clone";
    i1.onchange = () => { set("clone", i1.value.trim()); cfg.clones = Object.assign({}, cfg.clones, { [r.n]: i1.value.trim() }); saveCfg(); };
    c1.append(i1);
    const c2 = document.createElement("td"); const s2 = document.createElement("select"); s2.className = "field";
    s2.innerHTML = `<option value="">—</option>` + RESULTADOS.map(x => `<option>${x}</option>`).join(""); s2.value = r.r; s2.onchange = () => set("r", s2.value); c2.append(s2);
    const c3 = document.createElement("td"); const i3 = document.createElement("input"); i3.className = "field"; i3.value = r.obs; i3.placeholder = /ki-?67/i.test(r.n) ? "ex.: 80%" : "";
    i3.oninput = () => set("obs", i3.value); c3.append(i3);
    tr.append(c0, c1, c2, c3); t.append(tr);
  }
  hansShow();
}
function ihqRes(re){ const st = imunoState(); const k = (st.sel || []).find(n => re.test(n)); const r = k && st.res && st.res[k] && st.res[k].r; return r ? /^positiv/i.test(r) ? "+" : /^negativ/i.test(r) ? "-" : "" : ""; }
function hansResult(){
  if (!isIhq()) return "";
  const cd10 = ihqRes(/^CD10\b/), bcl6 = ihqRes(/^BCL6\b/), mum1 = ihqRes(/^MUM1\b/);
  if (cd10 === "+") return "grupo células B do centro germinativo (GCB)";
  if (cd10 === "-" && bcl6 === "-") return "NÃO grupo células B do centro germinativo (NÃO GCB)";
  if (cd10 === "-" && bcl6 === "+" && mum1 === "+") return "NÃO grupo células B do centro germinativo (NÃO GCB)";
  if (cd10 === "-" && bcl6 === "+" && mum1 === "-") return "grupo células B do centro germinativo (GCB)";
  return "";
}
function hansShow(){
  const el = $("ihqHans"); if (!el) return;
  const h = hansResult();
  el.innerHTML = h ? `Algoritmo de Hans (CD10, BCL6, MUM1): <b>${esc(h)}</b>` : "";
  const f = cur && allFields(cur).find(x => /Hans/.test(x.label));
  if (f && h){ const o = f.opts.find(x => fold(x).startsWith(fold(h).slice(0, 12))) || null; if (o && vals[f.label] !== o && src[f.label] !== "manual"){ vals[f.label] = o; src[f.label] = "calc"; renderForm(); } }
}

/* ================= Banff (fígado transplantado) ================= */
CALC.banff = function(s){
  const g = re => { const v = V(re); const m = v && String(v).match(/^(\d)/); return m ? +m[1] : null; };
  const a = g(/^Inflamação portal/), b = g(/^Dano e inflamação dos ductos/), c = g(/^Inflamação do endotélio/);
  if (a == null || b == null || c == null) return;
  const tot = a + b + c;
  const f = F(/^Escore total/); if (f) s.push({ label:f.label, value:String(tot), why:"soma do RAI", text:true });
  sug(s, /^Grau global/, tot <= 2 ? "Indeterminado" : tot <= 4 ? "Leve" : tot <= 6 ? "Moderado" : "Grave", `RAI ${tot}`);
};


/* ================= busca de máscaras por relevância ================= */
const SINONIMOS = { rim:"renal nefrectomia", renal:"rim", mama:"mamaria breast", figado:"hepatico hepatocelular transplantado", intestino:"colon reto colorretal delgado", colon:"colorretal intestino", reto:"colorretal", utero:"endometrio miometrio leiomioma colo histerectomia", colo:"cervix hsil", pele:"cutaneo nevo melanoma basocelular espinocelular", linfonodo:"linfonodos linfoma", tireoide:"tiroide", prostata:"rtu gleason", bexiga:"urotelial vesical", estomago:"gastrico gastrite", esofago:"barrett", vesicula:"colecistite biliar", apendice:"apendicite", ovario:"anexo anexial", imuno:"imuno-histoquimica ihq painel", citologia:"paaf puncao colpocitologia papanicolaou", papanicolaou:"colpocitologia citologia" };
function maskScore(p, q){
  const toks = fold(q).split(/[^a-z0-9]+/).filter(Boolean); if (!toks.length) return 1;
  const title = fold(p.titulo), topo = fold((p.topo || "") + " " + p.grupo + " " + p.id.replace(/-/g, " ")), body = fold(p.texto.slice(0, 5000));
  const words = s => s.split(/[^a-z0-9]+/).filter(Boolean);
  const tw = words(title), ow = words(topo);
  let total = 0;
  for (const t of toks){
    let sc = 0;
    if (tw[0] === t) sc = 120;
    else if (tw.includes(t)) sc = 100;
    else if (tw.some(w => w.startsWith(t))) sc = 70;
    else if (ow.includes(t)) sc = 60;
    else if (ow.some(w => w.startsWith(t))) sc = 45;
    else if ((SINONIMOS[t] || "").split(" ").some(sy => sy && (tw.some(w => w.startsWith(sy)) || ow.includes(sy)))) sc = 40;
    else if (title.includes(t)) sc = 20;
    else if (new RegExp("\\b" + t).test(body)) sc = 6;
    else if (body.includes(t)) sc = 1;
    if (!sc) return 0;                      // todas as palavras precisam aparecer em algum lugar
    total += sc;
  }
  return total;
}

/* ================= fichas das calculadoras (a tela fica em casca/js/150-v2-calculadoras.js) ================= */
// Fichas no padrão do Laudos: { id, grupo, titulo, ajuda, chaves, campos|função(v), calcular(v) -> { itens, texto }, aplicar? }.
// campo: { id, rotulo, tipo:"opcao"|"multi"|"num"|"texto", opcoes:[texto | {v,t}], unidade, ajuda, reativo }.
// A lógica de cálculo NÃO é reescrita: as fichas por órgão chamam CALC[...] (03-calculos.js), o pTNM chama tnmString() e a Hans, hansResult()
// (10-imuno-...), trocando por um instante cur/vals/notaEdit por um caso temporário do painel.
function ferrTrocar(tmp, fn){
  const oc = cur, ov = vals, on = notaEdit, os = src;
  cur = tmp.cur; vals = tmp.vals || {}; notaEdit = tmp.notaEdit || {}; src = {};
  try{ return fn(); } finally { cur = oc; vals = ov; notaEdit = on; src = os; }
}
const ferrVazio = x => x == null || x === "" || (Array.isArray(x) && !x.length);
const ferrLimpa = v => Object.fromEntries(Object.entries(v).filter(([, x]) => !ferrVazio(x)));
const ferrProto = (calc, tit) => PROTOS.find(p => p.calc === calc && (tit ? tit.test(p.titulo) : !/bi[óo]psia/i.test(p.titulo)));
function ferrCampo(f){ return { id: f.label, rotulo: f.label.replace(/\*$/, ""), tipo: f.type === "num" ? "num" : f.type === "text" ? "texto" : f.multi ? "multi" : "opcao", opcoes: f.opts.map(o => f.defs && f.defs[o] ? { v:o, t:o, ajuda:f.defs[o] } : o), unidade: f.unit }; }

const ORGAOS = [
  { calc:"mama", grupo:"Mama", titulo:"Mama: pT, pN e grau de Nottingham", chaves:"breast nottingham invasivo",
    ajuda:"pT pelo maior foco invasivo: ≤1 mm pT1mi; ≤5 pT1a; ≤10 pT1b; ≤20 pT1c; ≤50 pT2; >50 pT3. Grau = túbulos + pleomorfismo + mitoses (3–5 G1, 6–7 G2, 8–9 G3). pN: havendo macrometástase, os linfonodos com micrometástase entram na contagem (1–3 N1a, 4–9 N2a, ≥10 N3a).",
    re:[/maior foco invasivo|extensão do carcinoma invasivo/i, /^Pele$/, /parede torácica/, /Formação tubular/, /Pleomorfismo/, /Contagem mitótica/, /macrometástase/, /micrometástase/, /células tumorais isoladas/, /^Total de linfonodos/] },
  { calc:"prostata", tit:/Prostatectomia/, grupo:"Próstata", titulo:"Próstata: grupo de grau, pT e pN", chaves:"gleason isup prostatectomia",
    ajuda:"Grupo de grau ISUP pelo Gleason: 3+3=1; 3+4=2; 4+3=3; 8=4; 9–10=5. pT3a = extensão extraprostática; pT3b = vesícula seminal.",
    re:[/Gleason primário/, /Gleason secundário/, /Invasão de vesícula seminal/, /Extensão extraprostática/, /Invasão do colo vesical/, /^Total de linfonodos/, /^Linfonodos comprometidos/] },
  { calc:"colon", grupo:"Gastrointestinal", titulo:"Cólon e reto: pT e pN", chaves:"colorretal intestino",
    ajuda:"pT pela camada mais profunda invadida (submucosa T1, muscular própria T2, além dela T3, peritônio visceral T4a). pN: 1 linfonodo N1a, 2–3 N1b, 4–6 N2a, ≥7 N2b; depósitos sem linfonodo N1c.",
    re:[/^Extensão tumoral/, /^Depósitos tumorais$/, /^Estado dos linfonodos/, /^Linfonodos comprometidos$/, /^Total de linfonodos/] },
  { calc:"apendice", grupo:"Gastrointestinal", titulo:"Apêndice: pT e pN", chaves:"lamn mucinosa",
    ajuda:"pT pela camada mais profunda invadida, com mucina acelular contando como a camada que alcança. LAMN confinada à muscular própria entra como pTis (LAMN).",
    re:[/^Extensão tumoral/, /^Tipo histológico/, /^Depósitos tumorais$/, /^Estado dos linfonodos/, /^Linfonodos comprometidos$/, /^Total de linfonodos/] },
  { calc:"estomago", grupo:"Gastrointestinal", titulo:"Estômago: pT e pN", chaves:"gastrico",
    ajuda:"pN gástrico: 1–2 linfonodos N1; 3–6 N2; 7–15 N3a; ≥16 N3b. pT1a = lâmina própria/muscular da mucosa; pT1b = submucosa.",
    re:[/^Extensão tumoral/, /^Estado dos linfonodos/, /^Linfonodos comprometidos$/, /^Total de linfonodos/] },
  { calc:"esofago", grupo:"Gastrointestinal", titulo:"Esôfago: pT e pN", chaves:"barrett",
    ajuda:"pN esofágico: 1–2 linfonodos N1; 3–6 N2; ≥7 N3. pT1a mucosa; pT1b submucosa; pT2 muscular própria; pT3 adventícia.",
    re:[/^Extensão tumoral/, /^Linfonodos comprometidos/, /^Total de linfonodos/] },
  { calc:"pancreas", grupo:"Gastrointestinal", titulo:"Pâncreas exócrino: pT e pN", chaves:"pancreatico",
    ajuda:"pT pelo tamanho: ≤5 mm T1a; >5 e <10 T1b; 10 a 20 T1c; >20 e ≤40 T2; >40 T3 (T4 se envolver AMS, tronco celíaco ou hepática comum). pN: 1–3 N1; ≥4 N2.",
    re:[/^Tamanho do tumor/, /^Extensão tumoral/, /^Linfonodos comprometidos/, /^Total de linfonodos/] },
  { calc:"vesicula", grupo:"Gastrointestinal", titulo:"Vesícula biliar: pT e pN", chaves:"biliar colecisto",
    ajuda:"pT2a = tecido perimuscular do lado peritoneal; pT2b = lado hepático; pT3 = perfura a serosa ou invade fígado/órgão adjacente. pN: 1–3 N1; ≥4 N2.",
    re:[/^Extensão tumoral/, /^Linfonodos comprometidos/, /^Total de linfonodos/] },
  { calc:"chc", grupo:"Gastrointestinal", titulo:"Carcinoma hepatocelular: pT", chaves:"figado hepatico chc hcc",
    ajuda:"Solitário ≤20 mm pT1a; solitário >20 mm sem invasão vascular pT1b; com invasão pT2; múltiplos pT2 (maior ≤50 mm) ou pT3 (>50); invasão de grandes ramos pT4.",
    re:[/Número de tumores/, /Tamanho do maior tumor/, /^Invasão vascular/] },
  { calc:"gist", grupo:"Gastrointestinal", titulo:"GIST: pT e grau (mitoses)", chaves:"estromal",
    ajuda:"pT pelo tamanho: ≤20 mm T1; ≤50 T2; ≤100 T3; >100 T4. Grau: ≤5 mitoses/5 mm² baixo (G1); >5 alto (G2).",
    re:[/^Tamanho do tumor/, /Índice mitótico/] },
  { calc:"melanoma", grupo:"Pele", titulo:"Melanoma: pT (Breslow e ulceração)", chaves:"breslow pele cutaneo",
    ajuda:"Breslow: <0,8 mm sem ulceração pT1a; 0,8–1,0 ou ulcerado pT1b; >1–2 pT2; >2–4 pT3; >4 pT4. 'b' = ulceração presente.",
    re:[/Breslow/, /^Ulceração$/] },
  { calc:"cec", grupo:"Pele", titulo:"Carcinoma espinocelular de pele: pT", chaves:"escamoso cutaneo cec",
    ajuda:"pT pela maior dimensão: ≤20 mm T1; ≤40 T2; >40 T3. Vai para T3 com profundidade >6 mm, invasão perineural de nervo ≥0,1 mm, além da gordura ou erosão óssea.",
    re:[/Maior dimensão/, /Profundidade de invasão/, /Invasão perineural/, /além da gordura/, /Invasão óssea/] },
  { calc:"tireoide", grupo:"Endócrino", titulo:"Tireoide: pT", chaves:"carcinoma papilifero",
    ajuda:"pT pelo maior tumor: ≤10 mm T1a; ≤20 T1b; ≤40 T2; >40 ou extensão mínima extratireoidiana T3a; músculos pré-tireoidianos T3b; tecidos moles T4a; fáscia pré-vertebral T4b.",
    re:[/Tamanho do maior tumor/, /Extensão extratireoidiana/] },
  { calc:"rim", grupo:"Urológico", titulo:"Rim: pT e pN", chaves:"renal nefrectomia",
    ajuda:"pT pelo tamanho no rim: ≤40 mm T1a; ≤70 T1b; ≤100 T2a; >100 T2b. Gordura perirrenal/veia renal T3a; veia cava abaixo do diafragma T3b, acima T3c; além da fáscia T4.",
    re:[/^Tamanho do tumor/, /^Extensão tumoral/, /^Linfonodos comprometidos/, /^Total de linfonodos/] },
  { calc:"banff", grupo:"Gastrointestinal", titulo:"Fígado transplantado: RAI de Banff", chaves:"rejeicao banff rai",
    ajuda:"RAI = inflamação portal + dano aos ductos + inflamação do endotélio (0–3 cada, total 0–9). ≤2 indeterminado, 3–4 leve, 5–6 moderado, 7–9 grave.",
    re:[/^Inflamação portal/, /^Dano e inflamação dos ductos/, /^Inflamação do endotélio/] }
];
function ferrFichaOrgao(o){
  const proto = ferrProto(o.calc, o.tit); if (!proto) return null;
  const fs = allFields(proto);
  const campos = o.re.map(r => fs.find(f => r.test(f.label))).filter(Boolean).map(ferrCampo);
  return { id:"calc-" + o.calc, grupo:o.grupo, titulo:o.titulo, ajuda:o.ajuda, chaves:o.chaves, calcKey:o.calc, campos,
    calcular(v){
      const lista = ferrTrocar({ cur:proto, vals:ferrLimpa(v) }, calcList);
      const itens = lista.filter(s => !s.so).map(s => ({ label:s.label, value:s.value, why:s.why || "" }));
      return { itens, pendentes:lista.filter(s => s.so), texto: itens.map(s => `${s.label}: ${s.value}${s.why ? " (" + s.why + ")" : ""}`).join("; ") + (itens.length ? "." : "") };
    } };
}
function ferrFichaTnm(){
  const proto = ferrProto("mama", null); if (!proto) return null;
  const fs = allFields(proto), pega = re => fs.find(f => re.test(f.label));
  const desc = pega(/^Descritor TNM$/), suf = pega(/^Sufixo linfonodal/);
  const campos = [
    { id:"pT", rotulo:"pT", tipo:"texto", ajuda:"Categoria T patológica, ex.: pT2." },
    { id:"pN", rotulo:"pN", tipo:"texto", ajuda:"Categoria N patológica, ex.: pN1a. Em branco ou 'não aplicável' omite o N." },
    { id:"pM", rotulo:"pM", tipo:"texto", ajuda:"Só entra na sigla se for M1." }
  ];
  if (desc) campos.push({ id:"Descritor TNM", rotulo:"Descritor", tipo:"multi", opcoes:desc.opts, ajuda:"y = após terapia neoadjuvante; r = recorrência; m = tumores primários múltiplos." });
  if (suf) campos.push({ id:"Sufixo linfonodal", rotulo:"Sufixo linfonodal", tipo:"opcao", opcoes:suf.opts, ajuda:"(sn) quando só o linfonodo sentinela foi avaliado." });
  return { id:"pTNM", grupo:"pTNM", titulo:"Montagem do pTNM (y, r, m, sn)", chaves:"ptnm tnm estadiamento sigla prefixo sufixo", campos,
    ajuda:"Monta a sigla do estadiamento patológico: prefixos y (pós-terapia), r (recorrência), sufixo (m) de múltiplos e (sn) de sentinela.",
    calcular(v){ const t = ferrTrocar({ cur:proto, vals:Object.assign({ "Sufixo T":"" }, ferrLimpa(v), v.pT ? { pT:String(v.pT).trim() } : {}) }, () => tnmString());
      return { itens: t ? [{ label:"pTNM", value:t, why:"" }] : [], texto: t ? "Estadiamento patológico (pTNM): " + t + "." : "" }; },
    aplicar(v, res, prev, editado){
      if (editado || !cur) return ferrNota(prev);
      let n = 0; for (const k of ["pT", "pN", "pM", "Descritor TNM", "Sufixo linfonodal"]){ const f = allFields(cur).find(x => x.label === k); if (f && !ferrVazio(v[k]) && ferrAchaOpt(f, v[k]) !== undefined){ vals[k] = ferrAchaOpt(f, v[k]); src[k] = "manual"; n++; } }
      if (!n) return ferrNota(prev);
      renderForm(); changed(); return "Montagem aplicada ao checklist.";
    } };
}
function ferrFichaHans(){
  const marc = ["CD10", "BCL6", "MUM1"], op = ["Positivo", "Negativo"];
  return { id:"hans", grupo:"Linfoma", titulo:"Algoritmo de Hans (DLBCL: GCB × não GCB)", chaves:"linfoma difuso grandes celulas b cd10 bcl6 mum1 gcb",
    ajuda:"CD10 positivo = GCB. CD10 negativo: BCL6 negativo = não GCB; BCL6 positivo com MUM1 positivo = não GCB, MUM1 negativo = GCB.",
    campos: marc.map(m => ({ id:m, rotulo:m, tipo:"opcao", opcoes:op })),
    calcular(v){
      const res = {}; for (const m of marc) if (v[m]) res[m] = { r:v[m] };
      const h = ferrTrocar({ cur:{ tabela:"ihq" }, notaEdit:{ _imuno:{ sel:marc, res } } }, () => hansResult());
      return { itens: h ? [{ label:"Algoritmo de Hans", value:h, why:"" }] : [], texto: h ? `Algoritmo de Hans (CD10, BCL6, MUM1): ${h}.` : "" };
    },
    aplicar(v, res, prev, editado){
      const f = cur && allFields(cur).find(x => /Hans/.test(x.label)), h = res.itens[0] && res.itens[0].value;
      const o = f && h ? f.opts.find(x => fold(x).startsWith(fold(h).slice(0, 12))) : null;
      if (editado || !o) return ferrNota(prev);
      const base = cur.tabela === "ihq"; if (base){ const st = imunoState(); st.res = st.res || {}; for (const m of marc) if (v[m]){ if (!st.sel.includes(m)) st.sel.push(m); st.res[m] = Object.assign({}, st.res[m], { r:v[m] }); } renderImuno(); }
      vals[f.label] = o; src[f.label] = base ? "calc" : "manual"; renderForm(); changed(); return "Hans aplicado ao checklist.";
    } };
}
function ferrFichaIhq(){
  return { id:"ihq", grupo:"Imuno-histoquímica", titulo:"Painéis de IHQ sugeridos", chaves:"imuno ihq painel anticorpos marcadores",
    ajuda:"Escolha a suspeita: os marcadores de 1ª linha já vêm marcados. O texto sugere o estudo imuno-histoquímico complementar.",
    campos(v){
      const p = PAINEL_BY[v.painel];
      return [{ id:"painel", rotulo:"Suspeita / painel", tipo:"opcao", reativo:true, opcoes: PAINEIS.map(x => ({ v:x.id, t:x.nome })) }]
        .concat(p ? [{ id:"sel", rotulo:"Marcadores", tipo:"multi", opcoes: p.m.map(m => ({ v:m[0], t:m[0] + (m[1] ? " · " + m[1] : "") + (m[2] ? " (1ª linha)" : "") })) }] : []);
    },
    aoMudar(v, id){ if (id === "painel"){ const p = PAINEL_BY[v.painel]; v.sel = p ? p.m.filter(m => m[2]).map(m => m[0]) : []; } },
    calcular(v){
      const sel = v.sel || [], t = v.painel && sel.length ? imunoDefaultText({ painel:v.painel, sel, extra:[] }) : "";
      return { itens: t ? [{ label:"IHQ", value:sel.join(", "), why:"" }] : [], texto:t };
    },
    aplicar(v, res, prev, editado){
      if (!cur || !v.painel) return ferrNota(prev);
      const st = imunoState(); st.painel = v.painel; st.manual = true; st.sel = (v.sel || []).slice(); st.on = true; st.touchedOn = true;
      st.textoEd = !!editado; if (editado) st.texto = prev;
      renderImuno(); saveDraft(); return "Painel de IHQ aplicado ao caso.";
    } };
}
function ferrFichas(){ return [...ORGAOS.map(ferrFichaOrgao), ferrFichaTnm(), ferrFichaHans(), ferrFichaIhq()].filter(Boolean); }
function ferrBusca(q, max){
  const toks = fold(q).split(/[^a-z0-9]+/).filter(Boolean), todas = ferrFichas();
  if (!toks.length) return todas.slice(0, max || 99);
  return todas.map(f => { const t = fold(f.titulo + " " + f.grupo + " " + (f.chaves || "")); let s = 0; for (const k of toks){ if (!t.includes(k)) return null; s += fold(f.titulo).includes(k) ? 3 : 1; } return { f, s }; })
    .filter(Boolean).sort((a, b) => b.s - a.s).map(x => x.f).slice(0, max || 99);
}

/* aplicação no caso */
function ferrAchaOpt(f, valor){
  if (f.type === "text" || f.type === "num") return String(valor);
  const un = x => f.opts.find(o => fold(o) === fold(x)) || f.opts.find(o => fold(o).startsWith(fold(x)));
  return Array.isArray(valor) ? valor.map(un).filter(Boolean) : un(valor);
}
/* resultado que não tem campo no checklist aberto (outro órgão, prévia editada) ou pedido direto na folha */
let ferrNoCursor = false;
function ferrNota(texto){
  if (ferrNoCursor){ insereNaFolha(texto); return "Texto inserido no cursor."; }
  if (!cur) { insereNaFolha(texto); return "Texto inserido na folha."; }
  extraNotas().push({ texto, on:true }); renderNotas(); saveDraft(); return "Texto inserido como nota do caso.";
}
/* leva ao checklist os dados digitados na calculadora e o resultado: assim ele continua seguindo os dados */
function ferrAplicaPadrao(ficha, res, prev, editado, v){
  if (editado || !cur || cur.calc !== ficha.calcKey) return ferrNota(prev);
  const campo = l => allFields(cur).find(x => x.label === l), alvo = res.itens.map(s => ({ f:campo(s.label), s })).filter(x => x.f && ferrAchaOpt(x.f, x.s.value) !== undefined);
  if (!alvo.length) return ferrNota(prev);
  for (const [l, x] of Object.entries(ferrLimpa(v || {}))){ const f = campo(l), o = f && ferrAchaOpt(f, x); if (o !== undefined && o !== null) setVal(f, f.type === "num" ? String(o).trim().replace(",", ".") : o); }
  for (const { f } of alvo){ delete vals[f.label]; delete src[f.label]; nocalc.delete(f.label); }
  recalcula();
  for (const { f, s } of alvo){ const o = ferrAchaOpt(f, s.value); if (JSON.stringify(vals[f.label]) !== JSON.stringify(o)){ vals[f.label] = o; src[f.label] = "manual"; } }
  renderForm(); changed(); return "Dados e resultado aplicados ao checklist.";
}

/* ---------- máscaras dela como "exames" da casca: lista, seleção e texto da folha ---------- */
let EXAMS = [], current = null, extras = [];
/* De onde veio cada máscara (20/12/2026): OMS, protocolo CAP, as dela (Microscopia.md ou criadas no editor) ou rotina do site. Só lê os campos @who/@cap/@fonte. */
const ORIGENS = [["oms", "OMS"], ["cap", "CAP"], ["suas", "Suas"], ["rotina", "Rotina"]];
const WHO_LIVROS = { dig5: "OMS 5ª ed. · Tumores Digestivos", dig6: "OMS 6ª ed. · Tumores Digestivos" };
function origemDe(p){
  const cap = String(p.cap || ""), who = String(p.who || "").trim(), fonte = String(p.fonte || ""), tags = [], dica = [];
  const suas = /Microscopia\.md/i.test(cap) || (!cap && !who && !fonte);
  const capOficial = /Word oficial do CAP/i.test(fonte) || (cap && !/^Sem protocolo/i.test(cap));
  const oms = (who && who !== "nenhum") || /OMS\s*\dª/i.test(cap);
  if (suas){ tags.push("suas"); dica.push(/Microscopia\.md/i.test(cap) ? "Suas máscaras (importadas do seu Microscopia.md)" : "Criada por você no editor"); }
  if (capOficial){ tags.push("cap"); dica.push("Protocolo CAP: " + cap.replace(/\s*\+\s*OMS.*$/i, "").replace(/\s*\(inclui.*$/i, "").trim()); }
  if (oms){ tags.push("oms"); const m = cap.match(/OMS\s*\dª\s*ed\.?(\s*\([^)]*\))?/i); dica.push(WHO_LIVROS[who] || (m ? m[0] : "OMS") + (who && who !== "nenhum" && !WHO_LIVROS[who] ? " · " + who : "")); }
  if (!tags.length){ tags.push("rotina"); dica.push("Feita para o site: " + (cap.replace(/^Sem protocolo( CAP)?:?\s*/i, "") || "rotina")); }
  return { tags, dica: dica.join(" + ") };
}
const exameDe = p => ({ id:p.id, name:p.titulo, grupo:p.grupo, topo:p.topo || "", origem:origemDe(p),
  proto:[(p.cap.match(/\d+\.\d+\.\d+\.\d+/) || [""])[0] && "CAP " + p.cap.match(/\d+\.\d+\.\d+\.\d+/)[0], p.micros && p.micros.length > 1 ? p.micros.length + " variantes" : "", p.editado ? "editada" : ""].filter(Boolean).join(" · ") });
const ORDEM_ORGAOS = ["Esôfago", "Estômago", "Duodeno e Ampola", "Intestino Delgado", "Apêndice", "Cólon e Reto", "Ânus", "Fígado", "Vesícula e Vias Biliares", "Pâncreas"];
function orgaoDe(ex){
  const t = fold(ex.topo || "");
  if (!t) return "Outros";
  if (/esofag/.test(t)) return "Esôfago";
  if (/estomag|gastric|oxint|pilor/.test(t)) return "Estômago";
  if (/duoden|ampol|vater/.test(t)) return "Duodeno e Ampola";
  if (/delgad|jejun|ileo/.test(t)) return "Intestino Delgado";
  if (/apendic/.test(t)) return "Apêndice";
  if (/colon|reto|colorretal|polipo|\bintestin\b/.test(t)) return "Cólon e Reto";
  if (/\banus\b|\banal\b/.test(t)) return "Ânus";
  if (/figad|hepat/.test(t)) return "Fígado";
  if (/vesicul|biliar/.test(t)) return "Vesícula e Vias Biliares";
  if (/pancrea/.test(t)) return "Pâncreas";
  return ex.topo.trim() || "Outros";
}
const protoDe = ex => ex && PROTOS.find(p => p.id === ex.id) || null;
/* refaz a lista depois de rebuildProtos() (máscaras editadas por ela) */
function montarExames(){ EXAMS = PROTOS.map(exameDe); if (current && current.id) current = EXAMS.find(x => x.id === current.id) || current; }
/* máscaras que casam com a busca, da mais para a menos provável (mesmo critério da v1: com acerto forte, some o fraco) */
function buscarMascaras(q){
  const r = PROTOS.map((p, i) => ({ p, i, s:maskScore(p, q) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s || groupRank(a.p.grupo) - groupRank(b.p.grupo) || a.i - b.i);
  const top = r.length ? r[0].s : 0;
  return r.filter(x => top < 40 || x.s >= 6).map(x => EXAMS[x.i]);
}
function shortNameNoOrgao(ex, org){
  const s = String(ex.name || "");
  if (!org || org === "Outros") return s;
  const mapa = {
    "Esôfago": ["esofago"],
    "Estômago": ["estomago"],
    "Duodeno e Ampola": ["duodeno e ampola", "ampola de vater", "duodeno", "ampola"],
    "Intestino Delgado": ["intestino delgado", "jejuno e ileo", "ileo", "jejuno"],
    "Apêndice": ["apendice cecal", "apendice"],
    "Cólon e Reto": ["colon e reto", "colon", "reto"],
    "Ânus": ["anus", "anal"],
    "Fígado": ["figado transplantado", "figado"],
    "Vesícula e Vias Biliares": ["vesicula biliar", "vias biliares", "vesicula"],
    "Pâncreas": ["pancreas"]
  };
  const prefs = mapa[org] || [org];
  const sf = fold(s);
  for (const p of prefs){
    const pf = fold(p);
    if (sf.startsWith(pf)){
      const resto = s.slice(p.length).replace(/^\s*[·:\-–]\s*/, "").trim();
      if (resto) return resto;
    }
  }
  return s;
}
function organizaExamesPorOrgao(list){
  if (list.length < 15) return null;
  const porOrgao = new Map();
  for (const ex of list){
    const org = orgaoDe(ex);
    if (!porOrgao.has(org)) porOrgao.set(org, []);
    porOrgao.get(org).push(ex);
  }
  if (porOrgao.size < 2) return null;
  const orgs = [...porOrgao.keys()].sort((a, b) => {
    const ia = ORDEM_ORGAOS.indexOf(a), ib = ORDEM_ORGAOS.indexOf(b);
    if (ia >= 0 && ib >= 0) return ia - ib;
    if (ia >= 0) return -1;
    if (ib >= 0) return 1;
    if (a === "Outros") return 1;
    if (b === "Outros") return -1;
    return a.localeCompare(b, "pt-BR");
  });
  return orgs.map(org => [org, porOrgao.get(org)]);
}
/* filtro por origem: uma fileira de chips no topo da lista (guarda a escolha) */
function pillsOrigem(ex){
  const s = document.createElement("span"); s.className = "origs";
  for (const t of (ex.origem && ex.origem.tags) || []){ const i = document.createElement("i"); i.className = "orig orig-" + t; i.textContent = (ORIGENS.find(o => o[0] === t) || [t, t])[1]; s.append(i); }
  if (ex.origem) s.title = ex.origem.dica;
  return s;
}
function renderExams(){
  const wrap = $("exams"); wrap.textContent = ""; updMaskChip();
  const filtro = store.get("sin.v2.origem") || "";
  const barra = document.createElement("div"); barra.className = "orig-filtro"; barra.setAttribute("role", "group"); barra.setAttribute("aria-label", "Filtrar máscaras pela origem");
  for (const [k, rot] of [["", "Todas"], ...ORIGENS]){
    const n = k ? EXAMS.filter(x => x.origem && x.origem.tags.includes(k)).length : EXAMS.length;
    if (k && !n) continue;
    const b = document.createElement("button"); b.type = "button"; b.className = "orig-chip" + (k ? " orig-" + k : "") + (filtro === k ? " on" : "");
    b.setAttribute("aria-pressed", String(filtro === k)); b.textContent = rot + " " + n;
    b.title = { "": "Todas as máscaras", oms: "Criadas ou aprimoradas a partir da OMS (Blue Books)", cap: "Checklists dos protocolos oficiais do CAP", suas: "As suas máscaras (Microscopia.md ou criadas no editor)", rotina: "Feitas para o site: rotina, linfonodos, citologia" }[k];
    b.onclick = () => { store.set("sin.v2.origem", filtro === k ? "" : k); renderExams(); };
    barra.append(b);
  }
  wrap.append(barra);
  const vis = filtro ? EXAMS.filter(x => x.origem && x.origem.tags.includes(filtro)) : EXAMS;
  const nomes = [...new Set(vis.map(x => x.grupo))].sort((a, b) => groupRank(a) - groupRank(b) || a.localeCompare(b));
  const groups = nomes.map(g => [g, vis.filter(x => x.grupo === g)]);
  // Títulos retráteis, fechados por padrão; só aparecem grupos que têm máscara.
  let abertos = {}; try { abertos = JSON.parse(store.get("sin.v2.grupos") || "{}") || {}; } catch (_) {}
  let subAbertos = {}; try { subAbertos = JSON.parse(store.get("sin.v2.subgrupos") || "{}") || {}; } catch (_) {}
  const btnExame = (ex, org) => {
    const b = document.createElement("button");
    b.className = "exam"; b.type = "button";
    b.setAttribute("aria-pressed", current && ex.id === current.id ? "true" : "false");
    b.innerHTML = `<span class="name"></span><span class="proto"></span>`;
    b.querySelector(".name").textContent = org ? shortNameNoOrgao(ex, org) : shortName(ex);
    b.querySelector(".proto").textContent = ex.proto;
    b.querySelector(".proto").prepend(pillsOrigem(ex));
    b.dataset.id = ex.id;
    b.onclick = () => { selectExam(ex.id, false); if ($("examCol").classList.contains("peek")) hidePeekNow(); };
    b.title = fullName(ex);
    return b;
  };
  for (const [label, list] of groups){
    const box = document.createElement("div"); box.className = "exam-bloco" + (abertos[label] ? "" : " fechado");
    const h = document.createElement("button"); h.type = "button"; h.className = "exam-group";
    h.setAttribute("aria-expanded", String(!!abertos[label]));
    h.innerHTML = `<span class="exam-seta" aria-hidden="true">▸</span><span></span><span class="exam-n"></span>`;
    h.children[1].textContent = label; h.children[2].textContent = list.length;
    h.onclick = () => { const f = box.classList.toggle("fechado"); h.setAttribute("aria-expanded", String(!f));
      abertos[label] = !f; store.set("sin.v2.grupos", JSON.stringify(abertos)); };
    box.append(h); wrap.append(box);
    const subgrupos = organizaExamesPorOrgao(list);
    if (subgrupos){
      for (const [org, subList] of subgrupos){
        const subKey = label + " / " + org;
        const sbox = document.createElement("div"); sbox.className = "exam-sub-bloco" + (subAbertos[subKey] ? "" : " fechado");
        const sh = document.createElement("button"); sh.type = "button"; sh.className = "exam-subgroup";
        sh.setAttribute("aria-expanded", String(!!subAbertos[subKey]));
        sh.innerHTML = `<span class="exam-seta" aria-hidden="true">▸</span><span></span><span class="exam-n"></span>`;
        sh.children[1].textContent = org; sh.children[2].textContent = subList.length;
        sh.onclick = () => { const f = sbox.classList.toggle("fechado"); sh.setAttribute("aria-expanded", String(!f));
          subAbertos[subKey] = !f; store.set("sin.v2.subgrupos", JSON.stringify(subAbertos)); };
        sbox.append(sh);
        for (const ex of subList) sbox.append(btnExame(ex, org));
        box.append(sbox);
      }
    } else {
      for (const ex of list) box.append(btnExame(ex, ""));
    }
  }
}
function shortName(ex){ return String(ex.name); }
function fullName(ex){ return (ex.grupo ? ex.grupo + " · " : "") + shortName(ex); }
function selectExam(id, focus){
  const ex = EXAMS.find(x => x.id === id); if (!ex) return;
  current = ex; loadModel(ex); updMaskChip();
  if (focus) focusSheet();
}
function updMaskChip(){
  const c = $("maskChip"); if (!c || !current) return;
  $("maskChipTx").textContent = fullName(current); c.title = "Máscara selecionada: " + fullName(current);
}
const stripTags = t => String(t).replace(/<\/?[bui]>/gi, "");
const AL_CSS = { centro:"center", justificado:"justify", esquerda:"left", direita:"right" };
const CSS_AL = { center:"centro", justify:"justificado", right:"direita" };
const ALIGN_RE = /^\{\{(centro|justificado|esquerda|direita)\}\}/;
const stripMarks = t => stripTags(String(t).replace(ALIGN_RE, ""));
/* serializa um bloco editável (contenteditable) em linhas com <b>, <u>, <i>, {{alinhamento}}, listas e lacunas */
function serEditable(root){
  const lines = []; let cur = "", curAl = "";
  const BLOCK = /^(DIV|P|H[1-6]|BLOCKQUOTE|SECTION)$/;
  const alignOf = el => {
    if (!el || el.nodeType !== 1) return "";
    const a = CSS_AL[(el.style && el.style.textAlign) || el.getAttribute("align") || ""] || "";
    return a;
  };
  const tagOf = c => {
    let tag = { B:"b", STRONG:"b", U:"u", I:"i", EM:"i" }[c.nodeName];
    if (!tag && c.nodeName === "SPAN"){ const st = c.getAttribute("style") || "";
      if (/font-weight:\s*(bold|[6-9]00)/.test(st)) tag = "b"; else if (/underline/.test(st)) tag = "u"; else if (/italic/.test(st)) tag = "i"; }
    return tag;
  };
  const flush = force => { cur = cur.replace(/ {2,}/g, " ").replace(/^ +/, ""); if (cur !== "" || force) lines.push((curAl ? `{{${curAl}}}` : "") + cur); cur = ""; curAl = ""; };
  function walk(node, al){
    for (const c of node.childNodes){
      if (c.nodeType === 3){ const v = c.nodeValue.replace(/ /g, " ").replace(/\n/g, " "); if (v){ cur += v; if (!curAl) curAl = al; } continue; }
      if (c.nodeType !== 1) continue;
      if (c.classList && c.classList.contains("gap")){ cur += gapVal(c) ?? "____"; if (!curAl) curAl = al; continue; }   /* lacuna: o valor escolhido, ou ____ */
      if (c.nodeName === "DEL" || (c.classList && c.classList.contains("rmline"))) continue;   /* texto apagado pela correção (vermelho) não conta */
      if (c.nodeName === "BR"){ if (!curAl) curAl = al; flush(true); continue; }
      if (c.nodeName === "UL" || c.nodeName === "OL"){
        flush(false); let n = 0;
        for (const li of c.children){ if (li.nodeName !== "LI") continue; n++;
          cur = c.nodeName === "OL" ? n + ". " : "• "; curAl = alignOf(li) || alignOf(c) || al;
          walk(li, curAl); if (cur !== "") flush(false); }
        continue;
      }
      if (BLOCK.test(c.nodeName)){
        if (!/^(\d+\. |• )$/.test(cur)) flush(false);   /* <li><div>texto</div></li>: o marcador "1. " fica na mesma linha do texto */
        const a = alignOf(c) || al, before = lines.length;
        walk(c, a);
        if (cur !== "") flush(false); else if (lines.length === before){ curAl = a; flush(true); }
        continue;
      }
      const tag = tagOf(c);
      if (tag){ cur += `<${tag}>`; walk(c, al); cur += `</${tag}>`; } else walk(c, al);
    }
  }
  walk(root, "");
  flush(false);
  return lines.map(l => l.replace(/<(b|u|i)><\/\1>/g, "").replace(/<(b|u|i)>(\s*)<\/\1>/g, "$2")).join("\n").replace(/\n+$/, "");
}
function laudoTagged(){ return serEditable($("laudo")).replace(/\n{3,}/g,"\n\n").trim(); }
const norm = s => s.trim().replace(/[:\s]+$/,"").toLowerCase();

/* ============ FOLHA: modelo, cursor, texto e edições marcadas ============ */
const sheet = $("laudo");
try{ document.execCommand("defaultParagraphSeparator", false, "p"); }catch(e){}
let modelSig = "";
const sheetHasContent = () => !!laudoText().trim();
const modelIntact = () => !!modelSig && laudoTagged() === modelSig && !sheet.querySelector(".gap.filled");
function rangeAtEnd(el){ const r = document.createRange(); r.selectNodeContents(el); r.collapse(false); return r; }
/* devolve o cursor para onde ele estava (a folha guarda a última posição); nunca joga para o fim se já houver posição */
function focusSheet(){
  sheet.focus({ preventScroll: true });
  const s = getSelection(); let r = null;
  if (sheetRange && sheet.contains(sheetRange.startContainer) && sheet.contains(sheetRange.endContainer)) r = sheetRange;
  else if (sheet.lastElementChild) r = rangeAtEnd(sheet.lastElementChild);
  if (r){ s.removeAllRanges(); s.addRange(r); }
}
function resetSheetState(){ versions = []; verPtr = -1; $("verCount").textContent = ""; }
function loadModel(ex){
  resetSheetState(); closePop();
  poeHtml(sheet, modelSheetHtml(ex));
  modelSig = laudoTagged();
  pushVersion("Modelo"); scheduleCaseSave();
}
/* textos editáveis da folha (o rótulo das lacunas não conta) */
function sheetTextNodes(root){
  const out = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && n.parentElement.closest(".gap") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  let n; while ((n = w.nextNode())) out.push(n); return out;
}
const blockText = b => sheetTextNodes(b).map(n => n.nodeValue).join("");
function rangeFromOffsets(root, s, e){
  const nodes = sheetTextNodes(root); if (!nodes.length) return null;
  let pos = 0, sN = null, sO = 0, eN = null, eO = 0;
  for (const n of nodes){
    const L = n.nodeValue.length;
    if (!sN && pos + L > s){ sN = n; sO = s - pos; }
    if (sN && pos + L >= e){ eN = n; eO = e - pos; break; }
    pos += L;
  }
  const last = nodes[nodes.length - 1];
  if (!sN){ sN = last; sO = last.nodeValue.length; }
  if (!eN){ eN = last; eO = last.nodeValue.length; }
  const r = document.createRange(); r.setStart(sN, sO); r.setEnd(eN, eO); return r;
}
function offsetOf(root, node, off){
  const r = document.createRange(); r.setStart(root, 0);
  try{ r.setEnd(node, off); }catch(e){ return 0; }
  let pos = 0;
  for (const n of sheetTextNodes(root)){
    if (r.comparePoint(n, 0) > 0) break;
    pos += (n === r.endContainer ? r.endOffset : n.nodeValue.length);
    if (n === r.endContainer) break;
  }
  return pos;
}
/* insere texto (várias linhas) no cursor da folha */
function insertAtCaret(text){
  focusSheet();
  String(text).split("\n").forEach((ln, i) => { if (i) document.execCommand("insertParagraph"); if (ln) document.execCommand("insertText", false, ln); });
  scheduleEditVersion();
}

/* ================= Lacunas com opções, clicáveis na própria folha (vieram da microscopia da v1) ================= */
const escAttr = s => esc(s).replace(/"/g, "&quot;");
function parseGap(g){
  g = String(g);
  if (g.startsWith("#")) return { type:"num", unit:g.slice(1).trim() };
  if (g.trim() === "__") return { type:"text" };
  const multi = g.startsWith("+");
  const opts = (multi ? g.slice(1) : g).split("|").map(s => s.trim());
  const other = opts.includes("__");
  return { type: multi ? "many" : "one", opts: opts.filter(o => o !== "__"), other };
}
function gapSpec(o){
  if (o.type === "num") return "#" + (o.unit || "");
  if (o.type === "text") return "__";
  return (o.type === "many" ? "+" : "") + [...o.opts, ...(o.other ? ["__"] : [])].join("|");
}
function gapLabel(g, v, filled){
  const o = parseGap(g);
  if (filled) return v === "" ? "∅" : v;
  if (o.type === "num") return "__" + (o.unit ? (/^%/.test(o.unit) ? "" : " ") + o.unit : "");
  if (o.type === "text") return "__";
  return o.type === "many" ? "escolher (várias)" : "escolher";
}
function gapHtml(g, v, filled){
  return `<span class="gap${filled ? " filled" + (v === "" ? " empty-val" : "") : ""}" contenteditable="false" tabindex="0" data-g="${escAttr(g)}"${filled ? ` data-v="${escAttr(v)}" data-f="1"` : ""}>${esc(gapLabel(g, v, filled))}</span>`;
}
function tplToHtml(t){
  if (!t) return "";
  let h = String(t);
  if (!/<(p|div|br|ul|ol)\b/i.test(h)) h = h.replace(/\\n/g, "\n").split(/\n{2,}/).map(par => "<p>" + esc(par).replace(/\n/g, "<br>").replace(/\{([^{}<>]*)\}/g, (m, g) => "{" + g.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">") + "}") + "</p>").join("");
  h = h.replace(/<(?![a-z\/!])/gi, "&lt;");                         // "< 50%" numa opção não é etiqueta
  return h.replace(/\{([^{}<>]*)\}/g, (m, g) => gapHtml(g.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"), "", false));
}
const ALLOWED = new Set(["P","DIV","BR","B","STRONG","I","EM","U","UL","OL","LI","SPAN"]);
const STYLE_OK = /^(text-align|font-family|font-size|font-weight|font-style|text-decoration)$/;
function sanitize(html){
  const t = document.createElement("template"); t.innerHTML = html;
  const walk = node => {
    for (const el of [...node.children]){
      if (!ALLOWED.has(el.tagName)){ if (/^(SCRIPT|STYLE|IFRAME|OBJECT)$/.test(el.tagName)) el.remove(); else { walk(el); el.replaceWith(...el.childNodes); } continue; }
      const isGap = el.classList.contains("gap");
      for (const a of [...el.attributes]){
        if (isGap && /^(class|contenteditable|tabindex|data-g|data-v|data-f)$/.test(a.name)) continue;
        if (a.name === "style"){ const keep = [...el.style].filter(p => STYLE_OK.test(p)).map(p => `${p}:${el.style.getPropertyValue(p)}`).join(";"); if (keep) el.setAttribute("style", keep); else el.removeAttribute("style"); continue; }
        el.removeAttribute(a.name);
      }
      if (isGap) refazLacuna(el); else walk(el);
    }
  };
  walk(t.content);
  return t.innerHTML;
}
/* o texto de uma lacuna vem sempre do que ela guarda: nada que esteja dentro dela é aproveitado */
function refazLacuna(el){ el.textContent = gapLabel(el.dataset.g ?? "__", el.dataset.v || "", !!el.dataset.f); }
/* ---------- limpeza na escrita ---------- */
/* Todo HTML que não é texto fixo do programa (folha, versão, caso, máscara, resposta do Gemini) só vai à tela por poeHtml: sem script, sem nada que busque fora, sem tratador de evento. */
const ESTILO_RUIM = /\\|\/\*|url\s*\(|image(?:-set)?\s*\(|src\s*\(|expression|@import|position\s*:/i;
function limpaHtml(html){
  const t = document.createElement("template"); t.innerHTML = String(html ?? "");
  for (const el of t.content.querySelectorAll("*")){
    if (!/^(P|DIV|BR|B|STRONG|I|EM|U|S|SUB|SUP|UL|OL|LI|SPAN|FONT|H[1-6]|TABLE|THEAD|TBODY|TFOOT|TR|TD|TH|COLGROUP|COL|BLOCKQUOTE|HR|CODE)$/.test(el.tagName)){ /^(SCRIPT|STYLE|IFRAME|OBJECT|TEMPLATE|SVG|MATH)$/i.test(el.tagName) ? el.remove() : el.replaceWith(...el.childNodes); continue; }
    for (const a of [...el.attributes]) if (!/^(class|style|contenteditable|tabindex|data-[\w-]+|align|colspan|rowspan|width|face|size)$/i.test(a.name) || a.name === "style" && ESTILO_RUIM.test(a.value)) el.removeAttribute(a.name);
    if (el.classList.contains("gap")) refazLacuna(el);
    if (el.dataset.n) el.dataset.n = limpaHtml(el.dataset.n);
  }
  return t.innerHTML;
}
const poeHtml = (el, html) => { el.innerHTML = limpaHtml(html); return el; };
/* caixa de trabalho, fora da página */
const caixaHtml = html => poeHtml(document.implementation.createHTMLDocument("").createElement("div"), html);
function gapVal(el){ return el.dataset.f ? el.dataset.v || "" : null; }
function nodeText(root, gapFn){
  let out = "";
  const walk = n => {
    if (n.nodeType === 3){ out += n.nodeValue; return; }
    if (n.nodeType !== 1) return;
    if (n.classList && n.classList.contains("gap")){ out += gapFn(n); return; }
    if (n.tagName === "BR"){ out += "\n"; return; }
    const block = /^(P|DIV|LI|UL|OL)$/.test(n.tagName);
    if (block && out && !out.endsWith("\n")) out += "\n";
    for (const c of n.childNodes) walk(c);
    if (block && !out.endsWith("\n")) out += "\n";
  };
  for (const c of root.childNodes) walk(c);
  return out.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
/* A microscopia mora na própria folha: são os blocos com data-s="micro". */
const blocosMicro = () => [...sheet.querySelectorAll('[data-s="micro"]')];
const textoMicro = gapFn => blocosMicro().map(b => nodeText(b, gapFn)).join("\n").replace(/\n{3,}/g, "\n\n").trim();
function microText(){ return textoMicro(g => { const v = gapVal(g); return v == null ? "[__]" : v; }); }
let microDeFora = null;   // montando um caso que não está na folha (82-migra-v1.js)
function microRealText(){ return microDeFora ?? textoMicro(g => gapVal(g) || ""); }
function tidy(s){ return s.replace(/\s+([,.;:)])/g, "$1").replace(/\(\s+/g, "(").replace(/([,;])\s*([,;.])/g, "$2").replace(/ {2,}/g, " ").replace(/^\s*[,;.]\s*/, ""); }
/* ---------- popover de opções ---------- */
let popGap = null;
const joinList = a => a.length <= 1 ? (a[0] || "") : a.slice(0, -1).join(", ") + " e " + a[a.length - 1];
/* antes de mudar uma lacuna, guarda o que ela digitou desde a última versão: o Ctrl+Z volta um passo de cada vez */
function guardaEdicao(){ clearTimeout(editVerTimer); if (versions.length && versions[verPtr]?.html !== sheet.innerHTML) pushVersion("Sua edição"); }
function lacunaMudou(rotulo){ aplicaChecklist(); autoImuno(); mostraOfertas(); pushVersion(rotulo); scheduleCaseSave(); }
function setGap(el, v){
  el.dataset.v = v; el.dataset.f = "1"; el.className = "gap filled" + (v === "" ? " empty-val" : ""); el.textContent = gapLabel(el.dataset.g, v, true);
  lacunaParaCampo(el); lacunaMudou("Lacuna preenchida");
}
function clearGap(el){ delete el.dataset.v; delete el.dataset.f; el.className = "gap"; el.textContent = gapLabel(el.dataset.g, "", false); lacunaParaCampo(el); lacunaMudou("Lacuna limpa"); }
function closePop(){ $("gapPop").hidden = true; if (popGap) popGap.classList.remove("active"); popGap = null; }
function nextGap(from, onlyEmpty = true){
  const gs = [...sheet.querySelectorAll(".gap")];
  const i = from ? gs.indexOf(from) : -1;
  return gs.slice(i + 1).find(g => !onlyEmpty || !g.dataset.f) || (onlyEmpty ? gs.slice(0, Math.max(0, i)).find(g => !g.dataset.f) : null);
}
let porTeclado = false;   // Enter no popover: segue para a próxima lacuna mesmo com o automático desligado
function done(el, v){
  closePop(); guardaEdicao(); setGap(el, v);
  if (cfg.autoNext || porTeclado){ const n = nextGap(el); if (n){ n.scrollIntoView({ block:"nearest" }); openGap(n); return; } }
  el.focus();
}
function openGap(el){
  closePop();
  popGap = el; el.classList.add("active");
  const o = parseGap(el.dataset.g), pop = $("gapPop"); pop.innerHTML = "";
  const cur = el.dataset.f ? (el.dataset.v || "") : null;
  const mkRow = (ph, onOk, val, unit) => {
    const r = document.createElement("div"); r.className = "row";
    const i = document.createElement("input"); i.className = "field"; i.type = "text"; i.placeholder = ph; i.value = val || ""; i.autocomplete = "off";
    if (o.type === "num") i.inputMode = "decimal";
    const u = document.createElement("span"); u.className = "meta"; u.textContent = unit || "";
    const b = document.createElement("button"); b.className = "btn small primary"; b.type = "button"; b.textContent = "OK";
    const go = () => { const t = i.value.trim(); if (t) onOk(t); };
    b.onclick = go;
    i.onkeydown = e => {
      if (e.key === "Enter"){ e.preventDefault(); porTeclado = true; try{ go(); } finally{ porTeclado = false; } }
      if (e.key === "Escape"){ e.preventDefault(); closePop(); el.focus(); }
      if (!(/^Arrow(Up|Down)$/.test(e.key) && r.classList.contains("outro"))) e.stopPropagation();   // ↑ ↓ no "Outro" continuam o ciclo do popover
    };
    r.append(i); if (unit) r.append(u); r.append(b); pop.append(r); return i;
  };
  let focusEl = null;
  if (o.type === "num"){
    const lenUnit = /^(mm|cm)$/i.test(o.unit);
    const curUnit = cur && (cur.match(/\b(mm|cm)\s*$/) || [])[1];
    let unit = curUnit || o.unit;
    focusEl = mkRow("valor", t => done(el, fmtNum(t.replace(",", ".")) + (unit ? (/^%/.test(unit) ? "" : " ") + unit : "")), cur ? cur.replace(/\s*[^\d.,].*$/, "") : "", lenUnit ? "" : o.unit);
    if (lenUnit){
      const seg = document.createElement("div"); seg.className = "unit-seg"; seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "Unidade");
      for (const u of ["mm", "cm"]){
        const b = document.createElement("button"); b.type = "button"; b.textContent = u; b.setAttribute("aria-pressed", String(u === unit));
        b.onclick = () => { unit = u; seg.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x.textContent === u))); focusEl.focus(); };
        seg.append(b);
      }
      focusEl.after(seg);
      focusEl.addEventListener("keydown", e => { if (e.key === "m" || e.key === "c"){ e.preventDefault(); seg.querySelector(`button:nth-child(${e.key === "m" ? 1 : 2})`).click(); } });
    }
  } else if (o.type === "text"){
    focusEl = mkRow("digite o texto", t => done(el, t), cur || "");
  } else {
    const chosen = new Set(o.type === "many" && cur ? o.opts.filter(x => x && cur.includes(x)) : []);
    o.opts.forEach((opt, i) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "opt"; b.setAttribute("role", o.type === "many" ? "menuitemcheckbox" : "menuitemradio");
      const isOn = o.type === "many" ? chosen.has(opt) : cur === opt || (cur != null && opt.includes("__") && cur.startsWith(opt.split("__")[0]) && opt.split("__")[0] !== "");
      b.setAttribute("aria-checked", String(!!isOn));
      poeHtml(b, `<span>${opt === "" ? "<i>(nada)</i>" : esc(opt).replace(/__/g, "<u>&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</span>`);
      b.onclick = () => pick(i);
      pop.append(b);
    });
    const pick = i => {
      const opt = o.opts[i]; if (opt == null) return;
      if (o.type === "many"){
        if (chosen.has(opt)) chosen.delete(opt); else chosen.add(opt);
        pop.querySelectorAll("button.opt")[i].setAttribute("aria-checked", String(chosen.has(opt))); return;
      }
      if (opt.includes("__")){
        pop.querySelectorAll(".row.fill").forEach(r => r.remove());
        const inp = mkRow("complete: " + opt.replace(/__/g, "…"), t => done(el, opt.replace("__", t)));
        inp.parentElement.classList.add("fill"); inp.focus(); return;
      }
      done(el, opt);
    };
    pop._pick = pick;
    if (o.type === "many"){
      const r = document.createElement("div"); r.className = "row";
      const ok = document.createElement("button"); ok.className = "btn small primary"; ok.type = "button"; ok.textContent = "Pronto";
      ok.onclick = () => done(el, joinList(o.opts.filter(x => chosen.has(x))));
      r.classList.add("pronto"); r.append(ok); pop.append(r);
    }
    mkRow("Outro: digite", t => done(el, t)).parentElement.classList.add("outro");
  }
  const tools = document.createElement("div"); tools.className = "row";
  tools.innerHTML = `<span class="meta">${o.type === "one" || o.type === "many" ? "↑ ↓ escolhe · Enter confirma · ← → muda de lacuna · Esc fecha" : o.type === "num" && /^(mm|cm)$/i.test(o.unit) ? "m = mm · c = cm · Enter confirma" : "Enter confirma · Esc fecha"}</span><span class="spacer"></span>`;
  if (el.dataset.f){ const c = document.createElement("button"); c.className = "btn ghost small"; c.type = "button"; c.textContent = "Limpar"; c.onclick = () => { closePop(); guardaEdicao(); clearGap(el); el.focus(); }; tools.append(c); }
  pop.append(tools);
  pop.hidden = false;
  const r = el.getBoundingClientRect(), ph = pop.offsetHeight, pw = pop.offsetWidth;
  let top = r.bottom + 6; if (top + ph > innerHeight - 8) top = Math.max(8, r.top - ph - 6);
  let left = Math.min(r.left, innerWidth - pw - 8);
  pop.style.top = top + "px"; pop.style.left = Math.max(8, left) + "px";
  const primeiroFoco = focusEl || pop.querySelector("button.opt[aria-checked='true']") || pop.querySelector("button.opt") || pop.querySelector("input");
  primeiroFoco?.focus();
  requestAnimationFrame(() => { if (!pop.hidden && popGap === el && !pop.contains(document.activeElement)) primeiroFoco?.focus(); });
}
const gapAnterior = g => [...sheet.querySelectorAll(".gap")].reverse().find(x => x.compareDocumentPosition(g) & 4);
let digitado = "", digitadoT = 0;   // letras digitadas no popover: saltam para a opção que começa (ou contém) o texto
function teclaNoPopover(e){
  const pop = $("gapPop");
  if (pop.hidden || e.isComposing || e.ctrlKey && e.key !== "Enter" || e.metaKey || e.altKey) return;
  const ativo = document.activeElement, dentro = pop.contains(ativo);
  if (ativo && (ativo.tagName === "INPUT" || ativo.tagName === "TEXTAREA" || ativo.tagName === "SELECT") && !dentro) return;
  const bs = [...pop.querySelectorAll("button.opt")], ciclo = [...pop.querySelectorAll("button.opt, .row.pronto button, .row.outro input")];
  const alvo = dentro ? ativo : null, emInput = !!(alvo && alvo.tagName === "INPUT");
  if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); const g = popGap; closePop(); g && g.focus(); return; }
  if (e.key === "ArrowDown" || e.key === "ArrowUp"){
    if (emInput && !alvo.closest(".row.outro")) return;
    if (!ciclo.length) return;
    e.preventDefault(); e.stopPropagation();
    const i = alvo ? ciclo.indexOf(alvo) : -1;
    const prox = i < 0 ? (e.key === "ArrowDown" ? 0 : ciclo.length - 1) : (i + (e.key === "ArrowDown" ? 1 : -1) + ciclo.length) % ciclo.length;
    const n = ciclo[prox];
    if (n){ n.focus(); if (n.select) n.select(); n.scrollIntoView({ block:"nearest" }); }
    return;
  }
  if (emInput) return;
  if (e.key === "Enter" && e.ctrlKey){ const ok = pop.querySelector(".row.pronto button"); if (ok){ e.preventDefault(); e.stopPropagation(); porTeclado = true; try{ ok.click(); } finally{ porTeclado = false; } } return; }
  if (e.key === "Enter"){
    const btn = alvo && ciclo.includes(alvo) ? alvo : (pop.querySelector("button.opt[aria-checked='true']") || bs[0]);
    if (btn){ e.preventDefault(); e.stopPropagation(); porTeclado = true; try{ btn.click(); } finally{ porTeclado = false; } }
    return;
  }
  if (e.key === "ArrowLeft" || e.key === "ArrowRight"){   // outra lacuna, sem mudar valor
    const g = popGap, n = e.key === "ArrowRight" ? nextGap(g, false) : gapAnterior(g);
    if (n){ e.preventDefault(); e.stopPropagation(); closePop(); n.scrollIntoView({ block:"nearest" }); openGap(n); }
    return;
  }
  if (e.key === "Tab"){ e.preventDefault(); e.stopPropagation(); const g = popGap; closePop(); const n = e.shiftKey ? gapAnterior(g) : nextGap(g, false); if (n) openGap(n); return; }
  if (e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey && e.key !== " " && bs.length){
    const agora = Date.now(); digitado = agora - digitadoT > 900 ? "" : digitado; digitadoT = agora; digitado += fold(e.key);
    const txt = b => fold((b.querySelector("span") || b).textContent), i = alvo ? bs.indexOf(alvo) : -1;
    const ordem = [...bs.slice(i + 1), ...bs.slice(0, i + 1)];   // quando repete a mesma letra, passa para a seguinte
    const n = ordem.find(b => txt(b).startsWith(digitado)) || ordem.find(b => txt(b).includes(digitado));
    if (n){ e.preventDefault(); e.stopPropagation(); n.focus(); n.scrollIntoView({ block:"nearest" }); }
  }
}
document.addEventListener("keydown", teclaNoPopover, true);
document.addEventListener("mousedown", e => { if (!$("gapPop").hidden && !e.target.closest("#gapPop") && !e.target.closest(".gap")) closePop(); });
/* última lacuna antes do cursor (ou a que está em foco) */
function lacunaAntesDoCursor(){
  const f = document.activeElement && document.activeElement.closest && document.activeElement.closest(".gap"); if (f && sheet.contains(f)) return f;
  const s = getSelection(), r = s.rangeCount && sheet.contains(s.anchorNode) ? s.getRangeAt(0) : sheetRange; if (!r || !sheet.contains(r.startContainer)) return null;
  return [...sheet.querySelectorAll(".gap")].filter(x => r.comparePoint(x, 0) < 0).pop() || null;
}
/* F2 e Tab: próxima lacuna ainda vazia */
function nextField(){
  const n = nextGap(popGap || lacunaAntesDoCursor());
  if (!n){ setStatus("Todas as lacunas já foram preenchidas.", "ok"); return false; }
  n.scrollIntoView({ block:"nearest" }); openGap(n); return true;
}
sheet.addEventListener("click", e => { const g = e.target.closest(".gap"); if (g){ e.preventDefault(); openGap(g); } });
sheet.addEventListener("keydown", e => {
  const g = e.target.closest && e.target.closest(".gap");
  if (g && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); openGap(g); return; }
  if (e.altKey && !e.ctrlKey && !e.shiftKey && e.key === "ArrowDown"){   // abre a lacuna mais próxima adiante do cursor
    const n = nextGap(lacunaAntesDoCursor(), false);
    if (n){ e.preventDefault(); n.scrollIntoView({ block:"nearest" }); openGap(n); }
    return;
  }
  if (e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.altKey && cfg.tabGap && nextGap(null)){ e.preventDefault(); nextField(); }
});

/* ================= O laudo dela escrito na folha ================= */
/* Cada bloco leva data-s (seção) e data-k (chave): é por eles que o checklist vai trocar só o que ele mesmo escreveu. */
const TITULO_OBRIGATORIO = /^(MACROSCOPIA|MICROSCOPIA|DIAGNÓSTICO):$/;
/* modelo da folha: o dela (cfg.tpl) ou o da máscara; MACROSCOPIA entra quando o modelo é o padrão */
function modeloDaFolha(){
  const t = cur && cur.tpl ? cur.tpl.replace(/\\n/g, "\n") : cfg.tpl;
  return t.trim() === TPL_DEFAULT.trim() ? "MACROSCOPIA:\n{macroscopia}\n\n" + t : t;
}
/* microscopia padrão em parágrafos no formato da folha, com as lacunas dentro */
function microFolha(tpl, campos){   // campos = os do checklist aberto, para ligar as lacunas que são o mesmo dado
  const t = caixaHtml(sanitize(tplToHtml(tpl))); if (campos) ligaLacunas(t, campos);
  const out = []; let solto = [];
  const par = (nos, al) => { const d = document.createElement("div"); d.append(...nos); const h = d.innerHTML.trim(); if (h && h !== "<br>") out.push(`<p style="${PSTYLE}${al ? ";text-align:" + al : ""}">${h}</p>`); };
  const fecha = () => { if (solto.length) par(solto); solto = []; };
  for (const n of [...t.childNodes]){
    if (n.nodeType === 1 && /^(P|DIV)$/.test(n.tagName)){ fecha(); par([...n.childNodes], n.style.textAlign); }
    else if (n.nodeType === 1 && /^(UL|OL)$/.test(n.tagName)){ fecha(); out.push(n.outerHTML); }
    else solto.push(n);
  }
  fecha(); return out;
}
/* blocos do laudo, na ordem do modelo: [{ s, k, html }] */
function blocosDoLaudo(){
  const notas = [...notasText()].map(n => cfg.notaDash && !/^[-•]/.test(n) ? "- " + n : n), porTexto = (t, html) => ({ k:Math.abs(hash(t)).toString(36), html }), refs = cfg.refLine ? refsFor(cur) : [];
  const diag = diagBlock(capsDiag(autoDiagnosis().trim()), notas);
  const linha = h => `<p style="${PSTYLE}">${h || "<br>"}</p>`, VAZIA = linha("");
  const PARTE = {
    macroscopia: ["macro", [VAZIA]],
    microscopia: ["micro", microFolha(microTemplate(cur), allFields(cur))],
    diagnostico: ["diag", diag.length ? diag : [VAZIA]],
    sinoptico: ["syn", synHtml().map((html, i) => { const l = synLines()[i]; return { k:l.sec ? "#" + l.sec : l.label, html }; })],
    nota: ["nota", notas.map(n => porTexto(n, linha(esc(n))))],
    referencias: ["refs", refs.map(r => porTexto(r, `<p style="${smallStyle()}">${esc(r)}</p>`))],
    consenso: ["cons", caseInfo.consenso ? [`<p style="${smallStyle()}">* Este caso foi submetido à reunião de consenso entre os médicos patologistas desta instituição.</p>`] : []]
  };
  const VAL = { clinica:(caseInfo.clin || "").trim(), material:caseMaterial(), protocolo:fullName(current), ajcc:cur.ajcc || "8ª edição do AJCC",
    cap: !/^sem protocolo/i.test(cur.cap) && cfg.refLine ? cur.cap.replace(/\s*\(confira.*\)$/i, "") : "" };
  const out = []; let titulo = null;
  const poe = (s, b) => out.push(typeof b === "string" ? { s, html:b } : { s, html:b.html, k:s + ":" + b.k });
  const espaco = () => { if (out.length && out[out.length - 1].s !== "br") poe("br", VAZIA); };
  for (const bruta of modeloDaFolha().split("\n")){
    const l = bruta.trim(), so = l.match(/^\{(\w+)\}$/);
    if (so && PARTE[so[1]]){
      const [s, linhas] = PARTE[so[1]];
      if (linhas.length || (titulo && TITULO_OBRIGATORIO.test(titulo)) || (s === "micro" && isIhq())){   // laudo de IHQ: tabela e, abaixo, o lugar do comentário
        if (titulo) poe("tit", linha("<b>" + esc(titulo) + "</b>")); if (s === "micro") ihqTableHtml().forEach(h => poe("ihq", h)); (linhas.length ? linhas : [VAZIA]).forEach(h => poe(s, h)); }
      titulo = null; continue;
    }
    if (titulo){ poe("tit", linha("<b>" + esc(titulo) + "</b>")); titulo = null; }
    if (!l){ espaco(); continue; }
    if (isHeading(l) && !/\{/.test(l)){ titulo = l; continue; }          // só entra se a seção tiver conteúdo
    const chaves = [...l.matchAll(/\{(\w+)\}/g)].map(m => m[1]);
    if (chaves.length && chaves.every(k => !VAL[k])) continue;
    const t = l.replace(/\{(\w+)\}/g, (m, k) => VAL[k] ?? ""), rot = t.match(/^([A-ZÀ-Ý][A-ZÀ-Ý ()/]+:)\s*(\S[\s\S]*)$/);
    poe("linha", linha(rot ? "<b>" + esc(rot[1]) + "</b> " + esc(rot[2]) : esc(t)));
  }
  while (out.length && out[out.length - 1].s === "br") out.pop();
  const n = {}; for (const b of out) if (b.k == null) b.k = b.s + ":" + (b.s === "tit" ? elDoHtml(b.html).textContent : (n[b.s] = (n[b.s] ?? -1) + 1));
  return out;
}
/* troca a máscara do motor e zera o caso (checklist, notas e variante) */
function casoNovoNoMotor(p){ cur = p; vals = {}; spec = {}; src = {}; reserva = {}; notaSel = {}; notaEdit = {}; nocalc = new Set(); microVar = 0; escritas = {}; caseInfo = { clin:"", mat:"", consenso:false }; }
/* HTML da folha para uma máscara recém-escolhida */
function modelSheetHtml(ex){
  const p = protoDe(ex); casoNovoNoMotor(p); if (!p) return "";
  return blocosDoLaudo().map(b => marcaBloco(b).outerHTML).join("");
}

/* ================= Copiar para o Word ================= */
/* cópia limpa da folha: lacunas viram texto, títulos sem conteúdo somem, formatação explícita em cada parágrafo */
function folhaParaCopia(html){
  const t = caixaHtml(html);
  t.querySelectorAll(".gap").forEach(g => { const v = gapVal(g); g.replaceWith(v != null ? v : cfg.gapMode === "drop" ? "" : "____"); });
  t.querySelectorAll("p, li").forEach(p => { if (p.dataset.s === "micro"){ p.normalize(); const h = tidy(p.innerHTML.trim()); p.innerHTML = h || "<br>"; } });
  const vazio = n => !n.textContent.replace(/\u00a0/g, " ").trim();
  const filhos = () => [...t.children];
  for (const n of filhos()) if (!n.dataset.box && isHeading(n.textContent.trim())){
    let m = n.nextElementSibling; while (m && vazio(m)) m = m.nextElementSibling;
    if (!m || !m.dataset.box && isHeading(m.textContent.trim()) && !/^(UL|OL|TABLE)$/.test(m.tagName)){ let x = n.nextElementSibling; n.remove(); while (x && x !== m){ const y = x.nextElementSibling; x.remove(); x = y; } }
  }
  filhos().forEach((n, i, a) => { if (vazio(n) && (!i || vazio(a[i - 1]))) n.remove(); });
  while (t.lastElementChild && vazio(t.lastElementChild)) t.lastElementChild.remove();
  t.querySelectorAll("font").forEach(f => { const s = document.createElement("span"); if (f.face) s.style.fontFamily = f.face; s.append(...f.childNodes); f.replaceWith(s); });
  t.querySelectorAll("[style]").forEach(n => { n.style.removeProperty("color"); n.style.removeProperty("background-color"); });
  t.querySelectorAll("p, div, li").forEach(n => {
    if (n.dataset.box) return;
    const al = n.style.textAlign, fs = parseFloat(n.style.fontSize), menor = fs && fs < (+cfg.size || 12);
    n.setAttribute("style", PSTYLE + (menor ? ";font-size:" + fs + "pt" : "") + (al ? ";text-align:" + al : ""));
  });
  const texto = stripMarks(serEditable(t).split("\n").map(stripMarks).join("\n")).replace(/\n{3,}/g, "\n\n").trim();
  t.querySelectorAll("*").forEach(n => { for (const a of [...n.attributes]) if (a.name.startsWith("data-")) n.removeAttribute(a.name); });
  return { texto, html:`<div style="font-family:${cfg.font},Helvetica,sans-serif;font-size:${cfg.size}pt">${t.innerHTML}</div>` };
}
async function copyToClipboard(plain, html){
  try{ await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([html], { type:"text/html" }), "text/plain": new Blob([plain], { type:"text/plain" }) })]); return true; }catch(e){}
  try{
    const h = document.createElement("div"); h.style.cssText = "position:fixed;left:-9999px;top:0;background:#fff;color:#000"; poeHtml(h, html); document.body.append(h);
    const r = document.createRange(); r.selectNodeContents(h); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    const ok = document.execCommand("copy"); s.removeAllRanges(); h.remove(); if (ok) return true;
  }catch(e){}
  return false;
}
async function doCopy(){
  const { texto, html } = folhaParaCopia(sheet.innerHTML);
  if (!texto){ setStatus("Nada para copiar ainda.", "err"); return; }
  if (await copyToClipboard(texto, html)) setStatus(`Laudo copiado em ${cfg.font} ${fmtNum(cfg.size)}. Cole no Word.`, "ok");
  else { const r = document.createRange(); r.selectNodeContents(sheet); const s = getSelection(); s.removeAllRanges(); s.addRange(r); setStatus("Laudo selecionado. Aperte Ctrl+C para copiar."); }
  caseCopied = true; saveCaseNow();
}
$("copiar").onclick = () => doCopy();

/* ================= Checklist → folha, ao vivo ================= */
/* Cada linha que o checklist escreve leva data-k (chave) e data-a (o texto que ELE escreveu). Se o texto da folha ainda é igual
   a data-a, a linha é do checklist e pode ser trocada. Se é diferente, ela mexeu: a linha fica como está e a troca é só oferecida (data-n). */
const SECOES_VIVAS = ["ihq", "diag", "syn", "nota", "refs", "cons"];
/* o que fazer com cada linha (lógica pura): atual = [{k, auto, texto, pend}], novas = [{k, texto}], escritas = { k: texto } da última vez */
function planoDaSecao(atual, novas, escritas){
  const plano = [], por = new Map(atual.map(a => [a.k, a]));
  for (const n of novas){
    const a = por.get(n.k);
    if (!a) plano.push({ k:n.k, acao: escritas[n.k] === n.texto ? "apagada" : "poe" });      // ela apagou a linha: só volta se o dado mudar
    else if (a.texto === n.texto) plano.push({ k:n.k, acao:"casa" });
    else if (a.texto === a.auto) plano.push({ k:n.k, acao:"troca" });
    else plano.push({ k:n.k, acao: n.texto === a.auto ? "dela" : "oferece" });
  }
  const querem = new Set(novas.map(n => n.k));
  for (const a of atual) if (!querem.has(a.k)) plano.push({ k:a.k, acao: a.texto === a.auto ? "tira" : a.auto === "" ? "dela" : "oferece-tirar" });
  return plano;
}
const textoDoBloco = el => (el.dataset.box || el.tagName === "TABLE" ? [...el.querySelectorAll(el.tagName === "TABLE" ? "td,th" : "p,div,li")].map(x => x.textContent).join("\n") || el.textContent : el.textContent).replace(/[\u00a0 \t]+/g, " ").trim();
const elDoHtml = h => { const t = document.createElement("template"); t.innerHTML = limpaHtml(h); return t.content.firstElementChild; };
const filhosDaFolha = () => [...sheet.children];
/* Enter dentro de uma linha do checklist faz o navegador copiar as marcas para o pedaço novo: só um fica com a chave, o outro passa a ser dela */
function soltaRepetidas(){
  const vistos = new Map();
  for (const el of sheet.querySelectorAll("[data-k]")){ const k = el.dataset.k; if (!vistos.has(k)) vistos.set(k, []); vistos.get(k).push(el); }
  for (const l of vistos.values()) if (l.length > 1){
    const dono = l.find(x => textoDoBloco(x) === x.dataset.a) || l.find(x => textoDoBloco(x)) || l[0];
    l.forEach(x => { if (x !== dono) for (const a of ["k", "a", "n"]) delete x.dataset[a]; });
  }
}
/* grupos vivos que o motor quer na folha agora: { s, titulo, linhas:[{ k, html, texto }] }, na ordem do modelo */
function gruposVivos(){
  const out = []; let titulo = null;
  for (const b of blocosDoLaudo()){
    if (b.s === "tit"){ titulo = b; continue; }
    if (!SECOES_VIVAS.includes(b.s)){ if (b.s !== "br") titulo = null; continue; }
    let g = out.find(x => x.s === b.s); if (!g) out.push(g = { s:b.s, titulo, linhas:[] });
    g.linhas.push({ k:b.k, html:b.html, texto:textoDoBloco(elDoHtml(b.html)) }); titulo = null;
  }
  return out;
}
function marcaBloco(b){ const el = elDoHtml(b.html); el.dataset.s = b.s; if (b.s !== "br") el.dataset.k = b.k; if (SECOES_VIVAS.includes(b.s) || b.s === "tit") el.dataset.a = textoDoBloco(el); return el; }
/* o que o checklist já escreveu neste caso (chave → texto); é assim que uma linha apagada por ela não volta sozinha */
let escritas = {};
function lembraEscritas(){ escritas = {}; for (const el of sheet.querySelectorAll("[data-a]")) if (el.dataset.s !== "tit") escritas[el.dataset.k] = el.dataset.a; }
const daSecao = s => filhosDaFolha().filter(x => x.dataset.s === s);
function depoisDaSecao(ordem, s){   // último elemento da seção anterior que existe na folha
  const i = ordem.indexOf(s);
  for (let j = i - 1; j >= 0; j--){ const l = daSecao(ordem[j]); if (l.length) return l[l.length - 1]; }
  return null;
}
/* folha que nunca passou pelo checklist (caso antigo reaberto ou texto colado): nada é escrito sem ela pedir */
const folhaSemMarcas = () => !!cur && sheetHasContent() && !sheet.querySelector("[data-k]");
function aplicaChecklist(){
  if (!cur || folhaSemMarcas()) return;
  soltaRepetidas();
  const grupos = gruposVivos(), ordem = ["macro", "micro", "diag", "syn", "nota", "refs", "cons"], VAZIA = () => marcaBloco({ s:"br", k:"br", html:`<p style="${PSTYLE}"><br></p>` });
  for (const s of SECOES_VIVAS){
    const g = grupos.find(x => x.s === s) || { s, titulo:null, linhas:[] };
    const els = new Map(daSecao(s).filter(x => x.dataset.k).map(x => [x.dataset.k, x]));
    const atual = [...els].map(([k, el]) => ({ k, auto:el.dataset.a || "", texto:textoDoBloco(el) }));
    const porK = new Map(g.linhas.map(l => [l.k, l]));
    let antes = null;
    const avanca = el => { antes = el; while (antes.nextElementSibling && antes.nextElementSibling.dataset.s === s && !antes.nextElementSibling.dataset.k) antes = antes.nextElementSibling; };
    for (const { k, acao } of planoDaSecao(atual, g.linhas, escritas)){
      const el = els.get(k), l = porK.get(k);
      if (acao === "casa"){ el.dataset.a = l.texto; delete el.dataset.n; }
      else if (acao === "troca"){ const novo = marcaBloco({ s, k, html:l.html }); el.replaceWith(novo); els.set(k, novo); }
      else if (acao === "dela") delete el.dataset.n;
      else if (acao === "oferece") el.dataset.n = l.html;
      else if (acao === "oferece-tirar") el.dataset.n = "";
      else if (acao === "tira"){ el.remove(); els.delete(k); }
      else if (acao === "poe"){
        const novo = marcaBloco({ s, k, html:l.html });
        if (antes) antes.after(novo);
        else if (daSecao(s).length) daSecao(s)[0].before(novo);
        else if (s === "ihq"){ const m = daSecao("micro")[0]; m ? m.before(novo) : sheet.append(novo); }
        else {
          const ancora = depoisDaSecao(ordem, s), bloco = [VAZIA(), ...(g.titulo ? [marcaBloco({ s:"tit", k:g.titulo.k, html:g.titulo.html })] : []), novo];
          ancora ? ancora.after(...bloco) : sheet.append(...bloco);
        }
        els.set(k, novo);
      }
      if (els.get(k) && porK.has(k)) avanca(els.get(k));
    }
    // seção que ficou vazia leva junto o título que o checklist pôs e a linha em branco
    if (!g.linhas.length && !daSecao(s).length && s !== "ihq"){
      const tit = filhosDaFolha().find(x => x.dataset.s === "tit" && x.dataset.k === TITULO_DE[s]);
      if (tit && textoDoBloco(tit) === tit.dataset.a){ const br = tit.previousElementSibling; if (br && !br.textContent.trim()) br.remove(); tit.remove(); }
    }
  }
  if (!daSecao("syn").length) juntaVazias();
  lembraEscritasNovas(grupos);
}
const TITULO_DE = { nota:"tit:NOTAS:", refs:"tit:REFERÊNCIAS:" };
/* duas linhas em branco seguidas, as duas postas pelo modelo, viram uma */
function juntaVazias(){ for (const el of filhosDaFolha()){ const p = el.previousElementSibling; if (p && el.dataset.s === "br" && p.dataset.s === "br" && !el.textContent.trim() && !p.textContent.trim()) el.remove(); } }
function lembraEscritasNovas(grupos){ const n = {}; for (const g of grupos) for (const l of g.linhas) n[l.k] = l.texto; escritas = n; }

/* ---------- trechos dela que o checklist quer mudar ---------- */
const ofertas = () => [...sheet.querySelectorAll("[data-n]")];
function resolveOferta(el, atualizar){
  guardaEdicao();
  if (atualizar){
    if (!el.dataset.n){ el.remove(); }
    else el.replaceWith(marcaBloco({ s:el.dataset.s, k:el.dataset.k, html:el.dataset.n }));
  } else if (el.dataset.n){ el.dataset.a = textoDoBloco(elDoHtml(el.dataset.n)); delete el.dataset.n; }
  else for (const a of ["k", "a", "n"]) delete el.dataset[a];      // o campo saiu do checklist e ela quis manter a linha: passa a ser só dela
  pushVersion(atualizar ? "Atualizado pelo checklist" : "Mantido o seu texto"); scheduleCaseSave(); mostraOfertas();
}
let mostraOfertas = () => {};   // o painel (149-v2-checklist.js) desenha o aviso

/* ---------- estado do motor guardado com a aba e com cada versão ---------- */
const motorDoCaso = () => structuredClone({ vals, spec, src, notaSel, notaEdit, caseInfo, microVar, nocalc:[...nocalc], escritas });
function usaMotor(m){
  if (!m) return;
  const c = structuredClone(m);
  vals = c.vals || {}; spec = c.spec || {}; src = c.src || {}; notaSel = c.notaSel || {}; notaEdit = c.notaEdit || {}; caseInfo = c.caseInfo || { clin:"", mat:"", consenso:false };
  microVar = c.microVar || 0; nocalc = new Set(c.nocalc || []); escritas = c.escritas || {}; reserva = {};
  aplicaCondicional(); firmaCalculados();
}
let desenhaPainel = () => {};   // refaz checklist, notas e IHQ a partir do estado (149)

/* ---------- gatilhos ---------- */
let vivaQuem = "", vivaQuando = 0;
/* leva o estado do checklist para a folha e empilha uma versão; digitação seguida no mesmo campo vira uma versão só */
function folhaViva(rotulo){
  if (!cur) return;
  const antes = sheet.innerHTML;
  if (versions.length && versions[verPtr]?.html !== antes) { clearTimeout(editVerTimer); pushVersion("Sua edição"); }
  camposParaLacunas(); aplicaChecklist();
  if (sheet.innerHTML !== antes){
    const campo = document.activeElement?.closest?.(".frow")?.dataset.label || "", nome = rotulo || (campo ? "Checklist: " + campo.replace(/\*$/, "") : "Checklist");
    const ult = versions[versions.length - 1], junto = document.activeElement?.tagName === "INPUT" && vivaQuem === nome && Date.now() - vivaQuando < 4000 && ult && ult.label === nome && versions.length > 1;
    if (junto) versions.pop();
    pushVersion(nome); vivaQuem = nome; vivaQuando = Date.now();
  } else if (versions[verPtr]) versions[verPtr].motor = motorDoCaso();
  scheduleCaseSave(); mostraOfertas();
}
function saveDraft(){ folhaViva(); }
const fillStatus = (t, tipo) => setStatus(t, tipo);
function gapCount(){}
/* o motor da v1 grava 400 ms depois; aqui a folha muda na hora */
changed = () => { if (!cur) return; aplicaCondicional(); redesenhaLinhas(recalcula()); refreshState(); clearTimeout(saveT); folhaViva(); };
/* texto digitado na microscopia pode trazer o diagnóstico ("compatível com …"), como na v1 */
let vivaT = null;
sheet.addEventListener("input", () => { clearTimeout(vivaT); vivaT = setTimeout(() => { if (!cur) return; const antes = sheet.innerHTML; aplicaChecklist(); autoImuno(); mostraOfertas(); if (sheet.innerHTML !== antes) scheduleCaseSave(); }, 700); });
/* ================= Microscopia na folha: variantes do texto padrão e outra máscara (outro órgão ou frasco) ================= */
let addPick = null, microRange = null;
const FRASCO_RE = /^\s*(\d{1,2})\s*[).-]\s*\S/;
function microParas(){ return blocosMicro(); }
function frascoNums(){ return microParas().map(p => (p.textContent.match(FRASCO_RE) || [])[1]).filter(Boolean).map(Number); }
function hasFrascos(){ return frascoNums().length > 0; }
function topoOf(p){
  if (!p) return "";
  if (p.topo) return p.topo;
  const t = p.titulo.split("·")[0].trim();
  if (/^(Rotina|Ginecológico|Urológico|Gastrointestinal|Geral|Biomarcadores|Endócrino|Pele|Órgãos associados)$/.test(p.grupo)) return t;
  return p.grupo;
}
function renderAddList(){
  renderList("addList", id => { addPick = id; syncAddList(); const p = PROTOS.find(x => x.id === id); $("addLabel").value = topoOf(p); $("addOk").disabled = false; $("addMsg").textContent = ""; }, $("addBusca").value);
  syncAddList();
}
function syncAddList(){ $("addList").querySelectorAll(".pitem").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.id === addPick))); }
$("addBusca").addEventListener("input", renderAddList);
$("addMask").onclick = () => {
  if (!cur) return;
  addPick = null; $("addOk").disabled = true; $("addMsg").textContent = ""; $("addBusca").value = ""; $("addLabel").value = "";
  $("addMain").textContent = cur.titulo;
  const nums = frascoNums(), numbered = nums.length > 0, hasText = !!microRealText().trim();
  const next = numbered ? Math.max(...nums) + 1 : hasText ? 2 : 1;
  $("addNum").innerHTML = '<option value="">Sem número</option>' + Array.from({ length: 15 }, (_, i) => `<option value="${i + 1}">${i + 1})</option>`).join("");
  $("addNum").value = String(next);
  $("addFirstWrap").hidden = numbered || !hasText; $("addFirst").checked = true;
  $("addFirstLabel").value = topoOf(cur);
  syncFirst();
  microRange = sheetRange && blocosMicro().find(b => b.contains(sheetRange.endContainer)) || null;   // parágrafo da microscopia onde está o cursor
  $("addCursor").disabled = !microRange; document.querySelector('input[name="addWhere"][value="fim"]').checked = true;
  renderAddList(); openModal("addModal"); $("addBusca").focus();
};
function syncFirst(){
  const show = !$("addFirstWrap").hidden && $("addFirst").checked && $("addNum").value !== "";
  $("addFirstLabelWrap").hidden = !show;
}
$("addFirst").onchange = syncFirst; $("addNum").onchange = syncFirst;
function frascoHead(n, label){
  const t = (n ? n + ") " : "") + (label || "").trim();
  return t.trim() ? `<p><b>${esc(t.trim())}${/[:.]$/.test(t.trim()) ? "" : ":"}</b></p>` : "";
}
$("addOk").onclick = () => {
  const p = PROTOS.find(x => x.id === addPick); if (!p) return;
  const n = $("addNum").value, label = $("addLabel").value;
  guardaEdicao();
  const faz = html => microFolha(html).map(h => marcaBloco({ s:"micro", k:"m", html:h })).map(el => { delete el.dataset.k; return el; });
  const nodes = [...faz(frascoHead(n, label)), ...(faz(microTemplate(p) || ""))]; if (!nodes.length) return;
  let micro = blocosMicro();
  // numera o texto atual como 1) se pedido
  if (!$("addFirstWrap").hidden && $("addFirst").checked && n !== "" && microRealText().trim()){ const c = faz(frascoHead(1, $("addFirstLabel").value)); if (c.length) micro[0].before(...c); }
  const where = document.querySelector('input[name="addWhere"]:checked').value;
  while (micro.length > 1 && !micro[micro.length - 1].textContent.trim()) micro.pop().remove();   // parágrafos vazios do fim
  if (where === "cursor" && microRange && sheet.contains(microRange)) microRange.after(...nodes);
  else if (micro.length) micro[micro.length - 1].after(...nodes);
  else { const tit = filhosDaFolha().find(x => x.textContent.trim() === "MICROSCOPIA:"); tit ? tit.after(...nodes) : sheet.append(...nodes); }
  closeModal("addModal");
  lacunaMudou("Acrescentada: " + p.titulo);
  fillStatus(`Microscopia de ${p.titulo} acrescentada${n ? " como frasco " + n + ")" : ""}. O checklist segue o tumor principal.`, "ok");
  const g = nodes.map(x => x.querySelector(".gap:not([data-f])")).find(Boolean);
  if (g){ g.scrollIntoView({ block:"nearest" }); openGap(g); } else nodes[0].scrollIntoView({ block:"nearest" });
};
$("addList").addEventListener("dblclick", e => { if (e.target.closest(".pitem") && addPick) $("addOk").click(); });
/* ---------- variantes ---------- */
function renderMicroVar(){
  const s = $("microVar"), vs = cur && cur.micros && cur.micros.length > 1 ? cur.micros : null;
  s.hidden = !vs; if (!vs) return;
  /* 20/12/2026: com campo "Tipo histológico", a variante do texto é o tipo histológico */
  const lab = $("microVarL"), tipoH = campoTipoHist();
  if (lab && lab.firstChild && lab.firstChild.nodeType === 3) lab.firstChild.nodeValue = tipoH ? "Tipo histológico (texto padrão)" : "Variante do texto padrão";
  const pl = vs.map(h => h.replace(/<[^>]+>/g, " ").replace(/\{([^{}]*)\}/g, (m, g) => g.split("|")[0].replace(/^[+#]/, "")).replace(/&amp;/g, "&").replace(/\s+/g, " ").trim());
  let c = 0; while (pl[0][c] && pl.every(x => x[c] === pl[0][c])) c++;
  c = Math.max(0, pl[0].lastIndexOf(" ", c) + 1);
  s.innerHTML = pl.map((x, i) => { const nome = cur.microNomes && cur.microNomes[i]; if (nome) return `<option value="${i}">${esc(nome)}</option>`; const t = x.slice(c) ? x.slice(c) : x; return `<option value="${i}">Variante ${i + 1}: ${esc((x.slice(c) && c ? "… " : "") + t.slice(0, 50))}${t.length > 50 ? "…" : ""}</option>`; }).join("");
  s.value = String(Math.min(microVar, vs.length - 1));
}
function campoTipoHist(){ return cur ? allFields(cur).find(f => /^tipo histol/i.test(f.label) && Array.isArray(f.opts) && f.opts.length) : null; }
/* variante escolhida marca o tipo histológico correspondente no checklist, se houver opção parecida */
function marcaTipoDaVariante(){
  const f = campoTipoHist(), nome = cur && cur.microNomes && cur.microNomes[microVar];
  if (!f || !nome || f.type === "many") return;
  const partes = nome.split("/").map(x => fold(x.trim())).filter(x => x.length > 3);
  const op = f.opts.find(o => { const fo = fold(o); return partes.some(p => fo.includes(p) || p.includes(fo)); });
  if (op && vals[f.label] !== op) setVal(f, op);
}
/* ela mexeu na microscopia? (lacuna escolhida ou texto diferente do padrão) */
function microMexida(){ const t = caixaHtml(microFolha(microTemplate(cur)).join("")); const lim = h => h.replace(/\s+/g, " ").trim(); return blocosMicro().some(b => b.querySelector(".gap[data-f]")) || lim(blocosMicro().map(b => nodeText(b, () => "")).join(" ")) !== lim([...t.children].map(b => nodeText(b, () => "")).join(" ")); }
$("microVar").onchange = () => {
  if (!cur) return;
  const mexida = microMexida(), velhos = blocosMicro(); guardaEdicao();
  microVar = +$("microVar").value;
  const novos = microFolha(microTemplate(cur), allFields(cur)).map((h, i) => marcaBloco({ s:"micro", k:"micro:" + i, html:h }));
  if (velhos.length) velhos[0].before(...novos); else sheet.append(...novos);
  velhos.forEach(b => b.remove()); camposParaLacunas();
  marcaTipoDaVariante();
  lacunaMudou("Microscopia: variante " + (microVar + 1));
  setStatus(`Variante ${microVar + 1} da microscopia carregada.` + (mexida ? " O texto anterior foi trocado; Voltar (F9) recupera." : ""), "ok");
};

/* ================= Lacuna da microscopia que é o mesmo dado de um campo do checklist ================= */
/* Ligação automática só com duas provas: as opções são as mesmas e o texto logo antes da lacuna nomeia o campo.
   Opções genéricas iguais (presente / não identificada) sem o nome do campo não bastam. Lista conferível: docs/LACUNAS-LIGADAS.md. */
const semAcento = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9+]+/g, " ").trim();
/* casos em que o texto diz o campo com outras palavras: [fim do texto antes da lacuna, campo] */
const LIGA_DITO = [[/gleason$/, /^Padrão de Gleason primário$/], [/gleason lacuna \+$/, /^Padrão de Gleason secundário$/]];
/* antes = texto do parágrafo até a lacuna, com "lacuna" no lugar das anteriores; campos = [{ label, type, multi, opts }] → rótulo do campo ou "" */
function campoDaLacuna(antes, opcoes, campos){
  const iguais = campos.filter(f => f.type === "opt" && !f.multi && opcoes.length > 1 && f.opts.length === opcoes.length && f.opts.every((o, i) => semAcento(o) === semAcento(opcoes[i])));
  const fim = semAcento(antes), nu = fim.replace(/( que)? esta(o)?$/, "");
  const nomes = f => [semAcento(f.label), semAcento(f.label.replace(/\s*\([^)]*\)/g, ""))];
  const cita = iguais.filter(f => nomes(f).some(n => n && (" " + nu).endsWith(" " + n))).sort((a, b) => b.label.length - a.label.length)[0];
  if (cita) return cita.label;
  const dito = LIGA_DITO.find(([re, campo]) => re.test(fim) && iguais.some(f => campo.test(f.label)));
  return dito ? iguais.find(f => dito[1].test(f.label)).label : "";
}
/* marca as lacunas ligadas (data-c = campo) num pedaço da microscopia da máscara aberta */
function ligaLacunas(raiz, campos){
  for (const g of raiz.querySelectorAll(".gap")){
    const o = parseGap(g.dataset.g); if (o.type !== "one" || o.other) continue;
    const par = g.closest("p,div,li") || raiz, t = document.createRange(); t.setStart(par, 0); t.setEndBefore(g);
    const c = t.cloneContents(); c.querySelectorAll(".gap").forEach(x => x.replaceWith(" lacuna "));
    const label = campoDaLacuna(c.textContent, o.opts, campos); if (label) g.dataset.c = label;
  }
}
const campoLigado = g => g.dataset.c && cur ? allFields(cur).find(f => f.label === g.dataset.c) : null;
/* lacuna → campo: ela escolheu na folha */
function lacunaParaCampo(g){
  const f = campoLigado(g); if (!f) return;
  const ops = parseGap(g.dataset.g).opts, v = gapVal(g);
  if (v == null) setVal(f, ""); else { const i = ops.indexOf(v); if (i < 0) return; setVal(f, f.opts[i]); }   // texto livre na lacuna não mexe no checklist
  redesenhaLinhas([f.label, ...recalcula()]); refreshState(); camposParaLacunas(g);
}
/* campo → lacuna: ela escolheu no checklist. Lacuna com texto livre dela fica como está. */
function camposParaLacunas(menos){
  for (const g of sheet.querySelectorAll(".gap[data-c]")){
    const f = campoLigado(g); if (!f || g === menos) continue;
    const ops = parseGap(g.dataset.g).opts, v = gapVal(g); if (v != null && !ops.includes(v)) continue;
    const i = f.opts.indexOf(vals[f.label]), novo = i < 0 ? null : ops[i]; if (novo === v) continue;
    if (novo == null){ delete g.dataset.v; delete g.dataset.f; } else { g.dataset.v = novo; g.dataset.f = "1"; }
    g.className = "gap" + (novo == null ? "" : " filled"); g.textContent = gapLabel(g.dataset.g, novo || "", novo != null);
  }
}
/* ================= Conferência local, sem IA: a folha contradiz o checklist? ================= */
/* Só dados objetivos (tamanho, linfonodos, grau, lateralidade). Avisa, nunca corrige. */
const numTxt = t => parseFloat(String(t).replace(",", "."));
/* texto = o que está escrito na folha; d = { tam (mm), total, pos, macro, micro, grau, niveis, isup, lado } do checklist, null quando não preenchido */
/* campos numéricos do checklist que a conferência lê (e que "Corrigir o checklist" pode ajustar) */
const CONF_CAMPOS = { tam:/^Tamanho do maior foco invasivo|^Tamanho do tumor|^Tamanho do maior tumor|^Tamanho do pólipo|^Maior dimensão|^Maior nódulo|^Tamanho$/, total:/^Total de linfonodos|^Linfonodos (pélvicos |para-aórticos )?examinados$/, pos:/^Linfonodos (pélvicos |para-aórticos )?comprometidos$|^Linfonodos com tumor$/, macro:/^Linfonodos com macrometástase/, micro:/^Linfonodos com micrometástase/ };
/* frase de linfonodos que diz "livres", inclusive "12 examinados, todos livres" (vírgula no meio); sem "demais/restantes/comprometido": aí ela já conta os acometidos */
const confLivres = f => /livres? de (met[áa]stase|neoplasia)|sem (evid[êe]ncia de )?met[áa]stase|aus[êe]ncia de met[áa]stase|linfonodos?(?![^.;,]*margen)[^.;,]{0,40}\blivres?\b/i.test(f)
  || (/linfonod/i.test(f) && /\blivres?\b/i.test(f) && !/margen|demais|restantes|outros|exceto|comprometid|acometid|positiv|met[áa]stase em|\d+\s*\/\s*\d+/i.test(f));
function conferencia(texto, d){
  const al = [], avisa = (t, m, x) => { if (!al.some(y => y.t === t && y.m === m)) al.push({ t, m, ...(x || {}) }); };
  const frases = String(texto).replace(/\u00a0/g, " ").split(/\.(?=\s|$)|[;\n]/).map(x => x.trim()).filter(Boolean), mm = v => String(Math.round(v * 100) / 100).replace(".", ",") + " mm";
  /* tamanho: a maior medida da frase em que a lesão "mede" */
  if (d.tam != null){
    const meds = [];
    for (const f of frases) for (const m of f.matchAll(/\b(?:mede|medindo)\s+(?:cerca de |até |aproximadamente )?((?:\d+(?:[.,]\d+)?\s*(?:mm|cm)?\s*[x×]\s*)*\d+(?:[.,]\d+)?)\s*(mm|cm)\b/gi)){
      const antes = f.slice(0, m.index); if (/in situ|met[áa]st|linfonod|margem|margens|dep[óo]sito|campo/i.test(antes)) continue;
      meds.push(Math.max(...m[1].match(/\d+(?:[.,]\d+)?/g).map(numTxt)) * (m[2].toLowerCase() === "cm" ? 10 : 1));
    }
    if (meds.length && !meds.some(v => Math.abs(v - d.tam) < 0.05)) avisa("Tamanho", `a folha diz ${mm(meds[0])} e o checklist, ${mm(d.tam)}.`, { k:"tam", v:meds[0] });
  }
  /* linfonodos */
  const fLn = frases.filter(f => /linfonod/i.test(f)), ln = fLn.join("; "), pega = (re, t = ln) => [...t.matchAll(re)].map(m => +m[1]);
  const lerTot = t => [...pega(/(\d+)\s*(?:linfonodos?(?:\(s\))?\s*)?(?:examinad|dissecad|isolad|avaliad)/gi, t), ...pega(/\d+\s*(?:\/|de)\s*(\d+)\s*linfonod/gi, t)];
  const lerPos = t => [...pega(/(?:com|de) met[áa]stases? em (\d+)/gi, t), ...pega(/(\d+)\s*(?:linfonodos?(?:\(s\))?\s*)?(?:comprometid|acometid|positiv|com met[áa]stase)/gi, t), ...pega(/(\d+)\s*(?:\/|de)\s*\d+\s*linfonod/gi, t)];
  const tot = lerTot(ln), pos = lerPos(ln), fraseLivre = fLn.find(confLivres), livres = !!fraseLivre;
  if (d.total != null && tot.length && !tot.includes(d.total)) avisa("Linfonodos examinados", `a folha diz ${tot[0]} e o checklist, ${d.total}.`, { k:"total", v:tot[0], frase:fLn.find(f => lerTot(f)[0] === tot[0]) });
  if (d.pos != null){
    if (pos.length && !pos.includes(d.pos)) avisa("Linfonodos acometidos", `a folha diz ${pos[0]} e o checklist, ${d.pos}.`, { k:"pos", v:pos[0], frase:fLn.find(f => lerPos(f)[0] === pos[0]) });
    else if (!pos.length && livres && d.pos > 0) avisa("Linfonodos acometidos", `a folha diz que estão livres e o checklist, ${d.pos}.`, { k:"pos", v:0, frase:fraseLivre });
  }
  for (const [k, nome, re] of [["macro", "Macrometástases", /macromet[áa]stases? em (\d+)/gi], ["micro", "Micrometástases", /micromet[áa]stases? em (\d+)/gi]]){
    const v = pega(re); if (d[k] == null) continue;
    if (v.length && !v.includes(d[k])) avisa(nome, `a folha diz ${v[0]} e o checklist, ${d[k]}.`, { k, v:v[0], frase:fLn.find(f => pega(re, f)[0] === v[0]) }); else if (!v.length && livres && d[k] > 0) avisa(nome, `a folha diz que os linfonodos estão livres e o checklist, ${d[k]}.`, { k, v:0, frase:fraseLivre });
  }
  const som = d.pos != null ? d.pos : d.macro != null || d.micro != null ? (d.macro || 0) + (d.micro || 0) : null;
  if (som != null && d.total != null && som > d.total) avisa("Linfonodos", `o checklist tem ${som} acometido(s) para ${d.total} examinado(s).`);
  /* grau */
  const ROM = { i:1, ii:2, iii:3, iv:4 }, graus = [];
  for (const f of frases) if (!/in situ|intraductal/i.test(f)) for (const m of f.matchAll(/\bgrau (?:histol[óo]gico|figo|nucleolar(?: oms\/isup)?|oms\/isup)(?: de nottingham)?\s*:?\s*(?:grau |g)?([1-4]|iv|i{1,3})\b/gi)) graus.push(ROM[m[1].toLowerCase()] || +m[1]);
  if (d.grau != null && graus.length && !graus.includes(d.grau)) avisa("Grau", `a folha diz grau ${graus[0]} e o checklist, grau ${d.grau}.`);
  const dif = t => [...String(t).matchAll(/\b(bem|moderadamente|pouco)(?=(?: a \w+)? diferenciad)/gi)].map(m => m[1].toLowerCase());
  if (d.niveis){ const c = dif(d.niveis), n = dif(texto.replace(/grau [^.;\n]{0,40}\([^)]*\)/gi, "")); if (c.length && n.length && !n.some(x => c.includes(x))) avisa("Grau", `a folha diz ${n[0]} diferenciado e o checklist, ${c.join(" a ")} diferenciado.`); }
  const isup = [...texto.matchAll(/grupo de grau(?: \(?isup\)?)?\s*([1-5])/gi)].map(m => +m[1]);
  if (d.isup != null && isup.length && !isup.includes(d.isup)) avisa("Grupo de grau", `a folha diz ${isup[0]} e o checklist, ${d.isup}.`);
  /* lateralidade: só quando a folha cita apenas o lado oposto */
  if (d.lado){
    const dir = /\bdireit[oa]s?\b/i.test(texto), esq = /\besquerd[oa]s?\b/i.test(texto);
    if (d.lado === "D" && esq && !dir) avisa("Lateralidade", "a folha fala só em esquerda e o checklist, em direita.");
    if (d.lado === "E" && dir && !esq) avisa("Lateralidade", "a folha fala só em direita e o checklist, em esquerda.");
  }
  return al;
}
function dadosDoChecklist(){
  const soma = re => { const fs = allFields(cur).filter(f => re.test(f.label)); if (!fs.length || !fs.every(isFilled)) return null; const n = fs.map(f => parseInt(vals[f.label])); return n.some(isNaN) ? null : n.reduce((a, b) => a + b, 0); };
  const g = V(/^Grau histológico|^Grau FIGO|^Grau nucleolar/), i = V(/^Grupo de grau/), l = V(/^Lateralidade$/), d1 = g && String(g).match(/(?:grau|^G)\s*([1-4])/i), d2 = i && String(i).match(/grau\s*([1-5])/i);
  return { tam: N(CONF_CAMPOS.tam),
    total: soma(CONF_CAMPOS.total), pos: soma(CONF_CAMPOS.pos),
    macro: soma(CONF_CAMPOS.macro), micro: soma(CONF_CAMPOS.micro), grau: d1 ? +d1[1] : null, niveis: g || "", isup: d2 ? +d2[1] : null, lado: has(l, "Direit") ? "D" : has(l, "Esquerd") ? "E" : "" };
}
/* ================= Incoerências por assunto: afirmado × negado, sem IA ================= */
/* Melhor calar do que dar alarme falso: frase condicional, ambígua, de nota ou com "exceto/mas" não conta. Tudo em texto sem acento e sem maiúsculas, do mesmo tamanho do original (posições valem na folha). */
const confBase = s => String(s).replace(/ /g, " ").replace(/[À-ɏ]/g, ch => ch.normalize("NFD")[0]).toLowerCase();
const CONF_AMBIG = /\b(?:nao (?:e |pode|podem|foi possivel|se aplica|avaliad|realizad|representad)|aplicavel|avaliavel|avaliaveis|determinad|indetermin|duvidos|inconclusiv|indefinid)/;
const CONF_COND = /(?:^|\s)(?:caso|quando|se (?:houver|presente|positiv|for|necessario|ha)|na ausencia de|em caso de|recomend|sugere|sugerimos|pesquis(?:ar|e)\b|correlacion|avaliar|deve(?:m)? ser|a depender|dependendo|ver nota|vide|conforme|segundo|protocolo|referencia|diferencial|versus|\bvs\b|afasta|exclui|excluir)/;
const CONF_POS = /\b(?:present[eao]s?|presenca|identificad[oa]s?|observad[oa]s?|evidenciad[oa]s?|detectad[oa]s?|visualizad[oa]s?|demonstrad[oa]s?|comprometid[oa]s?|acometid[oa]s?|envolvid[oa]s?|positiv[oa]s?|infiltrad[oa]s?|invadid[oa]s?|ha|observa-se|identifica-se|evidencia-se|nota-se|demonstra-se|visualiza-se|detecta-se|observam-se|identificam-se)\b/;
/* polaridade de uma oração: "neg", "pos" ou null (sem pista, mista ou duvidosa) */
function confPol(c, extra){
  if (CONF_AMBIG.test(c) || CONF_COND.test(c) || /\bnao\b[^,;]{0,15}\b(?:ausen|sem|livre)/.test(c)) return null;
  let neg = 0, resto = c.replace(/\b(?:nao|sem|nenhum[a]?|ausencia de|livres? de|negativ[oa]s? para|isent[oa]s? de|indenes? de)\b(?:\s+\S+){0,4}/g, () => { neg++; return " "; });
  resto = resto.replace(/\b(?:ausen(?:te|tes)|livres?|negativ[oa]s?|isent[oa]s?)\b/g, () => { neg++; return " "; });
  const pos = CONF_POS.test(resto) || !!(extra && extra.test(resto));
  return neg && pos ? null : neg ? "neg" : pos ? "pos" : null;
}
/* orações do texto: [{ ini, fim, s, amb }] com ini/fim no texto original; amb = frase com "mas/exceto…" */
function confOracoes(f){
  const out = [], g = f.replace(/(\d)\.(\d)/g, "$1·$2").replace(/\b(h|p|ex|n|dr|dra|sr|sra|cap)\. (?=\w)/g, "$1· ");
  for (const m of g.matchAll(/[^.;\n]+/g)){
    const amb = /\b(?:exceto|salvo|mas|porem|contudo|entretanto|embora|apesar)\b/.test(m[0]); let p = 0;
    for (const c of m[0].split(",")){ out.push({ ini: m.index + p, fim: m.index + p + c.length, s: c, amb, sent: m[0], sIni: m.index }); p += c.length + 1; }
  }
  return out;
}
const CONF_NOTA = /^\s*(?:nota|obs|observacao|ref|referencia|bibliografia)s?\b|\bet al\b|\bdoi\b/;
/* assuntos com resposta "ausente × presente": campo = rótulo do checklist, texto = como a folha fala dele */
const CONF_TOP = [
  { id: "lvi", nome: "Invasão linfovascular", campo: /^invasao (?:angio|linfo|linfa|vascular|venosa|do espaco)/, texto: /(?:invasa[oe]s?|embolos?)[^,;.:]{0,45}(?:angiolinfatic|linfovascular|linfatic|vascular|venos)|(?:angiolinfatic|linfovascular)\w*/, fora: /dermic/ },
  { id: "perineural", nome: "Invasão perineural", campo: /^invasao perineural$/, texto: /perineural|neurotropismo/ },
  { id: "extranodal", nome: "Extensão extranodal", campo: /^extensao extranodal(?: \(ene\))?$/, texto: /extensao extranodal|extensao extracapsular|extravasamento capsular/ },
  { id: "necrose", nome: "Necrose", campo: /^necrose(?: tumoral)?$/, texto: /\bnecrose\b/, valPos: /^(?:focal|central|extens|confluente)/, pos: /necrose (?:focal|central|extensa|coagulativa|geografica|tumoral)|focos? de necrose|areas? de necrose/, fora: /cdis|in situ|intraductal|comedo|ductal|interface|piecemeal|tratamento/ },
  { id: "mdist", nome: "Metástase à distância", campo: /^pm$|^metastase a distancia \(pm\)$/, texto: /metastases? a distancia|doenca metastatica a distancia|metastases? sistemic/, valPos: /^pm1/ },
  { id: "mdist", nome: "Metástase à distância", campo: /^sitios? ?\(?s?\)? de metastase a distancia/, texto: /metastases? a distancia|doenca metastatica a distancia|metastases? sistemic/, valQualquer: true },
  { id: "metaplasia", nome: "Metaplasia intestinal", campo: /^metaplasia intestinal$/, texto: /metaplasia intestinal/, fora: /margem|margens/ },
  { id: "hpylori", nome: "H. pylori", campo: /helicobacter|h\.? ?pylori/, texto: /helicobacter|\bh[·.] ?pylori/ },
  { id: "microcalc", nome: "Microcalcificações", campo: /^microcalcificacoes$/, texto: /microcalcificac/, fora: /descalcific/ },
  { id: "ln", nome: "Linfonodos regionais", campo: /^(?:estado dos )?linfonodos regionais$/, texto: /linfonodos?/, pos: /metastas|neoplasia|\bcarcinoma\b/, fora: /nao regionai|a distancia|distante|extranodal|sentinela|examinad|dissecad|isolad|lateralidade|\bde \d+\b|\d/ }
];
const CONF_NOMES_MARGEM = /\b(proximal|distal|radial|profunda|profundo|mesenterica|mesenterico|circunferencial|periferica|periferico|lateral|apical|mucosa|vascular|ureteral|uretral|bronquica)\b/;
/* nível de displasia: "nenhuma", "baixo", "alto", "qualquer" ou null */
function confNivel(c){
  if (!/displasia/.test(c) || /margem|margens|intraepitelial/.test(c)) return null;
  if (/sem gradua/.test(c)) return "qualquer";
  const p = confPol(c, null); if (p === "neg") return "nenhuma";
  const a = /alto grau/.test(c), b = /baixo grau/.test(c); if (CONF_AMBIG.test(c) || CONF_COND.test(c)) return null;
  if (a && !b) return "alto"; if (b && !a) return "baixo"; if (!a && !b && p === "pos") return "qualquer"; return null;
}
const confNivelDifere = (a, b) => !!a && !!b && ((a === "nenhuma") !== (b === "nenhuma") || (/^(?:baixo|alto)$/.test(a) && /^(?:baixo|alto)$/.test(b) && a !== b));
/* polaridade do valor do campo (resposta do checklist) */
function confValPol(v, top){
  const s = confBase(v).trim(); if (!s || /^outr[oa]\b/.test(s) || CONF_AMBIG.test(s)) return null;
  if (top && top.valPos && top.valPos.test(s)) return "pos";
  if (top && top.valQualquer) return "pos";
  return confPol(s, top && top.pos);
}
const confQual = s => [/invasiv/.test(s) && "invasivo", /in situ|cdis|intraductal/.test(s) && "insitu", /displasia|intraepitelial/.test(s) && "displasia", /metaplasia/.test(s) && "metaplasia"].filter(Boolean);
const confAlvo = v => (Array.isArray(v) ? v : [v]).filter(x => x != null && String(x).trim() !== "");
/* campos = [{ label, val (texto ou lista), opts }] só os respondidos; linhas = textos da folha; ctx = { d (dadosDoChecklist), proto: { id, titulo, topo, grupo, incompativel }, coerencia } → avisos [{ tipo, assunto, m, campo, linha, ini, fim, fixa }] */
function incoerencias(linhas, campos, ctx = {}){
  const al = [], proto = ctx.proto || {}, d = ctx.d || {};
  const avisa = a => { if (!al.some(x => x.assunto === a.assunto && x.campo === a.campo && x.linha === a.linha && x.ini === a.ini)) al.push(a); };
  const bases = linhas.map(confBase), ors = bases.map(b => CONF_NOTA.test(b) ? [] : confOracoes(b));
  const dizer = (p, o) => p === "neg" ? "ausente" : p === "pos" ? "presente" : o;
  /* 1) assuntos ausente × presente */
  for (const f of campos){
    const lab = confBase(f.label).trim();
    for (const top of CONF_TOP){
      if (!top.campo.test(lab)) continue;
      const vs = confAlvo(f.val), pols = vs.map(v => confValPol(v, top)).filter(Boolean), pf = pols.length && pols.every(x => x === pols[0]) ? pols[0] : null; if (!pf) continue;
      for (let li = 0; li < ors.length; li++) for (const o of ors[li]){
        if (o.amb || !top.texto.test(o.s) || (top.fora && top.fora.test(o.s))) continue;
        let pt = confPol(o.s, top.pos); if (!pt && !CONF_AMBIG.test(o.s) && !CONF_COND.test(o.s) && new RegExp("\\bcom\\s+(?:\\w+\\s+){0,2}(?:" + top.texto.source + ")").test(o.s) && confPol(o.s.replace(/\bcom\b/, " "), null) !== "neg") pt = "pos";
        if (pt && pt !== pf) avisa({ tipo: "folha", assunto: top.nome, m: `a folha diz ${dizer(pt)} e o checklist, ${dizer(pf)}.`, campo: f.label, linha: li, ini: o.ini, fim: o.fim, pol: pt, fixa: { label: f.label, pol: pt, top: top.id } });
      }
    }
  }
  /* 2) margens: por nome (proximal, distal…) ou todas */
  for (const f of campos){
    const lab = confBase(f.label).trim(); if (!/^marge(?:m|ns)\b/.test(lab) || /mais proxima|distancia|comprometida|a menos de/.test(lab)) continue;
    const vs = confAlvo(f.val), pols = vs.map(v => confValPol(v, null)).filter(Boolean), pf = pols.length && pols.every(x => x === pols[0]) ? pols[0] : null; if (!pf) continue;
    const nomeF = (lab.match(CONF_NOMES_MARGEM) || [])[1], qualF = confQual(lab + " " + confBase(vs.join(" ")));
    for (let li = 0; li < ors.length; li++) for (const o of ors[li]){
      if (o.amb || !/\bmarge(?:m|ns)\b/.test(o.s)) continue;
      const nomeT = (o.s.match(/\bmarge(?:m|ns)\s+(?:cirurgicas?\s+)?(?:\w+\s+){0,1}?(proximal|distal|radial|profunda|profundo|mesenterica|circunferencial|periferica|lateral|apical)\b/) || [])[1], pt = confPol(o.s, /\bcom neoplasia\b|\bpor (?:neoplasia|tumor|carcinoma)\b/);
      if (!pt) continue;
      const qualT = confQual(o.s), dif = pt !== pf;
      const mesmo = nomeT && nomeF ? nomeT.slice(0, 5) === nomeF.slice(0, 5) : !nomeT && !nomeF;
      const geralNeg = !nomeT && pt === "neg" && pf === "pos", geralPos = !nomeT && !nomeF && pt === "pos" && pf === "neg" && !/\bpara\b/.test(lab);
      if (!dif || !(nomeT && nomeF ? mesmo : geralNeg || geralPos)) continue;
      if (qualT.length && qualF.length && !qualT.some(q => qualF.includes(q))) continue;
      avisa({ tipo: "folha", assunto: "Margens" + (nomeT ? " " + nomeT : ""), m: `a folha diz ${pt === "neg" ? "livre" : "comprometida"} e o checklist, ${pf === "neg" ? "livre" : "comprometida"}.`, campo: f.label, linha: li, ini: o.ini, fim: o.fim, pol: pt, fixa: { label: f.label, pol: pt, top: "margem" } });
    }
  }
  /* 3) displasia (ausente, baixo, alto grau) */
  for (const f of campos){
    if (!/^displasia$/.test(confBase(f.label).trim())) continue;
    const ns = confAlvo(f.val).map(v => confNivel(confBase(/displasia/i.test(v) ? v : "displasia " + v))).filter(Boolean), nf = ns.length && ns.every(x => x === ns[0]) ? ns[0] : null; if (!nf) continue;
    for (let li = 0; li < ors.length; li++) for (const o of ors[li]){
      if (o.amb) continue; const nt = confNivel(o.s);
      if (confNivelDifere(nt, nf)) avisa({ tipo: "folha", assunto: "Displasia", m: `a folha diz displasia ${nt === "nenhuma" ? "ausente" : nt === "qualquer" ? "presente" : nt + " grau"} e o checklist, ${nf === "nenhuma" ? "ausente" : nf === "qualquer" ? "presente" : nf + " grau"}.`, campo: f.label, linha: li, ini: o.ini, fim: o.fim, pol: nt });
    }
  }
  /* 4) tipo histológico, extensão da invasão: a folha cita outra opção da lista do mesmo campo */
  for (const f of campos){
    const lab = confBase(f.label).trim(), tipo = /^(?:tipo histologico|diagnostico)$/.test(lab), ext = /^(?:extensao tumoral|profundidade de invasao|extensao da neoplasia)$/.test(lab);
    if (!(tipo || ext) || !f.opts || f.opts.length < 2) continue;
    const vs = confAlvo(f.val); if (vs.length !== 1 || /^outr[oa]|nao pode/.test(confBase(vs[0]))) continue;
    const chave = o => confBase(o).replace(/\s*\([^)]*\)/g, "").replace(ext ? /^(?:tumor\s+)?(?:invade|infiltra|limitado a[o]?|atinge)\s+(?:atraves d[aeo]s?\s+|a\s+|o\s+|as\s+|os\s+)?/ : /^$/, "").replace(/[,;]/g, "").trim();
    const ops = f.opts.map(o => ({ o, k: chave(o) })).filter(x => x.k.length >= 8 && !/^outr[oa]|nao pode|nao se aplica|nao aplicavel/.test(x.k)), meu = ops.find(x => x.o === vs[0]); if (!meu) continue;
    for (let li = 0; li < ors.length; li++){
      const cit = new Set(), loc = {};
      for (const o of ors[li].filter((x, i, a) => !i || a[i - 1].sIni !== x.sIni).map(x => ({ s: x.sent, ini: x.sIni, fim: x.sIni + x.sent.length, amb: x.amb }))){
        if (o.amb || confPol(o.s, null) === "neg" || CONF_COND.test(o.s) || CONF_AMBIG.test(o.s) || /\b(?:diferencial|compativel com|sugere|sugestiv|semelhante|simula|lembra|ou\b|versus)\b/.test(o.s)) continue;
        const t = o.s.replace(/[,;]/g, "");
        for (const x of ops) if (t.includes(x.k) && (ext ? new RegExp("\\b(?:invad\\w*|infiltr\\w*|atinge|alcanca|limitad\\w*)\\s+(?:atraves d[aeo]s?\\s+|a\\s+|o\\s+)?(?:\\w+\\s+){0,1}" + x.k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(t) : true)){ cit.add(x.k); loc[x.k] = o; }
      }
      const maximais = [...cit].filter(k => ![...cit].some(j => j !== k && j.includes(k))), ficaMeu = cit.has(meu.k) || [...cit].some(j => j.includes(meu.k) || meu.k.includes(j));
      if (maximais.length === 1 && !ficaMeu){ const k = maximais[0], o = loc[k], x = ops.find(z => z.k === k); avisa({ tipo: "folha", assunto: tipo ? "Tipo histológico" : "Extensão da invasão", m: `a folha diz "${x.o.replace(/\s*\(especificar\)\s*/i, "")}" e o checklist, "${meu.o.replace(/\s*\(especificar\)\s*/i, "")}".`, campo: f.label, linha: li, ini: o.ini, fim: o.fim, fixa: { label: f.label, opcao: x.o } }); }
    }
  }
  /* 5) profundidade da invasão × pT (tubo digestivo: submucosa = T1, muscular própria = T2) */
  const pt = campos.find(f => /^pt$/.test(confBase(f.label).trim())), tn = pt && /^pt(\d)/i.exec(String(confAlvo(pt.val)[0] || "")), tubo = /estomago|esofago|intestino|colon|reto|duodeno|apendice|ileo|colorretal/.test(confBase((proto.topo || "") + " " + (proto.titulo || "")));
  if (tn && tubo) for (let li = 0; li < ors.length; li++){
    const camadas = new Set(); let achada = null;
    for (const o of ors[li]){
      if (o.amb || confPol(o.s, null) === "neg" || CONF_COND.test(o.s) || CONF_AMBIG.test(o.s)) continue;
      for (const [re, t] of [[/\b(?:invad\w*|infiltr\w*|atinge|alcanca)\s+(?:a |as )?submucosa\b/, "1"], [/\b(?:invad\w*|infiltr\w*|atinge|alcanca)\s+(?:a |as )?muscular propria\b/, "2"]]) if (re.test(o.s)){ camadas.add(t); achada = achada || o; }
      if (/\b(?:subserosa|serosa|adventicia|pericolic|gordura|tecido adiposo|peritonio|orgaos? adjacentes?|estruturas adjacentes?)\b/.test(o.s)) camadas.add("fundo");
    }
    if (camadas.size === 1 && !camadas.has("fundo") && achada && !camadas.has(tn[1])) avisa({ tipo: "folha", assunto: "Profundidade × pT", m: `a folha descreve invasão até ${camadas.has("1") ? "a submucosa" : "a muscular própria"} e o pT do checklist é ${confAlvo(pt.val)[0]}.`, campo: pt.label, linha: li, ini: achada.ini, fim: achada.fim });
  }
  /* 6) dentro do checklist: estado dos linfonodos × número de comprometidos */
  const ln = campos.find(f => CONF_TOP.find(t => t.id === "ln").campo.test(confBase(f.label).trim())), pl = ln && confAlvo(ln.val).map(v => confValPol(v, CONF_TOP.find(t => t.id === "ln"))).filter(Boolean)[0];
  if (ln && pl && d.pos != null){
    if (pl === "neg" && d.pos > 0) avisa({ tipo: "checklist", assunto: "Linfonodos", m: `“${ln.label}” diz livres e há ${d.pos} linfonodo(s) comprometido(s).`, campo: ln.label });
    if (pl === "pos" && d.pos === 0) avisa({ tipo: "checklist", assunto: "Linfonodos", m: `“${ln.label}” diz neoplasia presente e há 0 linfonodo(s) comprometido(s).`, campo: ln.label });
  }
  /* 7) texto × caso: @incompativel da máscara, termos de outra linhagem e de outro órgão */
  const afirmado = (o, achou) => { const S = o.sent || o.s; return !o.amb && !CONF_NOTA.test(S) && confPol(o.s, null) !== "neg" && !CONF_COND.test(S) && !CONF_AMBIG.test(o.s) && !/\b(?:diferencial|compativel com|afasta|sem evidencia|historia|previo|previa|anterior|antecedente|suspeita|biopsia previa|submetid[oa] a)\b/.test(S) && achou; };
  const tem = (s, termo) => new RegExp("(?<![a-z0-9])" + confBase(termo).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(s);
  for (const inc of proto.incompativel || []) for (let li = 0; li < ors.length; li++) for (const o of ors[li]){
    const t = inc.termos.find(x => x.trim() && tem(o.s, x)); if (t && afirmado(o, true)) avisa({ tipo: "caso", assunto: "Texto × máscara", m: `“${t.trim()}” não combina com esta máscara: ${inc.motivo}`, linha: li, ini: o.ini, fim: o.fim });
  }
  const dx = confBase([proto.titulo || "", ...campos.filter(f => /^(?:tipo histologico|diagnostico)$/.test(confBase(f.label).trim())).flatMap(f => confAlvo(f.val))].join(" | "));
  const coer = ctx.coerencia || {};
  for (const r of coer.regras || []) if ((r.contra || []).some(c => tem(dx, c))) for (let li = 0; li < ors.length; li++) for (const o of ors[li]){
    const t = (r.termos || []).find(x => tem(o.s, x)); if (t && afirmado(o, true)) avisa({ tipo: "caso", assunto: "Texto × diagnóstico", m: `“${t}”: ${r.motivo}`, linha: li, ini: o.ini, fim: o.fim });
  }
  const meuOrgao = Object.keys(coer.orgaos || {}).filter(k => k.split("|").some(a => tem(confBase((proto.topo || "") + " " + (proto.titulo || "")), a)));
  if (meuOrgao.length) for (const [org, termos] of Object.entries(coer.orgaos)) if (!meuOrgao.includes(org)) for (let li = 0; li < ors.length; li++) for (const o of ors[li]){
    const t = termos.find(x => tem(o.s, x)); if (t && afirmado(o, true)) avisa({ tipo: "caso", assunto: "Texto × órgão", m: `“${t}” é de ${org.split("|")[0]}, e esta máscara é de ${confNome(proto)}.`, linha: li, ini: o.ini, fim: o.fim });
  }
  return al;
}
const confNome = p => String(p.topo || p.titulo || "outro órgão").replace(/\s*\(.*$/, "");

/* texto da folha sem as linhas que o próprio checklist escreveu e ela não mexeu */
const textoParaConferir = () => filhosDaFolha().filter(el => !(el.dataset.a != null && ["syn", "nota", "refs", "diag"].includes(el.dataset.s) && textoDoBloco(el) === el.dataset.a)).map(el => nodeText(el, g => gapVal(g) || "") || el.textContent).join("\n");
/* pT, pN ou grau que ela escolheu à mão e que os dados contradizem (com resposta faltando, só o que nenhuma resposta daria) */
function escolhasDivergentes(){ return cur && CALC[cur.calc] ? calcList().filter(s => vals[s.label] != null && vals[s.label] !== "" && vals[s.label] !== s.value && !(s.pode && s.pode.has(vals[s.label]))) : []; }
/* ================= IA (Gemini): o que sai, o que volta e o que nunca muda. Lógica pura, testada em tests/ia.js ================= */
/* ---------- identificadores ---------- */
/* Nomes e sobrenomes comuns no Brasil, sem acento (os mesmos da ponte, ponte/ponte-ia.py), e palavras que seguem "paciente", "nome" etc. sem ser nome de ninguém. */
const NOMES_COMUNS = new Set(`abigail ademar ademir adilson adriana adriano agatha ailton alan alberto alessandra alessandro alex alexandra alexandre alexsandro alice aline alisson altair alvaro amanda amelia ana anderson andre andrea andreia andressa angela angelica angelina anna antonia antonio aparecida aparecido ariane arlete arlindo arnaldo arthur augusto aurora barbara beatriz benedita benedito benjamin bernardo bianca brenda breno bruna bruno caio camila carina carla carlos carmen carolina caroline cassia cassio catarina cecilia celia celina celso cesar christian cintia clarice claudete claudia claudio claudinei cleber cleide cleiton cleonice cleusa conceicao creusa cristiana cristiane cristiano cristina daiana daiane dalva daniel daniela daniele danilo davi debora denise diana diego dilma dirce diva diogo domingos douglas edgar edilson edite edith edmilson edna edson eduarda eduardo elaine elenice eliana eliane elias elisa elisabete elisangela elizabeth elizabete eloisa elza emanuel emanuelly emerson emilia emilly enzo erica erick erika ester eunice eva evandro evelyn everton fabiana fabiano fabio fabricio fatima felipe fernanda fernando flavia flavio francisca francisco franciele gabriel gabriela genesio genilda geovana geralda geraldo gerson gilberto gilmar gilson giovana giovanna giovanni gisele giselle glaucia gloria graziela guilherme gustavo heitor helena helio heloisa henrique hilda hugo igor inacio ines iolanda iracema irene isaac isabel isabela isabella isabelly isadora ivan ivanete ivani ivone ivonete izabel jacqueline jaime jair jairo janaina jandira jane janete jaqueline jeferson jefferson jessica joana joao joaquim joel jonas jonathan jorge jose josefa josefina josiane joyce juarez julia juliana juliano julio juraci jurema jussara karen karina karine karla katia kelly lais lara larissa laura lauro leandro leila leonardo leonice leonor leticia lidia ligia lilian liliane livia lorena lourdes lourenco lourival luan luana lucas lucia luciana luciane luciano lucilene lucimar lucimara lucinda lucineia luis luisa luiz luiza lurdes luzia magali manoel manuel manuela mara marcela marcelo marcia marcio marco marcos marcus margareth margarete margarida maria mariana marilda marilene marilia marilza marina mario marisa maristela marizete marlene marli marly marta mateus matheus matilde maura mauricio mauro maximiliano mayara melissa michele michelle miguel milena milton mirian miriam moacir moises monica murilo nadia nadir nair nathalia natalia neide nelson neusa neuza nicolas nicole nilda nilson nilton nilza noemi norma odete olga olivia orlando osmar osvaldo oswaldo otavio pablo paloma pamela patricia paula paulina paulo pedro pietro priscila rafael rafaela raimunda raimundo raissa raquel raul rebeca regiane regina reginaldo reinaldo renan renata renato ricardo rita roberta roberto robson rodrigo rogerio romeu romulo ronaldo rosa rosana rosane rosangela roseli rosemari rosemeire rosilene rosimeire rubens ruth sabrina samara samuel sandra sandro sara sarah sebastiana sebastiao selma sergio severina severino sheila sidnei silas silvana silvia silvio simone solange sonia sophia soraia stefany stella stephanie suelen sueli suely suzana tadeu tais talita tamires tania tarcisio tatiana tatiane telma teresa teresinha terezinha thais thales thiago tiago ubirajara valdeci valdemar valdir valdirene valentina valeria valmir valter vanda vander vanderlei vanessa vania vera veronica vicente victor victoria vilma vilmar vinicius virginia vitor viviane vivian wagner waldemar walter wanda wanderley washington wellington wesley wilian william willian wilma wilson yago yara yasmin yolanda yuri zelia zenaide zilda zuleica`.split(" "));
NOMES_COMUNS.add("arthur".replace("h", ""));   // a grafia sem "h" não fica escrita aqui: a varredura do que vai ao ar a barra
const SOBRENOMES_COMUNS = new Set(`abreu aguiar albuquerque almeida alves amaral amorim andrade antunes araujo arruda assis azevedo bahia barbosa barros batista bezerra bittencourt borges braga brandao brito bueno cabral caldeira camargo campos cardoso carneiro carvalho castro cavalcante cavalcanti coelho cordeiro correa correia costa coutinho couto cruz cunha dantas dias diniz duarte esteves farias fernandes ferraz ferreira figueiredo fogaca fonseca franca franco freire freitas furtado galvao garcia goes gomes goncalves guedes guerra guimaraes jesus junior lacerda leal leite leme lemos lima lins lopes macedo machado magalhaes maia marinho marques martins matos mattos medeiros meireles mello melo mendes mendonca menezes miranda monteiro moraes morais moreira mota moura muller muniz nascimento neto neves nobrega nogueira novaes nunes oliveira pacheco padilha paiva passos peixoto pereira peres pessoa pinheiro pinto pires portela porto prado queiroz ramos rangel reis rezende ribeiro rocha rodrigues sales sampaio santana santiago santos saraiva schmidt schneider schultz silva silveira simoes siqueira soares sousa souto souza tavares teixeira teles toledo torres trindade valente vargas vasconcelos vaz viana vidal vieira weber xavier`.split(" "));
const NAO_E_NOME = new Set(`com sem em para por pelo pela ao aos que e ou se no na nos nas um uma ja nao foi ainda apos antes entre desde sobre sob sexo idade feminino feminina masculino masculina jovem idoso idosa adulto adulta crianca gestante operado operada submetido submetida encaminhado encaminhada atendido atendida internado internada portador portadora refere relata nega informa apresenta apresentou realizou fez possui tem teve evolui evoluiu retorna vem previamente atualmente recentemente assintomatico assintomatica sintomatico sintomatica hipertenso hipertensa diabetico diabetica tabagista etilista obeso obesa imunossuprimido imunossuprimida transplantado transplantada tratamento acompanhamento seguimento uso historia historico antecedente suspeita diagnostico exame exames laudo peca pecas amostra amostras material produto biopsia resseccao cirurgia lesao lesoes doenca doencas sindrome tumor tumores neoplasia carcinoma adenocarcinoma linfoma sarcoma melanoma regiao parte partes corpo colo cabeca cauda dorso parede face lado direito direita esquerdo esquerda superior inferior medio media proximal distal anterior posterior lateral medial margem margens bordas completo completa abreviado abreviada social generico generica cientifico cientifica comercial comum tecnico tecnica proprio propria mesmo mesma outro outra este esta esse essa dele dela dr dra sr sra invasao padrao criterio criterios classificacao escore indice grau nivel sinal metodo reacao coloracao corpusculo nevo cisto polipo ulcera linfonodo linfonodos nodulo nodulos mama pele figado rim celula celulas tecido fibrose inflamacao metastase metastases sistema`.split(" "));
const PREP_NOME = /^(?:d[aeo]s?|e)$/i, palavrasDe = t => [...t.matchAll(/\p{L}[\p{L}'’]*/gu)].map(m => ({ s:m[0], i:m.index, f:m.index + m[0].length, n:semAcento(m[0]) }));
/* palavras das máscaras: quem está aqui é termo do laudo, não sobrenome desconhecido */
let termosDe = null, termos = null;
function termosDoLaudo(){
  if (typeof PROTOS === "undefined") return new Set();
  if (termosDe !== PROTOS){ termosDe = PROTOS; termos = new Set(semAcento(PROTOS.map(p => (p.texto || "").replace(/<[^>]+>/g, " ")).join(" ")).split(" ")); }
  return termos;
}
/* Nomes de pessoa numa linha → [[início, fim]].
   rotulado: o texto vem logo depois de "Pac.", "Paciente", "Nome", "Sra."…; só olha o começo. Fora disso, exige um prenome comum, ou uma sequência em maiúsculas com "de/da/dos" em que nada é termo de laudo. */
function achaNomes(linha, rotulado = false, forte = false){
  const W = palavrasDe(linha), out = [], T = termosDoLaudo(), prep = w => w && PREP_NOME.test(w.s), alta = w => /^\p{Lu}/u.test(w.s), caixa = w => w.s.length > 1 && w.s === w.s.toUpperCase();
  const termo = w => NAO_E_NOME.has(w.n) || T.has(w.n), pessoa = w => NOMES_COMUNS.has(w.n) || SOBRENOMES_COMUNS.has(w.n), junto = k => W[k + 1] && /^[ \t]+$/.test(linha.slice(W[k].f, W[k + 1].i));
  // a partir da palavra i, até onde vai o nome (min = partes sem contar as preposições)
  const estende = i => {
    const vizinhoPessoa = q => { if (!junto(q)) return false; const r = prep(W[q + 1]) && junto(q + 1) ? q + 2 : q + 1; return pessoa(W[r]) && alta(W[r]); };
    let fim = i, partes = 1, comPrep = false; const serve = w => W[i].s[0] === W[i].s[0].toLowerCase() ? pessoa(w) : alta(w) && (pessoa(w) || !termo(w));
    for (let k = i; junto(k);){ const q = prep(W[k + 1]) && junto(k + 1) ? k + 2 : k + 1; if (prep(W[q])) break;
      // "Fulana Teste Souza": palavra que também é termo de laudo conta como nome se estiver no meio dele, ou com inicial maiúscula logo depois de um nome com rótulo
      if (!serve(W[q]) && !(alta(W[q]) && !NAO_E_NOME.has(W[q].n) && (rotulado && !caixa(W[q]) || vizinhoPessoa(q)))) break; if (q === k + 2) comPrep = true; partes++; fim = k = q; }
    return { fim, partes, comPrep };
  };
  for (let i = 0; i < W.length; i++){
    const w = W[i]; if (prep(w) || w.s.length < 2) continue; const e = estende(i);
    if (rotulado){
      if (i || /\p{L}|\d|\[/u.test(linha.slice(0, w.i))) break;
      const prox = W[i + 1], lig = prox && junto(i) && (SOBRENOMES_COMUNS.has(prox.n) || prep(prox) && junto(i + 1) && SOBRENOMES_COMUNS.has(W[i + 2].n));
      if (NOMES_COMUNS.has(w.n) || !termo(w) && (alta(w) || forte || lig)){ let f = e.fim; if (lig && f === i) f = prep(prox) ? i + 2 : i + 1; out.push([w.i, W[f].f]); }
      break;
    }
    if (NOMES_COMUNS.has(w.n) && alta(w) && e.partes > 1){ out.push([w.i, W[e.fim].f]); i = e.fim; continue; }
    if (alta(w) && !termo(w) && e.partes > 1 && SOBRENOMES_COMUNS.has(W[e.fim].n)){ out.push([w.i, W[e.fim].f]); i = e.fim; continue; }   // "Xisleide Souza": prenome incomum, sobrenome comum
    if (caixa(w) && !termo(w) && e.comPrep && W.slice(i, e.fim + 1).every(x => prep(x) || caixa(x))){ out.push([w.i, W[e.fim].f]); i = e.fim; }
  }
  return out;
}
const MES_EXTENSO = "jan(?:eiro)?|fev(?:ereiro)?|mar(?:[çc]o)?|abr(?:il)?|mai(?:o)?|jun(?:ho)?|jul(?:ho)?|ago(?:sto)?|set(?:embro)?|out(?:ubro)?|nov(?:embro)?|dez(?:embro)?";
/* Troca nome, CPF, datas, prontuário, contato e número de exame por [dado N] antes do envio; o mapa fica só nesta página e a resposta volta com o texto original. */
function semIdentificadores(texto, mapa = []){
  let t = String(texto == null ? "" : texto);
  const poe = m => { const v = m.trim(); let i = mapa.indexOf(v); if (i < 0) i = mapa.push(v) - 1; return m.replace(v, () => `[dado ${i + 1}]`); };
  const NOME = "\\p{Lu}[\\p{L}'’]+(?:[ \\t]+(?:d[aeo]s?[ \\t]+|e[ \\t]+)?\\p{Lu}[\\p{L}'’]+)", nomes = [];
  const nome = m => { if (!/^\[dado/.test(m.trim())) nomes.push(m.trim()); return poe(m); };
  // rótulo e dois-pontos: vai até a vírgula, o número ou o fim da linha
  t = t.replace(/(?<![\p{L}])(?<!(?:fai?xa et[áa]ria|sexo|idade|g[êe]nero)[ \t]+d[oa][ \t]+)((?:nome(?: social| completo| da m[ãa]e)?|paciente|m[ãa]e|respons[áa]vel|m[ée]dic[oa](?: solicitante| assistente)?|solicitante|conv[êe]nio|endere[çc]o)[ \t]*:[ \t]*)([^\n,;|\d\[]*[^\s,;|\d\[])/giu, (m, r, v) => r + nome(v));
  t = t.replace(new RegExp(`(?<![\\p{L}])(${NOME}+)(?=[ \\t]*[,;(-]?[ \\t]*\\d{1,3}[ \\t]*(?:anos|a\\b))`, "gu"), (m, v) => nome(v));      // "Fulana de Tal, 54 anos", sem rótulo
  // rótulo sem dois-pontos ("Pac. MARIA…", "paciente joana da silva"): olha só o começo do que vem depois
  const ROTULO = /(?<!\p{L})((?:pac|pcte|pct|paciente|nome|sra?|senhora?|dona|dra?|doutora?)(?!\p{L})(?:\(a\))?\.?)([ \t]*:?[ \t]*)/giu;
  for (let m; (m = ROTULO.exec(t));){
    const i = m.index + m[0].length, [x] = m[2] || m[1].endsWith(".") ? achaNomes(t.slice(i).split("\n", 1)[0], true, /^[sd]/i.test(m[1])) : []; if (!x) continue;
    const v = nome(t.slice(i + x[0], i + x[1])); t = t.slice(0, i + x[0]) + v + t.slice(i + x[1]); ROTULO.lastIndex = i + x[0] + v.length;
  }
  // sem rótulo: prenome comum com sobrenome, ou sequência em maiúsculas com "de/da/dos"
  t = t.split("\n").map(l => { for (const [a, b] of achaNomes(l).reverse()) l = l.slice(0, a) + nome(l.slice(a, b)) + l.slice(b); return l; }).join("\n");
  // o mesmo nome repetido no meio do texto (inteiro ou só o primeiro nome)
  for (const n of nomes) for (const x of [n, ...(p => termosDoLaudo().has(semAcento(p)) ? [] : [p, p.toUpperCase(), p[0].toUpperCase() + p.slice(1).toLowerCase()])(n.split(/\s+/)[0])]) if (x.length > 3) t = t.replace(new RegExp(`(?<![\\p{L}\\[])${x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}])`, "gu"), poe);
  for (const re of [
    /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g,                                                            // e-mail
    /\b\d{3} ?\d{4} ?\d{4} ?\d{4}\b/g, /\b\d{3}[. ]?\d{3}[. ]?\d{3}[-– ]?\d{2}\b/g,             // cartão do SUS, CPF
    /\b\d{4}-\d{2}-\d{2}\b/g, /\b\d{1,2}[/.-]\d{1,2}[/.-](?:\d{4}|\d{2})\b/g,                   // datas
    new RegExp("(?<![\\p{L}\\d])\\d{1,2}[º°]?[ \\t]+de[ \\t]+(?:" + MES_EXTENSO + ")\\.?(?:(?:[ \\t]+de)?[ \\t]+(?:\\d{4}|\\d{2}))?(?![\\p{L}\\d])", "giu"),          // 12 de março de 1980
    new RegExp("(?<![\\p{L}\\d])\\d{1,2}[º°]?[ \\t./-]*(?:" + MES_EXTENSO + ")\\.?(?:[ \\t./-]*(?:de[ \\t]+)?\\d{4}|[./-]\\d{2})(?![\\p{L}\\d])", "giu"),   // 12 mar 1980, 12/mar/80
    /(?:\(\d{2}\) ?|\b\d{2} )9?\d{4}-\d{4}\b|\b9\d{4}-\d{4}\b|(?<=(?<!\p{L})(?:tel|telefone|fone|cel|celular|contato|whatsapp|zap|recado)s?(?!\p{L})[^\n]{0,12})\b\d{4}-\d{4}\b|(?<!\d\)?:)(?<!(?<!\p{L})pp?\.?[ ]?)\b\d{4}-\d{4}\b/giu, /\b\d{5}-\d{3}\b/g,   // telefone (não "38:1346-1366", página de referência), CEP
    /\b(?:AP|BX|B|H|HE|S|P|C|IHQ)[- ]?\d{2,4}[-/]\d{2,7}\b/g                                    // número do exame
  ]) t = t.replace(re, poe);
  t = t.replace(/(?<![\p{L}])((?:prontu[áa]rio|registro|atendimento|requisi[çc][ãa]o|matr[íi]cula|carteirinha|rg|cpf|cns|crm|n[ºo°.]*[ \t]*d[oe][ \t]*exame|exame[ \t]*n[ºo°.]+)(?:[ \t]*n[ºo°.]+)?[ \t]*:?[ \t]*)((?!\[dado)[A-Z]{0,3}[-.]?\d[\w./-]*)/giu, (m, r, v) => r + poe(v));
  return t.replace(/\b\d{7,}\b/g, poe);
}
const repoeDados = (texto, mapa) => String(texto).replace(/\[dado (\d+)\]/g, (m, n) => mapa[n - 1] ?? m);
/* ---------- resposta ---------- */
/* JSON da resposta, mesmo com cerca de código ou uma frase em volta; null quando não dá para ler */
function jsonDaIA(texto){
  const t = String(texto || ""), i = t.indexOf("{"), f = t.lastIndexOf("}"); if (i < 0 || f < i || /^\s*\[/.test(t)) return null;
  try{ const o = JSON.parse(t.slice(i, f + 1)); return o && typeof o === "object" && !Array.isArray(o) ? o : null; }catch(e){ return null; }
}
/* ---------- o que é calculado ---------- */
/* estadiamento, grau e escores citados no texto, em ordem: se mudam entre o antes e o depois, a proposta não pode ser aceita */
function calculadosNoTexto(t){
  const s = String(t), out = [];
  for (const m of s.matchAll(/(?<![\p{L}\p{N}])[ycrma]{0,3}p?(?:[TNM](?:is|[0-4X])[a-d0-9]{0,2}(?:mi|\(i[+-]\)|\(sn\))?\s?){1,3}(?!\p{L})/gu)) out.push(m[0]);
  for (const m of s.matchAll(/(?<!\p{L})(?:grau|grupo de grau|isup|nottingham|figo|est[áa]dio|escore(?: total| final)?|g)(?:\s+(?:histol[óo]gico|final|combinado|geral|de nottingham|isup|total|anat[ôo]mico|nuclear|de gleason))*\s*[:(=]?\s*(?:[1-5]|i{1,3}v?|iv)[abc]?\d?(?![\p{L}\p{N}])/giu)) out.push(m[0]);
  for (const m of s.matchAll(/\d\s*\+\s*\d\s*=\s*\d+/g)) out.push(m[0]);
  for (const m of s.matchAll(/(?:bem|moderadamente|pouco) diferenciad/gi)) out.push(m[0]);
  return out.map(x => x.toLowerCase().replace(/[\s:(=]+/g, "")).sort().join("|");
}
const CAMPO_CALCULADO = /^(?:p[TNM]|Grau histológico \(Nottingham\)|Grupo de grau|Escore total|Grau global|Estado dos linfonodos|Estádio|Grupo prognóstico)/i;
/* ---------- troca de sentido ---------- */
/* presente/ausente, livre/comprometida, identificada/não identificada, positivo/negativo: o que cada trecho afirma, e de quê */
const NEGA = /^(?:ausentes?|ausencia|livres?|negativ[oa]s?|negatividade|sem|nega|indetectave(?:l|is))$/, AFIRMA = /^(?:presentes?|presenca|comprometid[oa]s?|comprometimento|acometid[oa]s?|acometimento|positiv[oa]s?|positividade|(?:identificad|detectad|evidenciad|observad|encontrad|visualizad)[oa]s?|(?:identifica|observa|detecta|evidencia|invade|acomete|compromete|infiltra)m?|ha|sim)$/;
const NAO_NEGA = /^(?:pode|podem|foi|foram|realizad[oa]s?|aplicave(?:l|is)|aplica|especial|especifico|queratinizante|informad[oa]s?|incluid[oa]s?|hodgkin|pequenas|disponive(?:l|is)|avaliad[oa]s?|determinad[oa]s?|testad[oa]s?|enviad[oa]s?)$/, SEM_PESO = /^(?:com|para|por|pel[oa]s?|n?[oa]s?|em|n[oa]s|d[aeo]s?|ao?s?|e|ou|que|foi|foram|esta|estao|mostra|mostram|se|uma?|caracteres)$/;
function afirmacoes(texto){
  const out = [];
  for (const oracao of String(texto).split(/[.;\n]+(?=\s|$)/)){
    const W = semAcento(oracao).split(" ").filter(Boolean), marcas = [];
    for (let i = 0; i < W.length; i++){
      if (W[i] === "nao"){ let k = i + 1; while (/^(?:se|foi|foram|ha)$/.test(W[k] || "") && AFIRMA.test(W[k + 1] || "")) k++; if (W.length === 1 || !W[k] || AFIRMA.test(W[k] || "") || W[k] && !NAO_NEGA.test(W[k])) marcas.push({ p:"N", a:i, b:AFIRMA.test(W[k] || "") ? k : i }); i = AFIRMA.test(W[k] || "") ? k : i; }
      else if (NEGA.test(W[i])) marcas.push({ p:"N", a:i, b:i }); else if (AFIRMA.test(W[i])) marcas.push({ p:"P", a:i, b:i });
    }
    const chave = l => l.filter(w => w.length > 1 && !SEM_PESO.test(w)).map(w => w.replace(/s$/, ""));
    // "positivo para CK7", "sem necrose": fala do que vem depois; "CK7 positivo": do que vem antes
    const frente = m => /^(?:para|d[aeo]s?|em|n[ao]s?|por|pel[ao]s?)$/.test(W[m.b + 1] || "") || /^(?:sem|ausencia|presenca|nega|ha|nao|observa|identifica|invade)/.test(W[m.a]);
    marcas.forEach((m, k) => { const ant = marcas[k - 1], prox = marcas[k + 1]; out.push({ p:m.p, de:new Set([...(ant && frente(ant) ? [] : chave(W.slice(ant ? ant.b + 1 : 0, m.a))), ...(frente(m) || !prox ? chave(W.slice(m.b + 1, prox ? prox.a : W.length)) : [])]) }); });
  }
  return out;
}
/* verdadeiro quando o mesmo achado passa de afirmado a negado (ou o contrário) entre os dois textos */
/* a palavra que vem depois de "sem" e a que vem depois de "com": "sem metástase" -> "com metástase" é troca de sentido */
function comSem(texto){
  const W = semAcento(texto).split(" "), sem = new Set(), com = new Set();
  W.forEach((w, i) => { const p = W[i + 1]; if (p && p.length > 2) (w === "sem" ? sem : w === "com" ? com : new Set()).add(p); });
  return { sem, com };
}
function inverteSentido(de, para){
  const [a0, b0] = [comSem(de), comSem(para)]; if ([...a0.sem].some(w => b0.com.has(w)) || [...a0.com].some(w => b0.sem.has(w))) return true;
  const A = afirmacoes(de), B = afirmacoes(para), lados = (l, k) => new Set(l.filter(m => m.de.has(k)).map(m => m.p)); if (!A.length || !B.length) return false;
  const n = (l, p) => l.filter(m => m.p === p).length, dP = n(B, "P") - n(A, "P"), dN = n(B, "N") - n(A, "N"); if (dP * dN < 0) return true;
  for (const k of new Set(A.flatMap(m => [...m.de]))){ const a = lados(A, k), b = lados(B, k); if (a.size === 1 && b.size === 1 && [...a][0] !== [...b][0]) return true; }
  return false;
}
/* ---------- diferença entre duas linhas ---------- */
const pedacos = t => String(t).match(/\s+|[\p{L}\p{N}]+|[^\s\p{L}\p{N}]/gu) || [];
/* [{ t:"eq"|"del"|"ins", s }]: juntando tudo menos "ins" volta o texto de antes, e menos "del", o de depois */
function diffLinha(de, para){
  const c = corretorCortar(pedacos(de), pedacos(para)), crus = [...c.pre.map(s => ({ t:"eq", s })), ...(c.A.length * c.B.length <= COR_TETO ? corretorLcs(c.A, c.B) : [{ t:"del", s:c.A.join("") }, { t:"ins", s:c.B.join("") }]), ...c.suf.map(s => ({ t:"eq", s }))];
  const out = []; let del = "", ins = "";
  const fecha = () => { if (del) out.push({ t:"del", s:del }); if (ins) out.push({ t:"ins", s:ins }); del = ins = ""; };
  crus.forEach((k, i) => {
    if (k.t === "del") del += k.s; else if (k.t === "ins") ins += k.s;
    else if ((del || ins) && /^\s+$/.test(k.s) && crus[i + 1] && crus[i + 1].t !== "eq"){ del += k.s; ins += k.s; }   // espaço entre duas trocas: lê-se como uma só
    else { fecha(); const u = out[out.length - 1]; if (u && u.t === "eq") u.s += k.s; else out.push({ t:"eq", s:k.s }); }
  });
  fecha(); return out;
}
/* [{ ini, fim, novo }] em posições do texto de antes */
function trocasDaLinha(de, para){
  const out = []; let p = 0;
  for (const k of diffLinha(de, para)){
    if (k.t === "eq"){ p += k.s.length; continue; }
    let u = out[out.length - 1]; if (!u || u.fim !== p) out.push(u = { ini:p, fim:p, novo:"" });
    if (k.t === "del"){ p += k.s.length; u.fim = p; } else u.novo += k.s;
  }
  return out;
}
/* ---------- proposta ---------- */
/* Lacuna dentro da linha: um caractere reservado por lacuna (U+E000 + posição). No pedido ela vai como ⟦1:valor⟧. */
const LAC0 = 0xE000, ehLac = ch => ch >= "\uE000" && ch <= "\uE0FF";
const linhaParaIA = (texto, valores) => [...texto].map(ch => ehLac(ch) ? `⟦${ch.charCodeAt(0) - LAC0 + 1}:${valores[ch.charCodeAt(0) - LAC0] || "____"}⟧` : ch).join("");
const linhaDaIA = texto => String(texto).replace(/[\uE000-\uE0FF]/g, "").replace(/⟦\s*(\d+)\s*(?::[^⟧]*)?⟧/g, (m, n) => +n > 0 && +n < 256 ? String.fromCharCode(LAC0 + +n - 1) : "").replace(/<\/?[a-z][^>]*>|\*\*/gi, "").replace(/\s*\n\s*/g, " ").trim();
const lacunasDoTexto = t => [...t].filter(ehLac).sort().join("");
const opcaoDoCampo = (f, v) => {
  const t = semAcento(v); if (!t) return null; const limpa = o => semAcento(o.replace(/\s*\(especificar.*$/i, ""));
  const perto = t.length > 3 ? f.opts.filter(o => semAcento(o).startsWith(t) || limpa(o) && t.startsWith(limpa(o))) : [];
  return f.opts.find(o => semAcento(o) === t) || f.opts.find(o => limpa(o) === t) || (perto.length === 1 ? perto[0] : null);
};
/* valor que cabe na lacuna, escrito como a própria tela escreve: número com a unidade; opção com "__" só entra já completa ("com metástase em 1") */
function valorDaLacuna(g, t){
  if (g.tipo === "num"){ const m = t.match(/^(\d+(?:[.,]\d+)?)\s*(\S*)$/), u = g.unidade || ""; return m && (!m[2] || m[2] === u) ? m[1].replace(".", ",") + (u ? (u[0] === "%" ? "" : " ") + u : "") : ""; }
  if (t.includes("__")) return "";
  const ops = g.opts || [], i = ops.findIndex(o => !o.includes("__") && semAcento(o) === semAcento(t)); if (i >= 0) return ops[i];
  for (const o of ops) if (o.includes("__")){ const [a, b] = o.split("__"), x = t.slice(a.length, b ? -b.length : undefined).trim(); if (x && x.length <= 60 && semAcento(t).startsWith(semAcento(a)) && semAcento(t).endsWith(semAcento(b))) return a + x + b; }
  return g.livre ? t : "";
}
/* Lê a resposta e devolve só o que pode ser oferecido. linhas = [{ n, texto, s, presas }] (presas = lacunas ligadas a campo); campos = allFields;
   lacunas = [{ id, opts, tipo, livre, valor, trava }]; so = seções permitidas. null = resposta que não dá para ler. */
function lerProposta(j, { linhas = [], campos = [], lacunas = [], vals = {}, calc = new Set(), so = null } = {}){
  if (!j || !["linhas", "inserir", "apagar", "campos", "lacunas", "mensagem"].some(k => k in j)) return null;
  const itens = [], fora = [], lista = x => Array.isArray(x) ? x : [], por = new Map(linhas.map(l => [l.n, l])), vistas = new Set();
  const obj = x => x && typeof x === "object" && !Array.isArray(x) ? Object.entries(x) : [];
  const RESUMO = "Linha do resumo: mude pelo checklist.", PRESA = "Tira uma lacuna ligada ao checklist.";
  const trava = (l, de, para) => l.s === "syn" ? RESUMO : calculadosNoTexto(de) !== calculadosNoTexto(para) ? "Muda estadiamento ou grau: isso só pelo checklist." : "";
  for (const x of lista(j.linhas)){
    const l = por.get(+(x && x.n)), para = x && typeof x.texto === "string" ? linhaDaIA(x.texto) : null;
    if (!l || para == null || vistas.has(l.n) || so && !so.includes(l.s)){ fora.push("linha"); continue; }
    vistas.add(l.n); if (para === l.texto) continue;
    const tinha = lacunasDoTexto(l.texto), tem = lacunasDoTexto(para), sumiu = [...tinha].filter(c => !tem.includes(c));
    if (new Set(tem).size !== tem.length || [...tem].some(c => !tinha.includes(c))){ fora.push("lacuna"); continue; }
    itens.push({ tipo:"linha", n:l.n, de:l.texto, para, trava: trava(l, l.texto, para) || (sumiu.some(c => (l.presas || []).includes(c.charCodeAt(0) - LAC0)) ? PRESA : "") });
  }
  for (const x of lista(j.inserir)){
    const l = por.get(+(x && x.depois)), para = x && typeof x.texto === "string" ? linhaDaIA(x.texto).replace(/[\uE000-\uE0FF]/g, "____") : "";
    if (!l || !para || so && !so.includes(l.s)){ fora.push("inserir"); continue; }
    itens.push({ tipo:"insere", n:l.n, de:l.texto, para, trava: trava(l, "", para) });
  }
  for (const x of lista(j.apagar)){
    const l = por.get(+x); if (!l || vistas.has(l.n) || so && !so.includes(l.s) || !l.texto){ fora.push("apagar"); continue; }
    vistas.add(l.n); itens.push({ tipo:"apaga", n:l.n, de:l.texto, para:"", trava: trava(l, l.texto, "") || ((l.presas || []).length ? PRESA : "") });
  }
  for (const [id, v] of obj(j.lacunas)){
    const g = lacunas.find(x => x.id === id), t = v == null ? "" : String(v).trim(); if (!g || !t || g.trava || so){ fora.push("lacuna"); continue; }
    const val = valorDaLacuna(g, t);
    if (!val || calculadosNoTexto(val)){ fora.push("lacuna"); continue; }
    if (val !== g.valor) itens.push({ tipo:"lacuna", id, de:g.valor || "", para:val, antes:g.antes || "", trava:"" });
  }
  const espec = new Map(obj(j.especificar).map(([k, v]) => [String(k), String(v)]));
  for (const [id, v] of obj(j.campos)){
    const m = /^F(\d+)$/.exec(id), f = m && campos[+m[1]]; if (!f || v == null || v === "" || so){ fora.push("campo"); continue; }
    if (CAMPO_CALCULADO.test(f.label) || calc.has(f.label)){ fora.push("calculado"); continue; }
    let novo = null;
    if (f.type === "num"){ const t = String(v).trim(); if (/^\d+(?:[.,]\d+)?$/.test(t)) novo = t.replace(",", "."); }
    else if (f.type === "text") novo = String(v).trim();
    else if (f.multi){ const a = (Array.isArray(v) ? v : [v]).map(x => opcaoDoCampo(f, x)); if (a.length && a.every(Boolean)) novo = [...new Set(a)]; }
    else novo = opcaoDoCampo(f, Array.isArray(v) ? v[0] : v);
    if (!novo || f.type === "text" && calculadosNoTexto(novo)){ fora.push("campo"); continue; }
    const de = vals[f.label]; if (JSON.stringify(de) === JSON.stringify(novo)) continue;
    const aberta = [].concat(novo).find(o => /\(especificar/i.test(o));
    itens.push({ tipo:"campo", rotulo:f.label, de:de == null ? "" : [].concat(de).join("; "), para:[].concat(novo).join("; "), valor:novo, espec: aberta && espec.get(id) ? { opcao:aberta, texto:espec.get(id) } : null, obrig:!!f.req, trava:"" });
  }
  for (const x of itens) if (/^(?:linha|lacuna|campo)$/.test(x.tipo) && x.de && inverteSentido(x.de, x.para)) x.inverte = true;
  // "Aceitar as N" só leva o que não mexe no que já está escrito ou marcado: campo ou lacuna vazios, linha nova, ou linha que difere só em acento, maiúscula e espaço
  const liso = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  for (const x of itens) x.muda = !!x.inverte || (x.tipo === "apaga" || (x.tipo === "linha" ? liso(x.de) !== liso(x.para) : (x.tipo === "lacuna" || x.tipo === "campo") && !!x.de));
  return { itens, fora, mensagem: typeof j.mensagem === "string" ? j.mensagem.trim() : "" };
}
/* itens da conferência: { categoria, trecho, correcao, motivo } → troca numa linha da folha, ou só aviso */
function lerConferencia(j, linhas){
  if (!j || !Array.isArray(j.itens)) return null;
  return j.itens.filter(x => x && (x.motivo || x.correcao)).slice(0, 30).map(x => {
    const base = { categoria:String(x.categoria || "Atenção"), motivo:String(x.motivo || "") }, tr = String(x.trecho || "").trim(), co = linhaDaIA(x.correcao || "");
    const aviso = { tipo:"aviso", ...base, de:tr, para:co, trava:"" }, l = tr && co && tr !== co ? linhas.find(l => l.texto.includes(tr)) : null; if (!l) return aviso;
    const novo = l.texto.replace(tr, () => co).replace(/[\uE000-\uE0FF]/g, c => `⟦${c.charCodeAt(0) - LAC0 + 1}⟧`), r = lerProposta({ linhas:[{ n:l.n, texto:novo }] }, { linhas });
    return r.itens[0] ? { ...r.itens[0], ...base } : aviso;
  });
}
/* ---------- texto do pedido ---------- */
const IA_PAPEL = "Você ajuda uma médica patologista brasileira. Português do Brasil, terminologia da OMS e do CAP. Trechos [dado N] são dados retirados por sigilo: copie-os como estão.";
function pedidoDeAjuste({ mascara, linhas, campos, lacunas, regras, pedido, modo }){
  const diag = modo === "diagnostico", monta = modo === "montar";
  const tarefa = diag ? "TAREFA: escreva o DIAGNÓSTICO deste caso a partir da microscopia e do checklist, mudando só as linhas da seção DIAGNÓSTICO."
    : monta ? `ACHADOS QUE ELA INFORMOU:\n"""\n${pedido}\n"""\nTAREFA: distribua esses achados nas lacunas, nos campos e, se não couberem, no texto da microscopia ou da macroscopia.` : `PEDIDO:\n"""\n${pedido}\n"""`;
  return `${IA_PAPEL}
MÁSCARA: ${mascara}
${regras ? regras + "\n" : ""}LAUDO (linhas numeradas; ⟦n:valor⟧ é uma lacuna, ____ quer dizer não escolhida):
${linhas}
${campos ? `\nCAMPOS DO CHECKLIST (id | rótulo | tipo ou opções | atual):\n${campos}\n` : ""}${lacunas ? `\nLACUNAS AINDA NÃO ESCOLHIDAS (id | texto antes | opções):\n${lacunas}\n` : ""}
${tarefa}
REGRAS
- Não invente achado, medida, marcador nem lateralidade: use só o que está no laudo${diag ? "" : " e no pedido"}.
- Nunca mude pT, pN, pM, estádio, grau nem escore: a página calcula.${diag ? "\n- Formato: ÓRGÃO (PROCEDIMENTO) – DIAGNÓSTICO. Sem grau, tamanho, margens nem estadiamento." : ""}
- Mude só o necessário. Copie as lacunas ⟦n:valor⟧ que continuam na linha, sem trocar o número nem o valor.
- Não mexa nas linhas do RESUMO: elas seguem o checklist.${lacunas ? "\n- Lacuna cuja opção tem __: troque o __ pelo dado informado (ex.: \"presente em 2\"); sem o dado, deixe a lacuna de fora." : ""}
- Nada de HTML ou markdown no texto.
Responda só com JSON, deixando de fora o que não usar:
{"mensagem":"uma frase sobre o que propôs ou por que não deu","linhas":[{"n":3,"texto":"linha inteira já corrigida"}]${diag ? "" : `,"inserir":[{"depois":3,"texto":"linha nova"}],"apagar":[4]`}${campos ? `,"campos":{"F0":"opção exata"},"especificar":{"F0":"detalhe"}` : ""}${lacunas ? `,"lacunas":{"G1":"opção exata"}` : ""}}`;
}
function pedidoDeConferencia({ mascara, linhas, faltam, regras }){
  return `${IA_PAPEL}
Confira este laudo de anatomia patológica. MÁSCARA: ${mascara}
${regras ? regras + "\n" : ""}LAUDO:
${linhas}
Obrigatórios do CAP ainda vazios: ${faltam || "nenhum"}.
Procure: inconsistência (tamanho × pT, linfonodos × pN, escores × grau, diagnóstico × resumo, lateralidade), dado faltante que muda conduta, ortografia, concordância e terminologia da OMS. O diagnóstico em caixa alta e o formato pT2N1a são intencionais. Não invente achados.
Para corrigir texto, "trecho" é cópia exata de um pedaço curto de uma linha e "correcao" o que entra no lugar. Para inconsistência de estadiamento ou grau, e para dado faltante, deixe os dois vazios.
Responda só com JSON: {"itens":[{"categoria":"Inconsistência|Dado faltante|Ortografia|Concordância|Terminologia|Sugestão","trecho":"","correcao":"","motivo":""}]}`;
}
function pedidoDeConversa({ mascara, linhas, historico, pedido }){
  return `${IA_PAPEL}
Responda direto e técnico, citando OMS, CAP ou AJCC quando couber; se não souber, diga. Não reescreva o laudo aqui.
CASO NA TELA
Máscara: ${mascara || "nenhuma"}
${linhas || "(folha vazia)"}
${historico.length ? "\nCONVERSA ATÉ AQUI\n" + historico.map(h => (h.role === "user" ? "Pergunta: " : "Você respondeu: ") + h.text).join("\n") + "\n" : ""}
PERGUNTA: ${pedido}`;
}
/* markdown simples da conversa; tudo é escapado antes */
function markdownDaConversa(md){
  const x = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/`([^`\n]+)`/g, "<code>$1</code>").replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
  const out = []; let tag = ""; const lista = n => { if (tag !== n){ if (tag) out.push(`</${tag}>`); if (n) out.push(`<${n}>`); tag = n; } };
  for (const l of String(md || "").replace(/\r/g, "").split("\n").map(s => s.trim()).filter(Boolean)){
    let m; if ((m = l.match(/^#{1,4}\s+(.+)$/))){ lista(""); out.push(`<h4>${x(m[1])}</h4>`); }
    else if ((m = l.match(/^[-•*]\s+(.+)$/))){ lista("ul"); out.push(`<li>${x(m[1])}</li>`); }
    else if ((m = l.match(/^\d+[.)]\s+(.+)$/))){ lista("ol"); out.push(`<li>${x(m[1])}</li>`); }
    else { lista(""); out.push(`<p>${x(l)}</p>`); }
  }
  lista(""); return out.join("");
}

/* ================= Frases das máscaras dela: busca do "@", palavras parecidas e dicionário. Lógica pura, testada em tests/ia.js ================= */
const FRASE_VAZIA = new Set("de do da dos das com sem em no na nos nas e ou o a os as um uma por para ao que se como nao".split(" "));
const tokensDaFrase = t => semAcento(t).split(" ").filter(w => w.length > 1 && !FRASE_VAZIA.has(w));
/* quebra a microscopia de cada máscara em frases, guardando as lacunas {a|b}; a mesma frase em várias máscaras vira uma só, com a contagem */
function frasesDasMascaras(protos){
  const por = new Map();
  for (const p of protos) for (const mi of (p.micros && p.micros.length ? p.micros : [p.micro || ""])){
    const guard = [], txt = String(mi).replace(/<(?![a-z\/!])/gi, "&lt;").replace(/\{[^{}<>]*\}/g, g => `\uE000${guard.push(g.replace(/&lt;/g, "<")) - 1}\uE001`).replace(/<\/(?:p|div|li)>|<br\s*\/?>|\\n/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    for (const bruta of txt.split(/\n+|(?<=[.!?])\s+(?=[\p{Lu}\uE000])/u)){
      const tpl = bruta.replace(/\uE000(\d+)\uE001/g, (m, i) => guard[i]).trim(); if (semAcento(tpl.replace(/\{[^{}]*\}/g, "")).length < 12) continue;
      const k = semAcento(tpl); let f = por.get(k);
      if (!f) por.set(k, f = { tpl, ids:[], grupos:[], toks:new Set(tokensDaFrase(tpl.replace(/[{}|+#]/g, " "))) });
      if (!f.ids.includes(p.id)){ f.ids.push(p.id); if (!f.grupos.includes(p.grupo)) f.grupos.push(p.grupo); }
    }
  }
  return [...por.values()];
}
/* todas as palavras têm de aparecer (a última pode estar pela metade); desempate: máscara aberta, mesmo grupo, mais usada, mais curta */
function buscaFrases(frases, consulta, { id = "", grupo = "", max = 3 } = {}){
  const q = tokensDaFrase(consulta); if (!q.length) return [];
  const bate = (f, w) => { if (f.toks.has(w)) return 1; if (w.length > 2) for (const t of f.toks) if (t.startsWith(w) || w.length > 5 && t.startsWith(w.slice(0, -2))) return .7; return 0; };
  return frases.map(f => {
    const notas = q.map(w => bate(f, w)); if (notas.some(n => !n)) return null;
    return { ...f, pontos: notas.reduce((a, b) => a + b, 0) / q.length * 10 + (f.ids.includes(id) ? 4 : f.grupos.includes(grupo) ? 2 : 0) + Math.min(2, Math.log2(f.ids.length || 1) / 2) - Math.min(2, f.tpl.length / 200) };
  }).filter(Boolean).sort((a, b) => b.pontos - a.pontos || a.tpl.localeCompare(b.tpl)).slice(0, max);
}
/* texto da linha até o cursor → consulta depois do "@", ou null. Precisa de espaço ou começo de linha antes (e-mail não abre). */
function consultaDaFrase(antes){ const m = /(?:^|[\s(\[])@([^@\n]{0,80})$/.exec(String(antes).replace(/\u00A0/g, " ")); return m ? { q:m[1], ini:antes.length - m[1].length - 1 } : null; }
/* ---------- dicionário ---------- */
/* distância de edição até o teto, contando troca de letras vizinhas como uma */
function distancia(a, b, teto = 2){
  if (Math.abs(a.length - b.length) > teto) return teto + 1;
  let p2 = [], p1 = Array.from({ length:b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++){
    const l = [i]; let menor = i;
    for (let j = 1; j <= b.length; j++){
      let v = Math.min(p1[j] + 1, l[j - 1] + 1, p1[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
      l.push(v); if (v < menor) menor = v;
    }
    if (menor > teto) return teto + 1; p2 = p1; p1 = l;
  }
  return p1[b.length];
}
/* vocabulário das máscaras: Map forma sem acento → { palavra, n } */
function vocabulario(textos){
  const v = new Map();
  for (const t of textos) for (const w of String(t).match(/\p{L}{4,}/gu) || []){ if (/^\p{Lu}{2,}$/u.test(w)) continue; const k = semAcento(w), x = v.get(k); if (x) x.n++; else v.set(k, { palavra:w.toLowerCase(), n:1 }); }
  return v;
}
function palavrasParecidas(voc, palavra, max = 5, teto = 2){
  const k = semAcento(palavra); if (k.length < 4 || / /.test(k)) return [];
  const out = []; for (const [w, x] of voc) if (Math.abs(w.length - k.length) <= teto){ const d = distancia(k, w, teto); if (d <= teto && x.palavra !== String(palavra).toLowerCase()) out.push({ ...x, d }); }
  const maiusc = /^\p{Lu}/u.test(palavra), tudo = /^\p{Lu}+$/u.test(palavra);
  return out.sort((a, b) => a.d - b.d || b.n - a.n).slice(0, max).map(x => tudo ? x.palavra.toUpperCase() : maiusc ? x.palavra[0].toUpperCase() + x.palavra.slice(1) : x.palavra);
}
/* Só marca o que tem cara de erro de digitação: palavra fora do vocabulário, com 6 letras ou mais, a uma letra de uma conhecida.
   Troca da última letra (gênero, plural, flexão) não conta: o vocabulário das máscaras não tem todas as formas. */
function provavelErro(voc, palavra){
  const k = semAcento(palavra); if (k.length < 6 || /^\p{Lu}+$/u.test(palavra) || voc.has(k)) return [];
  const flexao = w => { const x = k.replace(/(?:s|es)$/, ""), y = w.replace(/(?:s|es)$/, ""); return x === y || x.slice(0, -1) === y.slice(0, -1) && x.length === y.length || x === y.slice(0, -1) && /[aeo]$/.test(y) || y === x.slice(0, -1) && /[aeo]$/.test(x); };
  return palavrasParecidas(voc, palavra, 6, 1).filter(w => !flexao(semAcento(w))).slice(0, 3);
}

/* ================= Cópia de segurança: ler, conferir e decidir o que entra (puro, testado em tests/copia.js) ================= */
/* Nada do que existe é trocado nem apagado: o que falta entra, o igual é ignorado e o laudo ou par diferente entra como cópia ao lado. */
const COPIA_COLS = ["protocolos", "exemplos", "regras", "casos", "config", "corretor"];
const objSimples = v => !!v && typeof v === "object" && !Array.isArray(v);
const textoEstavel = v => Array.isArray(v) ? "[" + v.map(textoEstavel).join(",") + "]" : objSimples(v) ? "{" + Object.keys(v).sort().map(k => JSON.stringify(k) + ":" + textoEstavel(v[k])).join(",") + "}" : JSON.stringify(v) ?? "null";
const hashTexto = s => { let a = 5381, b = 52711; for (let i = 0; i < s.length; i++){ const c = s.charCodeAt(i); a = (a * 33 ^ c) | 0; b = (b * 31 + c) | 0; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
const CONFERE_DOC = {
  protocolos: v => typeof v.texto === "string" && (!!v.excluido || /^@id\s+\S/m.test(v.texto)),
  exemplos: v => Array.isArray(v.laudos) && v.laudos.every(x => typeof x === "string"),
  regras: v => typeof v.texto === "string" && !!v.texto.trim(),
  corretor: v => typeof v.antes === "string" && typeof v.depois === "string",
  config: (v, id) => id === "dicionario" ? Array.isArray(v.palavras) : id === "modelo",
  casos: v => ["laudoHtml", "laudo", "micro", "nota"].every(k => v[k] == null || typeof v[k] === "string") && (v.vals == null || objSimples(v.vals)) &&
    (v.v2 == null ? typeof v.laudoHtml === "string" || typeof v.micro === "string" : objSimples(v.v2) && typeof v.v2.html === "string" && typeof v.v2.id === "string" && typeof v.v2.examId === "string" && (v.v2.versions == null || Array.isArray(v.v2.versions) && v.v2.versions.every(x => objSimples(x) && typeof x.html === "string")))
};
/* texto do arquivo → { erro } ou { quando, docs:[{ col, id, valor }], abas, fora } (fora = quantos itens não são válidos) */
function lerCopia(texto){
  const ERRO = "Este arquivo não é uma cópia de segurança do Laudos.";
  let d; try{ d = JSON.parse(String(texto).replace(/^﻿/, "")); }catch(e){ return { erro:ERRO }; }
  if (!objSimples(d)) return { erro:ERRO };
  let docs = {}, quando = d.exportadoEm || d.data || "";
  if (d.app === "laudos-juju" && objSimples(d.docs)) docs = d.docs;
  else if (d.app === "Sinóptico"){                                          // cópia baixada pelos Ajustes da versão anterior: só máscaras, regras e modelo
    for (const [id, v] of Object.entries(objSimples(d.mascaras) ? d.mascaras : {})) docs["protocolos/" + id] = v;
    for (const r of Array.isArray(d.regras) ? d.regras : []) if (objSimples(r)) docs["regras/copia-" + hashTexto(String(r.texto || ""))] = { texto:r.texto, criadoEm:quando };
    if (objSimples(d.config)) docs["config/modelo"] = d.config;
  } else return { erro:ERRO };
  const out = { quando:String(quando), docs:[], abas:null, fora:0 };
  for (const [chave, valor] of Object.entries(docs)){
    const i = chave.indexOf("/"), col = chave.slice(0, i), id = chave.slice(i + 1);
    if (col === "abas"){ if (id === "estado" && objSimples(valor) && typeof valor.estado === "string") out.abas = valor.estado; continue; }   // abas abertas não voltam; as da versão anterior viram laudos no Histórico
    if (!COPIA_COLS.includes(col) || !id || /[\/\u0000-\u001f]/.test(id) || id.length > 200 || !objSimples(valor) || !CONFERE_DOC[col](valor, id)){ out.fora++; continue; }
    out.docs.push({ col, id, valor });
  }
  if (!out.docs.length && !out.abas) return { erro:"A cópia de segurança está vazia ou danificada. Nada foi mudado." };
  return out;
}
/* o que conta para dizer que dois documentos são o mesmo (reabrir um laudo só muda horários) */
const miolo = (col, v) => textoEstavel(col === "casos" ? [v.laudoHtml || "", v.exameId || v.protocolo || "", (v.v2 && v.v2.motor && v.v2.motor.vals) || v.vals || {}, v.micro || "", v.nota || ""] : col === "corretor" ? [v.antes, v.depois] : col === "regras" ? v.texto : col === "protocolos" ? [v.texto, !!v.excluido] : v);
/* docs da cópia × o que existe ({ "col/id": valor }) → { novos, copias, iguais, ficam } */
function planoDaCopia(docs, existem){
  const p = { novos:[], copias:[], iguais:0, ficam:[] }, regras = new Set(Object.entries(existem).filter(([k]) => k.startsWith("regras/")).map(([, v]) => String(v.texto).trim()));
  for (const d of docs){
    const aqui = existem[d.col + "/" + d.id];
    if (d.col === "regras" && regras.has(d.valor.texto.trim())){ p.iguais++; continue; }
    if (aqui === undefined){ p.novos.push(d); if (d.col === "regras") regras.add(d.valor.texto.trim()); continue; }
    if (miolo(d.col, aqui) === miolo(d.col, d.valor)){ p.iguais++; continue; }
    if (d.col !== "casos" && d.col !== "corretor"){ p.ficam.push(d); continue; }
    const id = d.id + "-copia-" + hashTexto(miolo(d.col, d.valor)); if (existem[d.col + "/" + id] !== undefined){ p.iguais++; continue; }
    p.copias.push({ col:d.col, id, valor: d.valor.v2 ? { ...d.valor, v2:{ ...d.valor.v2, id } } : d.valor });
  }
  return p;
}
const NOME_COL = { protocolos:["máscara", "máscaras"], exemplos:["exemplo", "exemplos"], regras:["regra", "regras"], casos:["laudo", "laudos"], config:["ajuste", "ajustes"], corretor:["par do Corretor", "pares do Corretor"] };
const contaCols = l => Object.entries(l.reduce((n, d) => (n[d.col] = (n[d.col] || 0) + 1, n), {})).map(([c, n]) => n + " " + NOME_COL[c][n > 1 ? 1 : 0]).join(", ");
function resumoDaCopia(c, p){
  const l = [], data = /^\d{4}-\d{2}-\d{2}/.test(c.quando) ? "Cópia de " + c.quando.slice(0, 10).split("-").reverse().join("/") + "." : "";
  if (p.novos.length) l.push("Entram: " + contaCols(p.novos) + ".");
  if (p.copias.length) l.push("Diferentes dos que estão aqui, entram ao lado como cópia: " + contaCols(p.copias) + ".");
  if (p.ficam.length) l.push("Fica o que já está aqui: " + contaCols(p.ficam) + ".");
  if (p.iguais) l.push(p.iguais + (p.iguais > 1 ? " itens já estavam aqui." : " item já estava aqui."));
  if (c.fora) l.push(c.fora + (c.fora > 1 ? " itens danificados ficaram de fora." : " item danificado ficou de fora."));
  return [data, ...l, "Nada do que existe é apagado."].filter(Boolean).join(" ");
}

/* ================= Ajuda "?" por campo e por opção (mascaras/ajuda.json, embutida pelo build em AJUDA_DADOS) ================= */
/* Casamento sem acento, sem parênteses e sem asterisco; entrada terminada em "*" casa pelo começo do rótulo (ou da opção).
   "so" restringe a máscaras (prefixo do @id ou grupo) e ganha do genérico; entrada com "opcao" ajuda naquela opção, sem "opcao" ajuda no campo. */
const ajudaNorm = s => fold(String(s).replace(/\([^)]*\)/g, " ").replace(/\*/g, " ")).replace(/\s+/g, " ").trim();
let ajudaIdx = null;
function ajudaIndice(){
  if (ajudaIdx) return ajudaIdx;
  const dados = typeof AJUDA_DADOS !== "undefined" && Array.isArray(AJUDA_DADOS) ? AJUDA_DADOS : [];
  const par = x => ({ n: ajudaNorm(x), pref: /\*\s*$/.test(String(x)) });
  return ajudaIdx = dados.filter(e => e && Array.isArray(e.campo) && e.t).map(e => ({ e, campos: e.campo.map(par), ops: Array.isArray(e.opcao) && e.opcao.length ? e.opcao.map(par) : null }));
}
const ajudaCasa = (lista, n) => lista.some(c => c.pref ? n.startsWith(c.n) : c.n === n);
/* p = máscara (id, grupo); label = rótulo do campo; opcao = texto da opção ou null (ajuda do campo) → entrada de ajuda ou null */
function ajudaAcha(p, label, opcao){
  if (!p || !label) return null;
  const L = ajudaNorm(label), O = opcao == null ? null : ajudaNorm(opcao), grupo = ajudaNorm(p.grupo || "");
  let melhor = null, nota = -1;
  for (const x of ajudaIndice()){
    if (!ajudaCasa(x.campos, L)) continue;
    if (O == null ? x.ops : !x.ops || !ajudaCasa(x.ops, O)) continue;
    let n = x.campos.some(c => !c.pref && c.n === L) ? 1 : 0;
    const so = x.e.so;
    if (Array.isArray(so) && so.length){ if (!so.some(s => String(p.id || "").startsWith(s) || ajudaNorm(s) === grupo)) continue; n += 2; }
    if (n > nota){ nota = n; melhor = x.e; }
  }
  return melhor;
}

/* ================= Modais: abrir / fechar ================= */
function openModal(id){ $(id).hidden = false; }
function closeModal(id){ $(id).hidden = true; }
function bindBackdropClose(el, onClose){
  if (!el || el._backdropCloseBound) return;
  el._backdropCloseBound = true;
  const isDialog = el.tagName === "DIALOG";
  const onBackdrop = e => {
    if (e.target !== el) return false;
    if (!isDialog) return true;
    const r = el.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let down = false, up = false;
  el.addEventListener("mousedown", e => { down = e.button === 0 && onBackdrop(e); up = false; });
  el.addEventListener("mouseup", e => { up = down && e.button === 0 && onBackdrop(e); down = false; });
  el.addEventListener("click", e => { const ok = up && onBackdrop(e); up = false; if (ok) onClose(e); });
  if (isDialog) {
    let downOut = false, upOut = false;
    const isNonModalOut = e => el.open && !el.matches(":modal") && !el.contains(e.target);
    document.addEventListener("mousedown", e => { downOut = e.button === 0 && isNonModalOut(e); upOut = false; });
    document.addEventListener("mouseup", e => { upOut = downOut && e.button === 0 && isNonModalOut(e); downOut = false; });
    document.addEventListener("click", e => { const ok = upOut && isNonModalOut(e); upOut = false; if (ok) onClose(e); });
  }
}
document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => closeModal(b.dataset.close));
for (const id of ["histModal","syncModal"]) bindBackdropClose($(id), () => closeModal(id));
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  for (const id of ["histModal","syncModal","setModal"]) if (!$(id).hidden){ closeModal(id); e.stopPropagation(); }
}, true);


/* ================= Lista de exames: recolher / fixar ================= */
let peekTimer = null, suppressPeek = false;
function hidePeekNow(){ suppressPeek = true; clearTimeout(peekTimer); $("examCol").classList.remove("peek"); setTimeout(() => { suppressPeek = false; }, 800); }
function setCollapsed(on){
  document.body.classList.toggle("side-collapsed", on);
  $("examCol").classList.remove("peek");
  $("pinBtn").title = on ? "Fixar a lista de exames" : "Recolher a lista para o lado";
  $("pinBtn").setAttribute("aria-label", on ? "Fixar a lista de exames" : "Recolher a lista de exames");
  store.set("sin.v2.sideCollapsed", on ? "1" : "0");
  if ($("setCollapse")) $("setCollapse").value = on ? "1" : "0";
}
$("pinBtn").onclick = () => setCollapsed(!document.body.classList.contains("side-collapsed"));
const peek = on => { if (on && suppressPeek) return; clearTimeout(peekTimer); if (on) $("examCol").classList.add("peek"); else peekTimer = setTimeout(() => $("examCol").classList.remove("peek"), 250); };
let railHover = null;
$("railBtn").addEventListener("mouseenter", () => { clearTimeout(railHover); railHover = setTimeout(() => peek(true), 280); });
$("railBtn").addEventListener("mouseleave", () => clearTimeout(railHover));
$("railBtn").onclick = () => { clearTimeout(railHover); peek(!$("examCol").classList.contains("peek")); };
$("examCol").addEventListener("mouseenter", () => { if (document.body.classList.contains("side-collapsed") && $("examCol").classList.contains("peek")) clearTimeout(peekTimer); });
$("examCol").addEventListener("mouseleave", () => { if (document.body.classList.contains("side-collapsed")) peek(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("examCol").classList.contains("peek")) $("examCol").classList.remove("peek"); });

function setStatus(msg, kind){ const s = $("status"); s.textContent = msg; s.className = "status" + (kind ? " " + kind : ""); }
$("laudo").addEventListener("input", () => scheduleEditVersion());

/* ================= Versões do laudo ================= */
let versions = [], verPtr = -1, editVerTimer = null;
function pushVersion(label){
  const html = $("laudo").innerHTML; if (!html.trim()) return;
  if (versions.length && versions[versions.length-1].html === html) return;
  const d = new Date();
  versions.push({ label, html, motor: motorDoCaso(), hora: String(d.getHours()).padStart(2,"0") + ":" + String(d.getMinutes()).padStart(2,"0") + ":" + String(d.getSeconds()).padStart(2,"0") });
  if (versions.length > 30) versions.shift();
  verPtr = versions.length - 1;
  if (typeof scheduleCaseSave === "function") scheduleCaseSave();
  $("verCount").textContent = "(" + versions.length + ")";
}
function scheduleEditVersion(){ clearTimeout(editVerTimer); editVerTimer = setTimeout(() => pushVersion("Sua edição"), 2500); }
function renderVerMenu(){
  const m = $("verMenu"); m.textContent = "";
  if (!versions.length){ const li = document.createElement("li"); li.className = "meta"; li.style.padding = "8px 10px"; li.textContent = "Nenhuma versão ainda."; m.append(li); return; }
  [...versions].reverse().forEach((v, ri) => {
    const li = document.createElement("li"); const b = document.createElement("button"); b.type = "button";
    const a = document.createElement("span"); a.textContent = v.label; const h = document.createElement("span"); h.className = "meta"; h.textContent = v.hora;
    b.append(a, h);
    b.onclick = () => { pushVersion("Antes de restaurar"); poeHtml($("laudo"), v.html); verPtr = versions.indexOf(v); voltaMotor(v); closeVer(); scheduleCaseSave(); setStatus("Versão das " + v.hora + " restaurada.", "ok"); };
    li.append(b); m.append(li);
  });
}
function closeVer(){ $("verMenu").hidden = true; $("verBtn").setAttribute("aria-expanded", "false"); }
$("verBtn").onclick = () => { const open = $("verMenu").hidden; if (open){ renderVerMenu(); $("verMenu").hidden = false; $("verBtn").setAttribute("aria-expanded", "true"); } else closeVer(); };
document.addEventListener("click", e => { if (!$("verMenu").hidden && !e.target.closest(".ver-wrap")) closeVer(); });

/* ================= Ajustes: tamanhos, tema, foco, atalhos ================= */
const KEY_ACTIONS = { copiar:"Copiar laudo", desfazer:"Voltar para a alteração anterior", novo:"Novo caso em branco", proximo_campo:"Próximo campo", foco:"Modo foco" };
let keymap = {};
try{ keymap = JSON.parse(store.get("sin.v2.keymap") || "{}") || {}; }catch(e){ keymap = {}; }
function comboOf(e){
  if (["Control","Shift","Alt","Meta"].includes(e.key)) return "";
  const k = e.key.length === 1 ? e.key.toUpperCase() : e.key;
  return (e.ctrlKey ? "Ctrl+" : "") + (e.altKey ? "Alt+" : "") + (e.shiftKey ? "Shift+" : "") + (e.metaKey ? "Meta+" : "") + k;
}
let capturing = null;
function renderKeys(){
  const l = $("keyList"); l.textContent = "";
  for (const [a, label] of Object.entries(KEY_ACTIONS)){
    const li = document.createElement("li");
    const n = document.createElement("span"); n.textContent = label;
    const k = document.createElement("kbd"); k.textContent = capturing === a ? "aperte…" : (Object.keys(keymap).find(c => keymap[c] === a) || "—");
    const acts = document.createElement("span"); acts.className = "acts";
    const def = document.createElement("button"); def.className = "edit"; def.type = "button"; def.textContent = "Definir"; def.onclick = () => { capturing = a; renderKeys(); };
    const clr = document.createElement("button"); clr.className = "del"; clr.type = "button"; clr.textContent = "Limpar";
    clr.onclick = () => { for (const c of Object.keys(keymap)) if (keymap[c] === a) delete keymap[c]; saveKeys(); renderKeys(); };
    acts.append(def, clr); li.append(n, k, acts); l.append(li);
  }
}
function saveKeys(){ store.set("sin.v2.keymap", JSON.stringify(keymap)); }
function runKeyAction(a){
  if (a === "copiar") $("copiar").click(); else if (a === "desfazer") undoVersion(); else if (a === "novo") window.tutuV2.newTab();
  else if (a === "proximo_campo") nextField(); else if (a === "foco") setFoco(!document.body.classList.contains("foco"));
}
document.addEventListener("keydown", e => {
  const c = comboOf(e); if (!c) return;
  if (capturing){
    e.preventDefault(); e.stopPropagation();
    if (c === "Escape"){ capturing = null; renderKeys(); return; }
    for (const k of Object.keys(keymap)) if (keymap[k] === capturing) delete keymap[k];
    keymap[c] = capturing; capturing = null; saveKeys(); renderKeys(); return;
  }
  if (keymap[c]){ e.preventDefault(); e.stopPropagation(); runKeyAction(keymap[c]); }
}, true);

/* Ctrl+C: com texto selecionado copia a seleção (normal); sem seleção, copia o laudo */
function hasSelection(){
  const a = document.activeElement;
  if (a && (a.tagName === "TEXTAREA" || (a.tagName === "INPUT" && /^(text|search|url|email|tel|password|)$/i.test(a.type || "")))){
    try{ if (a.selectionStart !== a.selectionEnd) return true; }catch(e){}
  }
  const s = getSelection(); return !!(s && !s.isCollapsed && s.toString().trim());
}
window.addEventListener("keydown", e => {
  if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
  if (e.code !== "KeyC" && (e.key || "").toLowerCase() !== "c") return;
  if (capturing) return;
  if (hasSelection()) { e.stopImmediatePropagation(); return; }   // deixa o navegador copiar a seleção
  e.preventDefault(); e.stopImmediatePropagation();
  if (e.repeat) return;
  $("copiar").click();
}, true);

function applyLook(){ const z = +(store.get("sin.v2.zoom") || 100); $("setZoom").value = z; $("zoomVal").textContent = z + "%"; }
function setFoco(on){ document.body.classList.toggle("foco", on); $("setFoco").checked = on; store.set("sin.v2.foco", on ? "1" : "0"); }
$("setFoco").onchange = () => setFoco($("setFoco").checked);
$("setModal").addEventListener("click", e => { if (e.target === $("setModal")) closeModal("setModal"); });

/* ================= Layout: divisórias arrastáveis e disposição ================= */
const LAYOUT_DEF = { mode:"stack", side:250 };
let layout = { ...LAYOUT_DEF };
try{ layout = { ...LAYOUT_DEF, ...(JSON.parse(store.get("sin.v2.layout") || "{}") || {}) }; }catch(e){}
function applyLayout(){
  document.documentElement.style.setProperty("--side-w", layout.side + "px");
  $("setLayout").value = layout.mode;
  $("setSide").value = layout.side; $("sideVal").textContent = layout.side + " px";
}
function saveLayout(){ store.set("sin.v2.layout", JSON.stringify(layout)); applyLayout(); }
function dragSplitter(el, onMove){
  el.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add("dragging"); document.body.classList.add("resizing");
    const mv = ev => onMove(ev);
    const up = () => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.classList.remove("dragging"); document.body.classList.remove("resizing"); saveLayout(); };
    el.addEventListener("pointermove", mv); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
  });
}
dragSplitter($("splitSide"), ev => { layout.side = Math.round(Math.min(460, Math.max(180, ev.clientX - $("grid").getBoundingClientRect().left))); applyLayout(); });
/* Alça no canto da folha do laudo: arrasta para mudar a altura */
const BOX_MIN = { laudoBox: 180 };
let boxH = {}; try{ boxH = JSON.parse(store.get("sin.v2.boxH") || "{}") || {}; }catch(e){ boxH = {}; }
function applyBox(id){
  const b = $(id), h = boxH[id];
  if (h){ b.classList.add("sized"); b.style.height = h + "px"; } else { b.classList.remove("sized"); b.style.height = ""; }
}
function saveBox(){ store.set("sin.v2.boxH", JSON.stringify(boxH)); }
document.querySelectorAll(".rs-grip").forEach(g => {
  const id = g.dataset.box; applyBox(id);
  g.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    e.preventDefault(); g.setPointerCapture(e.pointerId); g.classList.add("dragging"); document.body.classList.add("resizing");
    const y0 = e.clientY, h0 = $(id).getBoundingClientRect().height;
    const mv = ev => { boxH[id] = Math.round(Math.max(BOX_MIN[id], h0 + ev.clientY - y0)); applyBox(id); };
    const up = () => { g.removeEventListener("pointermove", mv); g.removeEventListener("pointerup", up); g.removeEventListener("pointercancel", up); g.classList.remove("dragging"); document.body.classList.remove("resizing"); saveBox(); };
    g.addEventListener("pointermove", mv); g.addEventListener("pointerup", up); g.addEventListener("pointercancel", up);
  });
  g.ondblclick = () => { delete boxH[id]; applyBox(id); saveBox(); };
  g.addEventListener("keydown", e => {
    const dir = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!dir) return;
    e.preventDefault();
    boxH[id] = Math.round(Math.max(BOX_MIN[id], (boxH[id] || $(id).getBoundingClientRect().height) + dir * 20)); applyBox(id); saveBox();
  });
});
$("splitSide").ondblclick = () => { layout.side = LAYOUT_DEF.side; saveLayout(); };
$("splitSide").addEventListener("keydown", e => {
  const dir = { ArrowLeft:-1, ArrowRight:1 }[e.key]; if (!dir) return;
  e.preventDefault(); layout.side = Math.min(460, Math.max(180, layout.side + dir * 10)); saveLayout();
});
$("setLayout").onchange = () => { layout.mode = $("setLayout").value; saveLayout(); };
$("setSide").oninput = () => { layout.side = +$("setSide").value; saveLayout(); };
$("setCollapse").onchange = () => setCollapsed($("setCollapse").value === "1");
$("layoutReset").onclick = () => { layout = { ...LAYOUT_DEF }; saveLayout(); setCollapsed(false); };

/* ================= Formatação padrão e fonte/tamanho do trecho ================= */
let PSTYLE = "";
/* fonte e tamanho são os do modelo do laudo dela (cfg, o mesmo da v1) */
function setDocFormat(font, size, save){
  cfg.font = font; cfg.size = String(size);
  PSTYLE = pstyle() + ";line-height:normal";
  document.documentElement.style.setProperty("--doc-font", `"${font}"`);
  document.documentElement.style.setProperty("--doc-size", size + "pt");
  $("laudo").dataset.placeholder = `O laudo aparece aqui em ${font} ${fmtNum(size)}, pronto para colar. Escolha uma máscara ou escreva direto na folha.`;
  $("setFont").value = font; $("setSize").value = String(size);
  $("fontSel").value = font; $("sizeSel").value = String(size);
  if (save){ store.set("sin.cfg", JSON.stringify(cfg)); if (db) db.doc("config/modelo").set(cfg).catch(() => {}); normalizeSheet(); scheduleCaseSave(); }
}
/* troca a fonte do laudo inteiro; as referências continuam menores que o texto */
function normalizeSheet(){
  $("laudo").querySelectorAll("p, li, div").forEach(n => {
    if (n.dataset.box) return;
    const al = n.style.textAlign; n.setAttribute("style", (n.dataset.s === "refs" ? smallStyle() : PSTYLE) + (al ? ";text-align:" + al : ""));
  });
}
for (const [id, list] of [["setFont", FONTS], ["fontSel", FONTS], ["setSize", SIZES], ["sizeSel", SIZES]]) $(id).innerHTML = list.map(v => `<option value="${v}">${fmtNum(v)}</option>`).join("");
$("setFont").onchange = () => setDocFormat($("setFont").value, $("setSize").value, true);
$("setSize").onchange = () => setDocFormat($("setFont").value, $("setSize").value, true);
let sheetRange = null;
document.addEventListener("selectionchange", () => { const s = getSelection(); if (s.rangeCount && $("laudo").contains(s.anchorNode)) sheetRange = s.getRangeAt(0).cloneRange(); });
function withSheetSelection(fn){
  const l = $("laudo"); l.focus();
  if (sheetRange){ const s = getSelection(); s.removeAllRanges(); s.addRange(sheetRange); }
  document.execCommand("styleWithCSS", false, true);
  try{ fn(); } finally { document.execCommand("styleWithCSS", false, false); }
  scheduleEditVersion();
}
/* 20/12/2026: a fonte escolhida vale só para o trecho selecionado, lacunas incluídas (o execCommand pulava as lacunas, que não são editáveis),
   e o seletor mostra a fonte do trecho (em branco se misturada), para que escolher qualquer fonte sempre aplique */
const primeiraFonte = ff => String(ff || "").split(",")[0].replace(/["']/g, "").trim();
function fonteDoNo(n){
  const l = $("laudo");
  for (let e = n.nodeType === 3 ? n.parentNode : n; e && e !== l; e = e.parentNode) if (e.style && e.style.fontFamily) return primeiraFonte(e.style.fontFamily);
  return cfg.font;
}
function nosDoTrecho(r){
  const raiz = r.commonAncestorContainer.nodeType === 3 ? r.commonAncestorContainer.parentNode : r.commonAncestorContainer, out = [];
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, { acceptNode: n => {
    if (n.nodeType === 1) return n.classList.contains("gap") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    if (n.parentNode.closest && n.parentNode.closest(".gap")) return NodeFilter.FILTER_REJECT;
    return n.data.length ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
  } });
  if (raiz.nodeType === 1 && raiz.classList.contains("gap")) return [raiz];
  for (let n = w.nextNode(); n; n = w.nextNode()){ if (r.intersectsNode(n)) out.push(n); }
  return out;
}
function aplicaFonteNoTrecho(font){
  const l = $("laudo"); l.focus();
  if (sheetRange){ const s = getSelection(); s.removeAllRanges(); s.addRange(sheetRange); }
  const s = getSelection(); if (!s.rangeCount) return;
  const r = s.getRangeAt(0);
  if (r.collapsed || !l.contains(r.commonAncestorContainer)){ setStatus("Selecione o trecho do laudo que deve mudar de fonte. Para o laudo inteiro, use Fonte em Formatação."); return; }
  let nos = nosDoTrecho(r);
  /* corta os textos das pontas para mudar só o que está selecionado */
  nos = nos.map(n => {
    if (n.nodeType !== 3) return n;
    let t = n;
    if (t === r.endContainer && r.endOffset < t.data.length) t.splitText(r.endOffset);
    if (t === r.startContainer && r.startOffset > 0) t = t.splitText(r.startOffset);
    return t;
  }).filter(n => n.nodeType !== 3 || n.data.length);
  if (!nos.length) return;
  for (const n of nos){
    const pai = n.parentNode;
    if (pai.tagName === "SPAN" && !pai.classList.contains("gap") && pai.childNodes.length === 1 && pai !== l){ pai.style.fontFamily = font; continue; }
    const sp = document.createElement("span"); sp.style.fontFamily = font; pai.insertBefore(sp, n); sp.append(n);
  }
  const nr = document.createRange(); nr.setStartBefore(nos[0].parentNode); nr.setEndAfter(nos[nos.length - 1].parentNode);
  s.removeAllRanges(); s.addRange(nr); sheetRange = nr.cloneRange();
  scheduleEditVersion();
}
function mostraFonteDoTrecho(){
  const s = getSelection(); if (!s.rangeCount || !$("laudo").contains(s.anchorNode) || document.activeElement === $("fontSel")) return;
  const r = s.getRangeAt(0), fs = new Set((r.collapsed ? [r.startContainer] : nosDoTrecho(r)).map(fonteDoNo));
  const f = fs.size === 1 ? [...fs][0] : "";
  const sel = $("fontSel"), op = [...sel.options].find(o => o.value.toLowerCase() === f.toLowerCase());
  if (op) sel.value = op.value; else sel.selectedIndex = -1;
}
document.addEventListener("selectionchange", mostraFonteDoTrecho);
$("fontSel").onchange = () => aplicaFonteNoTrecho($("fontSel").value);
$("sizeSel").onchange = () => withSheetSelection(() => {
  document.execCommand("fontSize", false, "7");
  const pt = $("sizeSel").value + "pt";
  $("laudo").querySelectorAll('span[style*="font-size"]').forEach(sp => { if (/xxx-large|-webkit-xxx-large/.test(sp.style.fontSize)) sp.style.fontSize = pt; });
  $("laudo").querySelectorAll('font[size="7"]').forEach(f => { const sp = document.createElement("span"); sp.style.fontSize = pt; sp.append(...f.childNodes); f.replaceWith(sp); });
});

document.querySelectorAll(".fmt-bar button[data-cmd]").forEach(b => {
  b.addEventListener("mousedown", e => e.preventDefault());
  b.onclick = () => withSheetSelection(() => document.execCommand(b.dataset.cmd, false, null));
});

/* ================= Voltar (desfazer por versão) ================= */
/* a folha e o checklist voltam juntos */
function voltaMotor(v){ if (v && v.motor){ usaMotor(v.motor); desenhaPainel(); } }
function undoVersion(){
  clearTimeout(editVerTimer);
  const html = $("laudo").innerHTML;
  if (versions.length && html !== versions[verPtr]?.html) pushVersion("Sua edição");
  if (verPtr <= 0){ setStatus("Não há alteração anterior."); return; }
  verPtr--;
  poeHtml($("laudo"), versions[verPtr].html); voltaMotor(versions[verPtr]); closePop(); scheduleCaseSave();
  setStatus(`Voltou para: ${versions[verPtr].label} (${versions[verPtr].hora}).`, "ok");
}
$("undoBtn").onclick = undoVersion;

/* ================= Caso aberto (o salvamento é das abas: 101-v2-cases.js) ================= */
let caseStart = null, caseCopied = false;
let scheduleCaseSave = () => {}, saveCaseNow = async () => {};

/* ================= 9. Histórico ================= */
const dayKey = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
let histCache = {}, histDay = dayKey(), histSel = null;
const fmtDay = k => { const [y,m,d] = k.split("-"); return k === dayKey() ? "Hoje" : `${d}/${m}/${y}`; };
/* caso gravado pela v1 (sem "dia"): vira item do histórico e reabre como caso novo, sem sobrescrever o original; sem folha montada, ela é refeita dos dados */
function casoDoBanco(id, d){
  if (d.dia) return { id, ...d };
  const q = new Date(d.atualizadoEm || d.criadoEm || 0), v1 = { pid:d.protocolo, titulo:d.titulo, vals:d.vals, spec:d.spec, src:d.src, notaSel:d.notaSel, notaEdit:d.notaEdit, caseInfo:d.caseInfo, micro:d.micro, nota:d.nota, laudo:d.laudoHtml };
  const html = String(d.laudoHtml || "").replace(/<[^>]+>|&nbsp;|\s/g, "") ? d.laudoHtml : casoDaV1(v1).html;
  return { id, legado:true, dia:dayKey(q), hora:String(q.getHours()).padStart(2,"0") + ":" + String(q.getMinutes()).padStart(2,"0"), exame:d.titulo || "Laudo", exameId:d.protocolo || "",
    v1, laudo:String(html).replace(/<\/(p|div|li)>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"), laudoHtml:html, copiado:true, versoes:[] };
}
async function openHistory(){
  openModal("histModal");
  $("histDays").textContent = "Carregando…";
  histCache = {}; histSel = null;
  await saveCaseNow();
  if (db){
    try{
      const all = await db.collection("casos").get();
      for (const d of all.docs){ const v = casoDoBanco(d.id, d.data()); (histCache[v.dia] = histCache[v.dia] || []).push(v); }
      for (const k of Object.keys(histCache)) histCache[k].sort((a, b) => String(b.hora).localeCompare(String(a.hora)));
    }catch(e){}
  }
  if (!histCache[histDay]) histDay = Object.keys(histCache).sort().reverse()[0] || dayKey();
  renderHistDays(); renderHist();
}
function renderHistDays(){
  const l = $("histDays"); l.textContent = "";
  const keys = Object.keys(histCache).sort().reverse();
  if (!keys.length){ l.textContent = "Nenhum laudo ainda."; return; }
  for (const k of keys){
    const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-pressed", k === histDay);
    const a = document.createElement("span"); a.textContent = fmtDay(k);
    const n = document.createElement("span"); n.className = "meta"; n.textContent = histCache[k].length + " laudos";
    b.append(a, n); b.onclick = () => { histDay = k; histSel = null; renderHistDays(); renderHist(); }; l.append(b);
  }
}
function diagnosticoDe(t){
  const ls = String(t || "").split("\n").map(x => stripMarks(x).trim()).filter(Boolean);
  const i = ls.findIndex(x => norm(x) === "diagnóstico");
  return i >= 0 && ls[i+1] ? ls[i+1] : "";
}
function emptyItem(t){ const li = document.createElement("li"); li.className = "empty"; li.textContent = t; return li; }
function renderHist(){
  const q = fold($("histBusca").value.trim());
  const l = $("histList"); l.textContent = "";
  const itens = (histCache[histDay] || []).filter(it => !q || fold((it.laudo || "") + " " + it.exame).includes(q));
  if (!itens.length){ l.append(emptyItem(q ? "Nada encontrado." : "Nenhum laudo neste dia.")); }
  itens.forEach(it => {
    const li = document.createElement("li"); li.tabIndex = 0; li.setAttribute("aria-selected", histSel === it);
    const a = document.createElement("span"); a.className = "k"; a.textContent = it.hora + " · " + it.exame;
    const b = document.createElement("span"); b.textContent = diagnosticoDe(it.laudo) || "(vazio)";
    const c = document.createElement("span"); c.className = "chip " + (it.copiado ? "c-ok" : "c-warn"); c.textContent = it.copiado ? "Copiado" : "Rascunho";
    li.append(a, b, c);
    const pick = () => { histSel = it; renderHist(); };
    li.onclick = pick; li.onkeydown = e => { if (e.key === "Enter") pick(); };
    l.append(li);
  });
  $("histView").hidden = $("histBar").hidden = !histSel;
  if (histSel){
    poeHtml($("histView"), histSel.laudoHtml || '<p class="review-empty">Laudo vazio.</p>');
    $("histMsg").textContent = (histSel.versoes || []).length ? `${histSel.versoes.length} versões salvas` : "";
  }
}
$("histBusca").addEventListener("input", () => { histSel = null; renderHist(); });
$("histBtn").onclick = openHistory;
$("histCopy").onclick = async () => {
  if (!histSel) return;
  const limpo = folhaParaCopia($("histView").innerHTML), ok = await copyToClipboard(limpo.texto, limpo.html);
  $("histMsg").textContent = ok ? "Copiado." : "Não foi possível copiar. Use Retomar este laudo.";
};

/* ================= Dados da versão 1 ================= */
/* O banco é o mesmo: máscaras, regras, modelo e pares do Corretor já são lidos no lugar. Aqui só se refaz a folha dos casos e das abas abertas da v1.
   Os documentos da v1 nunca são alterados nem apagados; a marca "_migracao/v1" só é gravada depois que todas as abas estão no banco. */
const MARCA_V1 = "_migracao/v1";
/* caso ou rascunho da v1 → { examId, exam, html, motor, versions, mexido } */
function casoDaV1(d){
  const p = PROTOS.find(x => x.id === d.pid), exam = EXAMS.find(e => e.id === d.pid) || { id:"", name:d.titulo || "Laudo" }, laudo = limpaHtml(d.laudo || ""), nota = String(d.nota || "").trim();
  const caixa = caixaHtml, chao = s => s.replace(/\s+/g, " ").trim(), temLaudo = !!chao(caixa(laudo).textContent);
  const micro = /class="gap/.test(d.micro || "") ? sanitize(d.micro) : tplToHtml(d.micro || d.ditado || "");
  const hora = new Date().toTimeString().slice(0, 8);
  if (!p) return { examId:"", exam, motor:null, mexido:true, versions:[], html: temLaudo ? laudo : [...microFolha(micro), ...(nota ? [`<p style="${PSTYLE}">${esc(nota)}</p>`] : [])].join("") };
  const era = [cur, current, motorDoCaso()];
  try{
    cur = p; current = exam;
    usaMotor({ vals:d.vals, spec:d.spec, src:d.src, notaSel:d.notaSel, notaEdit:d.notaEdit, caseInfo:{ clin:"", mat:"", consenso:false, ...d.caseInfo }, microVar:d.mv });
    if (nota) extraNotas().push({ texto:nota, on:true });
    const texto = chao(nodeText(caixa(micro), g => gapVal(g) || "")), padrao = chao(nodeText(caixa(tplToHtml(microTemplate(p))), () => "")), mexido = !!Object.keys(vals).length || temLaudo || !!nota || texto !== padrao;
    microDeFora = texto;
    const novos = microFolha(micro, allFields(p)).map((html, i) => ({ s:"micro", k:"micro:" + i, html })); let posta = false;
    const blocos = blocosDoLaudo().flatMap(b => b.s !== "micro" ? [b] : posta ? [] : (posta = true, novos.length ? novos : [b]));
    const els = (posta ? blocos : [...blocos, ...novos]).map(marcaBloco), html = els.map(e => e.outerHTML).join(""), motor = motorDoCaso();
    motor.escritas = {}; for (const e of els) if (e.dataset.a != null && e.dataset.s !== "tit") motor.escritas[e.dataset.k] = e.dataset.a;
    // com laudo montado ou editado na v1, a folha é aquele texto; a montagem pelo checklist fica em Versões
    return { examId:p.id, exam, html: temLaudo ? laudo : html, motor: temLaudo ? { ...motor, escritas:{} } : motor, mexido,
      versions: temLaudo ? [{ label:"Montado com os dados da versão anterior", html, motor, hora }, { label:"Laudo da versão anterior", html:laudo, motor:{ ...motor, escritas:{} }, hora }] : [{ label:"Da versão anterior", html, motor, hora }] };
  } finally { microDeFora = null; [cur, current] = era; usaMotor(era[2]); }
}
const AVISO_V1 = m => "Laudo da versão anterior." + (m.versions.length > 1 ? " Em Versões há também a folha montada com os dados do checklist." : "");
/* texto das abas abertas da v1 → abas da v2; aba em branco ou máscara intacta não vem */
function abasDaV1(estado, rascunho){
  let st = null; try{ st = JSON.parse(estado || "null"); }catch(e){}
  let l = st && Array.isArray(st.abas) ? st.abas.filter(a => a && typeof a === "object" && /^[\w-]+$/.test(a.id)) : [], ativa = st && st.ativa;
  if (!l.length && rascunho){ l = [{ id:"rascunho", snap:rascunho }]; ativa = "rascunho"; }
  const out = { tabs:[], active:null };
  for (const a of l){
    let d = null; try{ d = JSON.parse(a.id === ativa && rascunho || a.snap || "null"); }catch(e){ try{ d = JSON.parse(a.snap || "null"); }catch(_){} }
    if (!objSimples(d)) continue;
    const m = casoDaV1({ ...d, titulo:a.titulo }); if (!m.mexido) continue;
    const quando = new Date(a.cc || Date.now()), cc = isNaN(quando) ? new Date() : quando, id = dayKey(cc) + "-v1-" + a.id;
    out.tabs.push({ id, examId:m.examId, exam:m.exam, html:m.html, motor:m.motor, modelSig:"", versions:m.versions, verPtr:m.versions.length - 1, copied:false, started:cc.toISOString(), updated:new Date().toISOString(), edited:true, caret:null, scroll:0, status:AVISO_V1(m) });
    if (a.id === ativa) out.active = id;
  }
  return out;
}
/* traz as abas abertas da v1 uma vez só. Grava cada caso antes de dar por feito; se algo falhar, a próxima abertura repete sem duplicar (o id é sempre o mesmo). */
async function trazAbasDaV1(docDoCaso){
  const kv = window.laudosPlat.kv; if (await kv.get(MARCA_V1)) return null;
  const guardado = await db.doc("abas/estado").get();
  const r = abasDaV1(store.get("sin.abas") || (guardado.exists ? guardado.data().estado : ""), store.get("sin.draft"));
  for (let i = 0; i < r.tabs.length; i++){
    const ja = await db.doc("casos/" + r.tabs[i].id).get();
    if (ja.exists && ja.data().v2) r.tabs[i] = ja.data().v2; else await db.doc("casos/" + r.tabs[i].id).set(docDoCaso(r.tabs[i], folhaParaCopia(r.tabs[i].html).texto));
  }
  return { ...r, feito: () => kv.set(MARCA_V1, { em:new Date().toISOString(), abas:r.tabs.length }) };
}
/* o que entra no banco vindo de um arquivo já entra limpo */
function limpaCaso(v, chave = ""){
  if (typeof v === "string") return /^(html|laudoHtml|micro)$/.test(chave) && v.includes("<") ? limpaHtml(v) : v;
  return Array.isArray(v) ? v.map(x => limpaCaso(x)) : objSimples(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, limpaCaso(x, k)])) : v;
}

/* ---------- início ---------- */
/* Máscaras editadas, modelo e fonte vêm de onde a v1 guardava; o banco (IndexedDB) é a fonte da verdade, o localStorage só adianta a abertura. */
try{ custom = JSON.parse(store.get("sin.custom") || "{}") || {}; }catch(e){ custom = {}; }
rebuildProtos(); montarExames();
current = { id:"", name:"Em branco" };
renderExams();
setCollapsed(store.get("sin.v2.sideCollapsed") === "1");
applyLook(); setFoco(store.get("sin.v2.foco") === "1"); applyLayout();
setDocFormat(cfg.font, cfg.size, false);
/* o que a casca espera do banco; resolvido antes de restaurar as abas */
const bancoPronto = (async () => {
  db = await window.claude.use("db");
  const m = {}; for (const d of (await db.collection("protocolos").get()).docs){ const v = d.data(); m[d.id] = { texto:v.texto || "", excluido:!!v.excluido, anterior:v.anterior || "" }; }
  custom = m; store.set("sin.custom", JSON.stringify(custom));
  const c = await db.doc("config/modelo").get(); if (c.exists){ Object.assign(cfg, c.data()); migrateTpl(); store.set("sin.cfg", JSON.stringify(cfg)); }
  rebuildProtos(); montarExames(); renderExams(); setDocFormat(cfg.font, cfg.size, false);
  // máscara editada em outro aparelho chega pela sincronia: refaz a lista sem mexer na folha aberta
  db.collection("protocolos").onSnapshot(s => {
    const n = {}; for (const d of s.docs){ const v = d.data(); n[d.id] = { texto:v.texto || "", excluido:!!v.excluido, anterior:v.anterior || "" }; }
    if (JSON.stringify(n) === JSON.stringify(custom)) return;
    custom = n; store.set("sin.custom", JSON.stringify(custom)); rebuildProtos(); montarExames(); if (current.id) cur = protoDe(current) || cur; renderExams();
  }, () => {});
})();
$("bkDown").onclick = async () => {
  const d = await window.claude.use("downloads");
  await d.save({ filename:"laudos-juju-backup-" + dayKey() + ".json", data:await window.laudosPlat.exportar() });
  $("bkMsg").textContent = "Cópia baixada.";
};
/* restaurar: lê, confere, mostra o que vai entrar e só então grava. Nada do que existe é trocado nem apagado (28-copia.js). */
let copiaLida = null;
const bkLimpa = () => { copiaLida = null; $("bkPlano").hidden = true; $("bkFile").value = ""; };
$("bkUp").onclick = () => { bkLimpa(); $("bkMsg").textContent = ""; $("bkFile").click(); };
$("bkNao").onclick = () => { bkLimpa(); $("bkMsg").textContent = "Nada foi mudado."; };
const bancoInteiro = async () => JSON.parse(await window.laudosPlat.exportar()).docs;
$("bkFile").onchange = async () => {
  const f = $("bkFile").files[0]; if (!f) return; $("bkPlano").hidden = true; $("bkMsg").textContent = "Lendo a cópia…";
  try{
    const c = lerCopia(await f.text()); if (c.erro){ bkLimpa(); $("bkMsg").textContent = c.erro; return; }
    const aqui = await bancoInteiro();
    if (c.abas) for (const t of abasDaV1(c.abas, "").tabs) if (!aqui["casos/" + t.id] && !c.docs.some(d => d.col === "casos" && d.id === t.id)) c.docs.push({ col:"casos", id:t.id, valor:window.tutuV2.docDoCaso(t, folhaParaCopia(t.html).texto) });
    for (const d of c.docs) if (d.col === "casos") d.valor = limpaCaso(d.valor);
    const p = planoDaCopia(c.docs, aqui), n = p.novos.length + p.copias.length;
    copiaLida = n ? c : null; $("bkMsg").textContent = ""; $("bkResumo").textContent = resumoDaCopia(c, p) + (n ? "" : " Não há nada novo para trazer."); $("bkSim").hidden = !n; $("bkPlano").hidden = false; (n ? $("bkSim") : $("bkNao")).focus();
  }catch(e){ bkLimpa(); $("bkMsg").textContent = "Não foi possível ler este arquivo. Nada foi mudado."; }
};
$("bkSim").onclick = async () => {
  if (!copiaLida) return; const c = copiaLida; $("bkSim").disabled = true; let feitos = 0;
  try{
    const p = planoDaCopia(c.docs, await bancoInteiro());                    // confere de novo: o banco pode ter mudado desde a leitura
    for (const d of [...p.novos, ...p.copias]){ await db.doc(d.col + "/" + d.id).set(d.valor); feitos++; }
    const m = p.novos.find(d => d.col === "config" && d.id === "modelo"); if (m){ Object.assign(cfg, m.valor); migrateTpl(); store.set("sin.cfg", JSON.stringify(cfg)); setDocFormat(cfg.font, cfg.size, false); }
    bkLimpa(); $("bkMsg").textContent = "Pronto: " + contaCols([...p.novos, ...p.copias]) + ". Os laudos estão no Histórico.";
  }catch(e){ $("bkMsg").textContent = `Parou depois de ${feitos} itens. Nada foi perdido: escolha o arquivo de novo para trazer o resto.`; $("bkPlano").hidden = true; }
  finally{ $("bkSim").disabled = false; }
};
/* ---------- máscaras e ajustes gravados pelo motor ---------- */
function mascarasMudaram(){ montarExames(); renderExams(); }
/* máscara salva no editor: folha intacta é refeita; com algo escrito, só o checklist e as notas acompanham */
function mascaraSalva(id){
  if (!current || current.id !== id) return;
  const p = protoDe(current); if (!p) return;
  if (modelIntact() && !Object.keys(vals).length){ poeHtml(sheet, modelSheetHtml(current)); lembraEscritas(); modelSig = laudoTagged(); pushVersion("Máscara editada"); desenhaPainel(); }
  else { cur = p; desenhaPainel(); folhaViva("Máscara editada"); }
}
function saveCfg(){ store.set("sin.cfg", JSON.stringify(cfg)); if (db) db.doc("config/modelo").set(JSON.parse(JSON.stringify(cfg))).catch(() => {}); }
/* Funções puras compartilhadas com os testes Node; nenhuma dependência de DOM. */
(function (root) {
  "use strict";
  const normalize = value => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  function distance(a, b) {
    let row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
      row = next;
    }
    return row[b.length];
  }
  function score(query, label) {
    const q = normalize(query).trim(), text = normalize(label);
    if (!q) return 1;
    if (text.includes(q)) return 100 + q.length / Math.max(1, text.length);
    const words = text.split(/[^a-z0-9]+/);
    const parts = q.split(/\s+/);
    if (parts.every(p => words.some(w => w.startsWith(p) || (p.length >= 4 && distance(p, w.slice(0, p.length)) <= 1)))) return 50;
    return 0;
  }
  function placePalette(rect, width, height, desired = 238) {
    const gap = 12, margin = 8, above = Math.max(0, rect.top - gap - margin), below = Math.max(0, height - rect.bottom - gap - margin);
    const down = below >= desired || below >= above;
    const h = Math.min(desired, down ? below : above);
    return { left: Math.max(margin, Math.min(rect.left, width - Math.min(420, width - 16) - margin)), top: down ? rect.bottom + gap : rect.top - gap - h, height: h, width: Math.min(420, width - 16) };
  }
  function validSession(value) {
    return value?.version === 2 && Array.isArray(value.tabs) && value.tabs.length > 0 &&
      value.tabs.every(t => typeof t.id === "string" && !t.id.includes("/") && typeof t.html === "string" && typeof t.examId === "string") &&
      new Set(value.tabs.map(t => t.id)).size === value.tabs.length && value.tabs.some(t => t.id === value.active);
  }
  /* Abas: só os 4 exames editados mais recentes ficam no topo (mais a aba ativa); máscara intacta não fica. */
  function keepTabs(tabs, active, max = 4) {
    const ids = new Set(tabs.filter(t => t.edited).sort((a, b) => String(b.updated || "").localeCompare(String(a.updated || ""))).slice(0, max).map(t => t.id));
    ids.add(active);
    return tabs.filter(t => ids.has(t.id));
  }
  const api = { normalize, distance, score, placePalette, validSession, keepTabs };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.TutuV2Core = api;
})(globalThis);

/* Casca v2: move os controles originais, preservando IDs e seus listeners. */
(() => {
  "use strict";
  const ui = window.tutuV2 = {};
  if (typeof bindBackdropClose === "function") ui.bindBackdropClose = bindBackdropClose;
  const el = ui.el = (tag, attrs = {}, text = "") => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    n.textContent = text; return n;
  };
  const button = ui.button = (text, action, attrs = {}) => {
    const b = el("button", { type: "button", ...attrs }, text); b.onclick = action; return b;
  };
  const moved = {}; // elementos movidos para blocos ainda fora da página: getElementById não os acha
  const $ = id => document.getElementById(id) || moved[id] || null;
  const move = (id, parent) => { const n = $(id); if (n) { moved[id] = n; parent.append(n); } return n; };
  document.body.classList.add("tutu-v2");
  const app = ui.app = document.querySelector(".app");
  const mobile = matchMedia("(max-width:760px) and (pointer:coarse)");
  const narrow = matchMedia("(max-width:760px)");
  ui.isMobile = () => mobile.matches;
  app.id = "tutuApp";
  const top = el("header", { id: "v2Top" });
  // fileira de cima com o ícone e "Laudos" à esquerda; sincronizado, Ctrl K, ⚙ e ☾ à direita
  const brand = el("div", { class: "v2-brand", id: "v2Brand" });
  const updateBtn = button("Nova versão disponível — Atualizar", () => location.reload(), {
    id: "v2Update", class: "v2-update", hidden: "",
    title: "Há uma versão mais recente publicada. Clique para atualizar."
  });
  brand.append(el("img", { src: "icones/laudos-juju-192.png", alt: "", width: "26", height: "26" }), "Laudos",
    el("span", { class: "v2-version", title: "Versão do site" }, "v" + VERSAO_APP),
    updateBtn);
  const checkVersion = async () => {
    try {
      const res = await fetch("versao.json", { cache: "no-store" });
      if (res.ok && (await res.json()).versao !== VERSAO_APP) updateBtn.hidden = false;
    } catch (_) { /* sem rede: silêncio */ }
  };
  checkVersion();
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") checkVersion(); });
  setInterval(checkVersion, 5 * 60 * 1000);
  top.append(brand, el("span", { class: "v2-top-break", "aria-hidden": "true" }));
  const tabs = el("nav", { id: "caseTabs", role: "tablist", "aria-label": "Casos abertos" });
  const quickMenu = el("div", { id: "newCaseQuickMenu", class: "v2-new-quick", role: "menu", "aria-label": "Máscaras mais frequentes", hidden: "" });
  let quickHideTimer = null;
  const closeQuickMenu = () => {
    clearTimeout(quickHideTimer);
    quickMenu.hidden = true;
  };
  const scheduleQuickClose = () => {
    clearTimeout(quickHideTimer);
    quickHideTimer = setTimeout(() => { quickMenu.hidden = true; }, 180);
  };
  const openQuickMenu = () => {
    if (mobile.matches) return;
    clearTimeout(quickHideTimer);
    const items = ui.frequentExams?.(7) || [];
    if (!items.length) return;
    const head = el("div", { class: "v2-new-quick-head" }, "Mais frequentes");
    const list = el("div", { class: "v2-new-quick-list" });
    for (const { ex, count } of items) {
      const b = button("", () => { closeQuickMenu(); ui.newTab(ex.id); }, {
        class: "v2-new-quick-item",
        role: "menuitem",
        "data-exam-id": ex.id,
        title: fullName(ex)
      });
      b.append(el("span", { class: "v2-new-quick-lbl" }, shortName(ex)));
      if (count > 0) b.append(el("small", { class: "v2-new-quick-cnt" }, count + "×"));
      list.append(b);
    }
    const foot = el("div", { class: "v2-new-quick-foot" }, "Clique no + para laudo em branco");
    quickMenu.replaceChildren(head, list, foot);
    quickMenu.hidden = false;
    const r = newCaseBtn.getBoundingClientRect();
    const w = quickMenu.offsetWidth || 268;
    const left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left));
    const topPos = Math.max(8, Math.min(window.innerHeight - 180, r.bottom + 6));
    quickMenu.style.left = left + "px";
    quickMenu.style.top = topPos + "px";
  };
  const newCaseBtn = button("+", () => { closeQuickMenu(); ui.newTab(); }, {
    id: "newCaseTab",
    title: "Novo laudo em branco (passe o mouse para ver os mais frequentes)",
    "aria-label": "Novo caso"
  });
  newCaseBtn.addEventListener("mouseenter", openQuickMenu);
  newCaseBtn.addEventListener("mouseleave", scheduleQuickClose);
  quickMenu.addEventListener("mouseenter", () => clearTimeout(quickHideTimer));
  quickMenu.addEventListener("mouseleave", scheduleQuickClose);
  document.addEventListener("pointerdown", e => {
    if (!quickMenu.hidden && !quickMenu.contains(e.target) && e.target !== newCaseBtn) closeQuickMenu();
  }, true);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !quickMenu.hidden) closeQuickMenu();
  });
  document.body.append(quickMenu);
  top.append(tabs, newCaseBtn,
    button("Histórico", () => openHistory(), { id: "histTopBtn", title: "Todos os laudos salvos (os 4 mais recentes ficam nas abas)" }));
  const actions = el("div", { class: "v2-top-actions" });
  actions.append(el("span", { id: "saveState", role: "status", hidden: "" }, "salvo agora"));
  // Ponto de sincronia: o mesmo botão que a sincronia já controla (16-sync.js).
  const sinc = button("", () => {}, { id: "syncState", "aria-label": "Sincronia com a nuvem" }); sinc.append(el("span", { class: "sync-txt" }));
  actions.append(sinc,
    button("⚙", () => ui.settings(!app.classList.contains("settings-open")), { id: "settingsTop", title: "Configurações · Ctrl+,", "aria-label": "Configurações" }));
  const footerActions = ui.footerActions = el("div", { class: "v2-footer-actions" });
  move("copiar", footerActions); $("copiar").textContent = "Copiar laudo";
  $("copiar").append(el("kbd", {}, "Ctrl C")); top.append(actions);
  // Os mesmos controles e listeners nas duas apresentações.
  ui.actionIcon = (b, label, path) => {
    const text = el("span", { class: "v2-action-label" });
    text.append(...b.childNodes); b.append(text);
    const icon = el("span", { class: "v2-action-icon", "aria-hidden": "true" });
    if (path) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      const p = document.createElementNS(svg.namespaceURI, "path"); p.setAttribute("d", path);
      svg.append(p); icon.append(svg);
    } else icon.textContent = "Ctrl C";
    b.append(icon); b.setAttribute("aria-label", label); b.title = b.title || label;
    return b;
  };
  ui.actionIcon($("copiar"), "Copiar laudo · Ctrl C");
  const left = ui.left = el("aside", { id: "v2Left", "aria-label": "Máscaras e histórico" });
  const leftToggle = button("≡", () => ui.toggleLeft(), { id: "leftToggle", "aria-label": "Fixar ou recolher máscaras", "aria-expanded": "true", title: "Máscaras · Ctrl E" });
  const leftBody = el("div", { id: "leftBody" });
  // a busca de máscara fica ao lado do botão (não abaixo), e o botão não se mexe quando a aba abre.
  const leftHead = el("div", { class: "v2-left-head" });
  const glossBtn = button("", () => ui.openMaskGlossary(), { id: "maskGlossBtn", "aria-label": "Abrir glossário amplo de máscaras", title: "Glossário amplo de máscaras" });
  glossBtn.innerHTML = '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M2.5 3h4.5v4.5H2.5zm6.5 0h4.5v4.5H9zM2.5 9.5h4.5V14H2.5zm6.5 0h4.5V14H9z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  leftHead.append(leftToggle, el("input", { id: "maskSearch", type: "search", placeholder: "Buscar máscara…", "aria-label": "Buscar máscara" }), glossBtn);
  left.append(leftHead, leftBody);
  move("exams", leftBody);
  leftBody.append(el("h2", {}, "Hoje / Histórico")); move("histBtn", leftBody);
  leftBody.append(button("Configurações · Ctrl ,", () => ui.settings(true), { id: "settingsOpen" }));
  const leftTools = el("div", { class: "v2-left-tools" });
  leftTools.append(button("Máscaras", () => {}, { id: "mascBtn", title: "Editar máscaras (ou clique com o botão direito numa máscara da lista)" })); leftBody.append(leftTools);
  const center = ui.center = el("main", { id: "v2Center", "aria-label": "Folha do laudo" });
  const fmtBar = document.querySelector('#paneLaudo > .fmt-bar');
  center.append(fmtBar);
  ui.voltarEdicao = () => {
    closePop();
    const curHtml = sheet.innerHTML;
    if (typeof versions !== "undefined" && typeof verPtr !== "undefined" && versions[verPtr]?.html !== curHtml) {
      for (let i = verPtr - 1; i >= 0; i--) {
        if (versions[i].html === curHtml) { verPtr = i; break; }
      }
    }
    const ver = typeof versions !== "undefined" && typeof verPtr !== "undefined" ? versions[verPtr] : null;
    const ehProgramatica = !!(ver && verPtr > 0 && ver.html === curHtml && ver.label !== "Sua edição" && ver.label !== "Modelo");
    if (ehProgramatica && typeof undoVersion === "function") {
      undoVersion();
      return true;
    }
    const before = sheet.innerHTML;
    if (document.activeElement !== sheet && !sheet.contains(document.activeElement)) focusSheet();
    try { document.execCommand("undo"); } catch (_) {}
    if (sheet.innerHTML !== before) {
      if (typeof editVerTimer !== "undefined") clearTimeout(editVerTimer);
      if (typeof versions !== "undefined" && typeof verPtr !== "undefined") {
        const afterHtml = sheet.innerHTML;
        for (let i = verPtr - 1; i >= 0; i--) {
          if (versions[i].html === afterHtml) { verPtr = i; voltaMotor(versions[i]); break; }
        }
      }
      if (typeof scheduleCaseSave === "function") scheduleCaseSave();
      return true;
    }
    if (typeof undoVersion === "function") {
      undoVersion();
      return true;
    }
    return false;
  };
  if (fmtBar) {
    const undoBarBtn = button("", () => ui.voltarEdicao(), {
      id: "v2UndoBtn",
      class: "v2-undo-btn",
      title: "Voltar para a última edição (Ctrl+Z)",
      "aria-label": "Voltar para a última edição (Ctrl+Z)"
    });
    const svgNS = "http://www.w3.org/2000/svg";
    const ico = document.createElementNS(svgNS, "svg");
    ico.setAttribute("viewBox", "0 0 16 16");
    ico.setAttribute("aria-hidden", "true");
    for (const d of ["M5.5 3.5 2.5 6.5l3 3", "M2.5 6.5h7a4 4 0 0 1 0 8h-2"]) {
      const p = document.createElementNS(svgNS, "path");
      p.setAttribute("d", d);
      ico.append(p);
    }
    undoBarBtn.append(ico, el("span", {}, "Voltar"));
    undoBarBtn.addEventListener("mousedown", e => e.preventDefault());
    fmtBar.append(el("span", { class: "fmt-sep", "aria-hidden": "true" }), undoBarBtn);
  }
  window.addEventListener("keydown", e => {
    if (typeof capturing !== "undefined" && capturing) return;
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
    if (e.code !== "KeyZ" && String(e.key || "").toLowerCase() !== "z") return;
    if (document.querySelector("dialog[open], .modal:not([hidden])")) return;
    const a = document.activeElement;
    if (a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.tagName === "SELECT" || (a.isContentEditable && a !== sheet && !sheet.contains(a)))) return;
    e.preventDefault();
    e.stopPropagation();
    ui.voltarEdicao();
  }, true);
  move("laudoBox", center);
  const right = ui.right = el("aside", { id: "v2Right", "aria-label": "Ferramentas do laudo" });
  const rnav = el("nav", { id: "rightTabs", role: "tablist", "aria-label": "Ferramentas" });
  ui.panels = {};   // o checklist entra aqui pelo 149-v2-checklist.js
  right.append(button("≡", () => ui.toggleRight(), { id: "rightToggle", "aria-label": "Fixar ou recolher ferramentas", title: "Ferramentas · Ctrl ]", "aria-expanded": "true" }), rnav);
  const footer = el("footer", { id: "v2Footer" });
  const sideActions = matchMedia("(min-width:768px)");
  const placeActions = () => {
    if (sideActions.matches && !mobile.matches) right.append(footerActions);
    else $("laudoBox").after(footerActions);
  };
  sideActions.addEventListener("change", placeActions);
  mobile.addEventListener("change", placeActions);
  placeActions();
  const settings = $("setModal");
  settings.classList.add("v2-settings");
  settings.setAttribute("role", "dialog");
  settings.setAttribute("aria-modal", "true");
  const calcBody = settings.querySelector(".calc-body");
  const origNodes = [...calcBody.children];
  // Agrupa os blocos fixos de src/index.html sem alterar IDs nem listeners.
  const origBlocks = [];
  for (const node of origNodes) {
    if (node.matches("span.label") || node.querySelector?.("#keyList") || !origBlocks.length) origBlocks.push([node]);
    else origBlocks[origBlocks.length - 1].push(node);
  }
  const blockBy = sel => origBlocks.find(b => b.some(n => n.matches?.(sel) || n.querySelector?.(sel))) || [];
  const makeIcon = path => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "v2-set-ico");
    const p = document.createElementNS(svg.namespaceURI, "path");
    p.setAttribute("d", path);
    svg.append(p);
    return svg;
  };
  const setTabsDef = [
    ["aparencia", "Aparência e tela", "Tamanho da folha, layout dos painéis e formatação padrão.", "M12 3a9 9 0 1 0 0 18V3zm0 0a9 9 0 0 1 0 18"],
    ["ferramentas", "Ferramentas", "Estilo do laudo, dicionário das máscaras e Corretor.", "M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-3-3z"],
    ["dados", "Dados", "Sincronia com a nuvem e cópia de segurança.", "M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zm0 0v5c0 1.7 3.6 3 8 3s8-1.3 8-3V7m-16 5v5c0 1.7 3.6 3 8 3s8-1.3 8-3v-5"],
    ["atalhos", "Atalhos", "Atalhos de teclado e teclas do rodapé.", "M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zm4 3h2m3 0h2m3 0h1M7 14h10"]
  ];
  const setShell = el("div", { class: "v2-set-shell" });
  const setNav = el("nav", { class: "v2-set-nav", role: "tablist", "aria-label": "Seções de configurações" });
  const setContent = el("div", { class: "v2-set-content" });
  const setTabs = {}, setPanes = {};
  for (const [id, title, subtitle, iconPath] of setTabsDef) {
    const tabBtn = el("button", { type: "button", class: "v2-set-tab", role: "tab", id: "setTab-" + id, "aria-controls": "setPane-" + id, "aria-selected": "false", "data-aba": id });
    tabBtn.append(makeIcon(iconPath), el("span", {}, title));
    tabBtn.onclick = () => ui.settingsTab(id);
    setNav.append(tabBtn);
    setTabs[id] = tabBtn;
    const pane = el("section", { class: "v2-set-pane", role: "tabpanel", id: "setPane-" + id, "aria-labelledby": tabBtn.id, "data-aba": id, hidden: "" });
    const head = el("div", { class: "v2-set-pane-head" });
    head.append(el("h3", {}, title), el("p", { class: "v2-set-pane-sub" }, subtitle));
    pane.append(head);
    setContent.append(pane);
    setPanes[id] = pane;
  }
  setNav.addEventListener("keydown", e => {
    const keys = setTabsDef.map(t => t[0]);
    const idx = keys.indexOf(e.target?.dataset?.aba);
    if (idx < 0) return;
    if (["ArrowDown", "ArrowRight"].includes(e.key)) { e.preventDefault(); const next = keys[(idx + 1) % keys.length]; ui.settingsTab(next); setTabs[next].focus(); }
    else if (["ArrowUp", "ArrowLeft"].includes(e.key)) { e.preventDefault(); const prev = keys[(idx - 1 + keys.length) % keys.length]; ui.settingsTab(prev); setTabs[prev].focus(); }
  });
  setShell.append(setNav, setContent);
  const settingsExtras = el("div", { class: "v2-settings-extras", hidden: "" });
  calcBody.replaceChildren(setShell, settingsExtras);

  const makeCard = (nodes = [], extraClass = "") => {
    const card = el("section", { class: extraClass ? "v2-set-card " + extraClass : "v2-set-card" });
    card.append(...nodes);
    return card;
  };
  const makeToggle = (label, titleText, descText) => {
    if (!label || label.classList.contains("v2-toggle")) return label;
    const input = label.querySelector('input[type="checkbox"]');
    if (!input) return label;
    input.classList.add("v2-switch");
    const existingSpan = label.querySelector("span");
    const copy = el("span", { class: "v2-toggle-copy" });
    if (titleText === null && existingSpan) {
      existingSpan.classList.add("v2-toggle-title");
      copy.append(existingSpan);
    } else {
      copy.append(el("span", { class: "v2-toggle-title" }, titleText || label.textContent.trim()));
    }
    if (descText) copy.append(el("span", { class: "v2-toggle-desc" }, descText));
    label.classList.remove("chk-line");
    label.classList.add("v2-toggle");
    label.replaceChildren(copy, input);
    return label;
  };

  // Aba Aparência e tela
  const apBlock = blockBy("#setZoom");
  const apCard = makeCard(apBlock);
  const apQuick = el("div", { class: "v2-set-actions" });
  apQuick.append(
    button("Noite", () => ui.night(), { id: "nightToggle", "aria-pressed": "false" }),
    button("Compacto · Ctrl ⇧ L", () => ui.compact())
  );
  const apTitle = apCard.querySelector(".label");
  if (apTitle) apTitle.after(apQuick); else apCard.prepend(apQuick);
  makeToggle(apCard.querySelector("#setFoco")?.closest("label"), "Modo foco", "Só a folha do laudo, em tela cheia (volte aqui ou use o atalho para sair).");
  const layoutCard = makeCard(blockBy("#setLayout"));
  const fmtCard = makeCard(blockBy("#setFont"));
  setPanes.aparencia.append(apCard, layoutCard, fmtCard);

  // Aba Dados
  const sincCard = makeCard([el("span", { class: "label" }, "Sincronia com a nuvem"), el("div", { class: "v2-set-actions" })]);
  sincCard.lastChild.append(button("Abrir sincronia", () => { ui.settings(false); sinc.click(); }));
  setPanes.dados.append(sincCard, makeCard(blockBy("#bkDown")));

  // Aba Atalhos
  const keyCard = makeCard(blockBy("#keyList"));
  const keyQuick = el("div", { class: "v2-set-actions" });
  keyQuick.append(button("Buscar tudo · Ctrl K", () => { ui.settings(false); ui.openPalette(); }));
  keyCard.append(keyQuick);
  setPanes.atalhos.append(keyCard);

  // Nós da casca antiga que os módulos ainda consultam: continuam no documento, sem aparecer.
  const hosts = el("div", { id: "legacyHosts", hidden: "" });
  hosts.append($("laudoCol").querySelector(".col-head"), $("paneLaudo"), $("grid"), $("sideRail")); document.body.append(hosts);

  ui.addSetting = (node, aba) => { node.classList.add("v2-set-card"); setPanes[aba].append(node); };

  let activeSetTab = "aparencia";
  ui.settingsTab = id => {
    const next = setPanes[id] ? id : "aparencia";
    activeSetTab = next;
    for (const [k, btn] of Object.entries(setTabs)) btn.setAttribute("aria-selected", String(k === next));
    for (const [k, pane] of Object.entries(setPanes)) pane.hidden = k !== next;
    setContent.scrollTop = 0;
    try { store.set("sin.v2.v2SettingsTab", next); } catch (_) {}
  };
  let savedTab = "aparencia";
  try { const t = store.get("sin.v2.v2SettingsTab"); if (t && setPanes[t]) savedTab = t; } catch (_) {}
  ui.settingsTab(savedTab);

  app.replaceChildren(top, left, center, right, footer);
  const footerSize = new ResizeObserver(() => {
    const height = Math.ceil(footer.getBoundingClientRect().height) + "px";
    app.style.setProperty("--v2-footer-height", height);
  });
  footerSize.observe(footer);
  ui.settings = on => {
    settings.hidden = !on;
    app.classList.toggle("settings-open", on);
    if (on) { ui.settingsTab(activeSetTab); renderKeys(); $("setTitle").focus(); }
    else focusSheet();
    ui.updateOutline?.();
  };
  // Impede que o listener legado de 50-interface.js feche ao arrastar de dentro para o fundo.
  let setBackdropDown = false;
  settings.addEventListener("mousedown", e => { setBackdropDown = e.button === 0 && e.target === settings; }, true);
  settings.addEventListener("click", e => { if (e.target === settings && !setBackdropDown) e.stopImmediatePropagation(); setBackdropDown = false; }, true);
  (ui.bindBackdropClose || window.bindBackdropClose)?.(settings, () => ui.settings(false));
  $("setTitle").tabIndex = -1; 
  const oldOpen = openModal, oldClose = closeModal;
  openModal = id => id === "setModal" ? ui.settings(true) : oldOpen(id);
  closeModal = id => id === "setModal" ? ui.settings(false) : oldClose(id);
  let leftPinned = store.get("sin.v2.v2LeftMini") !== "1" && !mobile.matches;
  let leftPeekTimer = null;
  const showLeft = open => {
    const antes = leftToggle.getBoundingClientRect();
    left.style.top = left.style.left = "";
    if (leftPinned) {
      app.classList.toggle("left-mini", !open);
      app.classList.remove("left-peek");
    } else {
      app.classList.add("left-mini");
      app.classList.toggle("left-peek", !!open);
    }
    leftToggle.setAttribute("aria-expanded", String(open));
    leftToggle.setAttribute("aria-pressed", String(leftPinned));
    leftToggle.title = leftPinned ? "Desafixar máscaras · Ctrl+E" : "Fixar máscaras · Ctrl+E";
    // A gaveta flutuante abre para o lado, com o botão parado no mesmo lugar.
    if (app.classList.contains("left-peek") && antes.width && !mobile.matches && !narrow.matches) {
      const depois = leftToggle.getBoundingClientRect(), cs = getComputedStyle(left);
      left.style.top = (parseFloat(cs.top) + antes.top - depois.top) + "px";
      left.style.left = (parseFloat(cs.left) + antes.left - depois.left) + "px";
    }
  };
  const setLeftPinned = pinned => {
    clearTimeout(leftPeekTimer);
    leftPinned = pinned;
    app.classList.remove("left-peek");
    store.set("sin.v2.v2LeftMini", pinned ? "0" : "1");
    $("setCollapse").value = pinned ? "0" : "1";
    showLeft(pinned);
  };
  ui.toggleLeft = () => setLeftPinned(!leftPinned);
  leftToggle.addEventListener("mouseenter", () => { if (!mobile.matches) { clearTimeout(leftPeekTimer); showLeft(true); } });
  left.addEventListener("mouseenter", () => clearTimeout(leftPeekTimer));
  left.addEventListener("mouseleave", () => {
    clearTimeout(leftPeekTimer);
    if (!leftPinned) showLeft(false);
  });
  let rightPinned = store.get("sin.v2.v2RightMini") !== "1" && !mobile.matches;
  let rightPeekTimer = null;
  const rightToggle = $("rightToggle");
  const showRight = open => {
    if (rightPinned) {
      app.classList.toggle("right-mini", !open);
      app.classList.remove("right-peek");
    } else {
      app.classList.add("right-mini");
      app.classList.toggle("right-peek", !!open);
    }
    rightToggle.setAttribute("aria-expanded", String(open));
    rightToggle.setAttribute("aria-pressed", String(rightPinned));
    rightToggle.title = rightPinned ? "Desafixar ferramentas · Ctrl ]" : "Fixar ferramentas · Ctrl ]";
  };
  const setRightPinned = pinned => {
    clearTimeout(rightPeekTimer); rightPinned = pinned;
    app.classList.remove("right-peek");
    store.set("sin.v2.v2RightMini", pinned ? "0" : "1"); showRight(pinned);
  };
  ui.toggleRight = () => setRightPinned(!rightPinned);
  rightToggle.addEventListener("mouseenter", () => { if (!mobile.matches) { clearTimeout(rightPeekTimer); showRight(true); } });
  right.addEventListener("mouseenter", () => clearTimeout(rightPeekTimer));
  right.addEventListener("mouseleave", () => {
    clearTimeout(rightPeekTimer);
    if (!rightPinned) showRight(false);
  });
  ui.compact = () => { app.classList.toggle("compact"); ui.settings(false); ui.positionPalette?.(); };
  ui.night = () => { const night = document.body.classList.toggle("sepia-night"); store.set("sin.v2.v2Night", night ? "1" : "0"); $("nightToggle").textContent = night ? "Dia" : "Noite"; $("nightToggle").setAttribute("aria-pressed", String(night)); $("themeButton").textContent = night ? "☀" : "☾"; };
  actions.append(button("☾", () => ui.night(), { id: "themeButton", title: "Alternar dia/noite", "aria-label": "Alternar dia/noite" }));
  if (store.get("sin.v2.v2Night") === "1") ui.night();
  showLeft(leftPinned);
  showRight(rightPinned);
  // No celular os botões ficam no topo, acessíveis mesmo com as gavetas fechadas.
  const placeDrawers = () => {
    clearTimeout(leftPeekTimer); clearTimeout(rightPeekTimer);
    app.classList.toggle("mobile-device", mobile.matches);
    app.classList.toggle("desktop-narrow", narrow.matches && !mobile.matches);
    if (narrow.matches) {
      top.prepend(leftToggle); top.append(rightToggle);
      leftPinned = rightPinned = false;
    } else {
      leftHead.prepend(leftToggle); right.prepend(rightToggle);
      leftPinned = store.get("sin.v2.v2LeftMini") !== "1";
      rightPinned = store.get("sin.v2.v2RightMini") !== "1";
    }
    showLeft(leftPinned); showRight(rightPinned);
  };
  mobile.addEventListener("change", placeDrawers);
  narrow.addEventListener("change", placeDrawers);
  placeDrawers();
  $("maskSearch").oninput = () => {
    const q = $("maskSearch").value.trim(), achou = q && new Set(buscarMascaras(q).map(x => x.id));
    document.querySelectorAll("#exams .exam").forEach(b => b.hidden = !!q && !achou.has(b.dataset.id));
    // Com busca, os grupos abrem sozinhos e somem os que não têm resultado.
    $("exams").classList.toggle("buscando", !!q);
    document.querySelectorAll("#exams .exam-bloco").forEach(g => g.hidden = !!q && !g.querySelector(".exam:not([hidden])"));
    document.querySelectorAll("#exams .exam-sub-bloco").forEach(g => g.hidden = !!q && !g.querySelector(".exam:not([hidden])"));
  };
  // Enter abre a máscara mais provável da busca; Esc limpa.
  $("maskSearch").addEventListener("keydown", e => {
    const q = $("maskSearch").value.trim();
    if (e.key === "Enter" && q){ e.preventDefault(); const ex = buscarMascaras(q)[0]; if (ex) selectExam(ex.id, true); }
    else if (e.key === "Escape" && q){ e.preventDefault(); e.stopPropagation(); $("maskSearch").value = ""; $("maskSearch").oninput(); }
  });
  // Painel flutuante grande: glossário amplo de máscaras organizado por grupo e órgão.
  let glossDlg = null, glossGrupo = "";
  function renderMaskGlossary(q = ""){
    if (!glossDlg) return;
    const body = glossDlg.querySelector(".mask-gloss-body"), tabs = glossDlg.querySelector(".mask-gloss-tabs"), count = glossDlg.querySelector(".mask-gloss-count");
    const grupos = [...new Set(EXAMS.map(x => x.grupo))].sort((a, b) => groupRank(a) - groupRank(b) || a.localeCompare(b));
    tabs.replaceChildren();
    const mkTab = (rotulo, val) => {
      const b = button(rotulo, () => { glossGrupo = val; renderMaskGlossary(glossDlg.querySelector("#maskGlossSearch").value); }, { class: "mask-gloss-tab" + (glossGrupo === val ? " on" : "") });
      tabs.append(b);
    };
    mkTab("Todos", "");
    for (const g of grupos) mkTab(g, g);
    const origF = store.get("sin.v2.origem") || "";
    if (typeof ORIGENS !== "undefined"){
      const sep = el("span", { class: "mask-gloss-sep", "aria-hidden": "true" }); tabs.append(sep);
      for (const [k, rot] of [["", "Todas as fontes"], ...ORIGENS]){
        const n = k ? EXAMS.filter(x => x.origem && x.origem.tags.includes(k)).length : EXAMS.length;
        if (k && !n) continue;
        tabs.append(button(`${rot} ${n}`, () => { store.set("sin.v2.origem", origF === k ? "" : k); renderMaskGlossary(glossDlg.querySelector("#maskGlossSearch").value); renderExams(); }, { class: "orig-chip" + (k ? " orig-" + k : "") + (origF === k ? " on" : ""), "aria-pressed": String(origF === k) }));
      }
    }
    const achou0 = q.trim() ? buscarMascaras(q.trim()) : EXAMS;
    const achou = origF ? achou0.filter(x => x.origem && x.origem.tags.includes(origF)) : achou0;
    const filtradas = glossGrupo ? achou.filter(x => x.grupo === glossGrupo) : achou;
    count.textContent = `${filtradas.length} ${filtradas.length === 1 ? "máscara" : "máscaras"}`;
    body.replaceChildren();
    if (!filtradas.length){ body.append(el("p", { class: "hint" }, "Nenhuma máscara encontrada.")); return; }
    const gVisiveis = q.trim() ? [...new Set(filtradas.map(x => x.grupo))] : grupos.filter(g => !glossGrupo || g === glossGrupo);
    for (const g of gVisiveis){
      const lista = filtradas.filter(x => x.grupo === g);
      if (!lista.length) continue;
      const sec = el("section", { class: "mask-gloss-sec" });
      sec.append(el("h3", { class: "mask-gloss-gtitle" }, `${g} (${lista.length})`));
      const grid = el("div", { class: "mask-gloss-grid" });
      const subgrupos = !q.trim() && typeof organizaExamesPorOrgao === "function" ? organizaExamesPorOrgao(achou.filter(x => x.grupo === g)) : null;
      if (subgrupos){
        for (const [org, orgLista] of subgrupos){
          const card = el("div", { class: "mask-gloss-card" });
          card.append(el("h4", {}, `${org} · ${orgLista.length}`));
          const ul = el("div", { class: "mask-gloss-items" });
          for (const ex of orgLista){
            const b = button(typeof shortNameNoOrgao === "function" ? shortNameNoOrgao(ex, org) : shortName(ex), () => { selectExam(ex.id, true); glossDlg.close(); }, { class: "mask-gloss-item" + (current && current.id === ex.id ? " on" : ""), title: fullName(ex) + (ex.origem ? " · " + ex.origem.dica : "") });
            if (typeof pillsOrigem === "function") b.append(pillsOrigem(ex));
            ul.append(b);
          }
          card.append(ul); grid.append(card);
        }
      } else {
        const card = el("div", { class: "mask-gloss-card mask-gloss-wide" });
        const ul = el("div", { class: "mask-gloss-items" });
        for (const ex of lista){
          const b = button(shortName(ex), () => { selectExam(ex.id, true); glossDlg.close(); }, { class: "mask-gloss-item" + (current && current.id === ex.id ? " on" : ""), title: fullName(ex) + (ex.origem ? " · " + ex.origem.dica : "") });
          if (typeof pillsOrigem === "function") b.append(pillsOrigem(ex));
          ul.append(b);
        }
        card.append(ul); grid.append(card);
      }
      sec.append(grid); body.append(sec);
    }
  }
  ui.openMaskGlossary = () => {
    if (!glossDlg){
      glossDlg = el("dialog", { id: "maskGlossDialog", class: "mask-gloss-dialog", "aria-labelledby": "maskGlossTitle" });
      const head = el("div", { class: "mask-gloss-head" });
      const titleWrap = el("div", {}); titleWrap.append(el("h2", { id: "maskGlossTitle" }, "Glossário de Máscaras"), el("span", { class: "mask-gloss-count" }));   // ui.el não aceita filhos: o título virava "[object…]" e o painel quebrava
      const searchInp = el("input", { id: "maskGlossSearch", type: "search", placeholder: "Buscar máscara ou órgão…", "aria-label": "Buscar no glossário de máscaras" });
      const closeBtn = button("Fechar", () => glossDlg.close(), { class: "mask-gloss-close" });
      head.append(titleWrap, searchInp, closeBtn);
      const tabs = el("div", { class: "mask-gloss-tabs" });
      const body = el("div", { class: "mask-gloss-body" });
      glossDlg.append(head, tabs, body);
      searchInp.addEventListener("input", () => renderMaskGlossary(searchInp.value));
      glossDlg.addEventListener("keydown", e => {
        if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); glossDlg.close(); }
      });
      if (typeof bindBackdropClose === "function") bindBackdropClose(glossDlg, () => glossDlg.close());
      document.body.append(glossDlg);
    }
    const inp = glossDlg.querySelector("#maskGlossSearch");
    inp.value = $("maskSearch").value || "";
    renderMaskGlossary(inp.value);
    if (!glossDlg.open) glossDlg.showModal();
    inp.focus();
  };
  const render = renderExams;
  renderExams = () => { render(); $("maskSearch").oninput(); };
  // Os atalhos antigos passam a usar as disposições da casca.
  setCollapsed = on => setLeftPinned(!on);
  $("setCollapse").onchange = () => setCollapsed($("setCollapse").value === "1");
  setFoco = on => { app.classList.toggle("focus-mode", on); $("setFoco").checked = on; document.body.classList.toggle("foco", on); store.set("sin.v2.foco", on ? "1" : "0"); };
  ui.setScreenSize = delta => { const size = Math.max(8, Math.min(24, +(store.get("sin.v2.v2SheetSize") || 12) + delta)); store.set("sin.v2.v2SheetSize", String(size)); sheet.style.setProperty("--screen-size", size + "pt"); };
  ui.setScreenSize(0);
  // Ajustes antigos continuam operantes, agora sobre as regiões da casca.
  const originalLayout = applyLayout;
  applyLayout = () => {
    originalLayout();
    const lw = +store.get("sin.v2.leftW");
    app.style.setProperty("--v2-left-width", (lw >= 180 ? lw : layout.side) + "px");
    app.classList.toggle("compact", layout.mode === "side");
  };
  $("setZoom").oninput = () => {
    const z = +$("setZoom").value; store.set("sin.v2.zoom", String(z));
    store.set("sin.v2.v2SheetSize", String(12 * z / 100)); ui.setScreenSize(0); $("zoomVal").textContent = z + "%";
  };
  const originalBox = applyBox;
  applyBox = id => { originalBox(id); if (id === "laudoBox") sheet.style.minHeight = boxH[id] ? boxH[id] + "px" : "740px"; };
  $("layoutReset").onclick = () => { layout = { ...LAYOUT_DEF, side:240 }; store.set("sin.v2.leftW", ""); store.set("sin.v2.rightW", ""); app.style.removeProperty("--v2-right-width"); saveLayout(); applyLayout(); setCollapsed(false); if (app.classList.contains("right-mini")) ui.toggleRight(); };
  ui.updateOutline = () => {
    const s = getSelection();
    if (s.rangeCount && sheet.contains(s.anchorNode)) sheetRange = s.getRangeAt(0).cloneRange();
    ui.positionPalette?.();
  };
  document.addEventListener("selectionchange", ui.updateOutline);
  center.addEventListener("scroll", ui.updateOutline, { passive: true });
  window.addEventListener("resize", ui.updateOutline);
})();

/* Abas: diário síncrono local + casos e lista de IDs no IndexedDB. */
(() => {
  "use strict";
  const ui = window.tutuV2, KEY = "sin.v2.sessao";
  let tabs = [], active = "", restoring = true, writes = Promise.resolve(), revision = 0, copying = false, listWritten = false;
  const oldCopy = doCopy;
  doCopy = async () => { if (copying) return; copying = true; try { return await oldCopy(); } finally { copying = false; } };
  const clone = value => structuredClone(value);
  // Texto fixo: só reescreve se mudou (sem piscar enquanto ela digita).
  // "salvo agora" saiu (o "sincronizado" diz o mesmo); só aparece se der falha
  const setSave = text => { const n = $("saveState"); if (n.textContent !== text) n.textContent = text; n.hidden = text === "salvo agora"; };
  const stamp = () => new Date().toISOString();
  const newId = () => dayKey() + "-" + crypto.randomUUID();
  const caret = () => {
    const selection = getSelection();
    const r = selection.rangeCount && sheet.contains(selection.anchorNode) ? selection.getRangeAt(0) : sheetRange;
    if (!r || !sheet.contains(r.startContainer) || !sheet.contains(r.endContainer)) return null;
    return [offsetOf(sheet, r.startContainer, r.startOffset), offsetOf(sheet, r.endContainer, r.endOffset)];
  };
  function capture() {
    return { id: active || caseId || newId(), examId: current.id, exam: clone(current),
      html: sheet.innerHTML, modelSig, versions: clone(versions), verPtr, copied: caseCopied, started: caseStart || stamp(), updated: stamp(),
      edited: (sheetHasContent() && !modelIntact() && !/^\s*[#*][^\n]{0,40}$/.test(sheet.textContent)) || caseCopied,   // máscara intacta, folha vazia ou só a busca "#" ou "*" = não entra no histórico
      caret: caret(), scroll: ui.center.scrollTop, status: $("status").textContent,
      motor: motorDoCaso() };   // estado do checklist deste caso
  }
  function captureActive() {
    const item = capture(), i = tabs.findIndex(t => t.id === item.id);
    if (i < 0) tabs.push(item); else tabs[i] = item;
    return item;
  }
  function session() { return { version: 2, active, tabs }; }
  function journal() {
    if (ui.semGravar) return true;   // "sair e apagar": nada volta a ser escrito antes de recarregar
    try { localStorage.setItem(KEY, JSON.stringify(session())); return true; }
    catch (_) {   // sem espaço: o diário guarda só as últimas versões de cada aba (o banco tem todas)
      try { const s = session(); localStorage.setItem(KEY, JSON.stringify({ ...s, tabs: s.tabs.map(t => ({ ...t, versions: (t.versions || []).slice(Math.max(0, t.verPtr - 2), t.verPtr + 1), verPtr: Math.min(t.verPtr, 2) })) })); return true; }
      catch (_) { setSave("falha no salvamento local"); return false; }
    }
  }
  // Só os 4 exames editados mais recentes ficam nas abas (+ a ativa); os outros ficam no botão Histórico.
  function prune() {
    const kept = TutuV2Core.keepTabs(tabs, active);
    if (kept.length === tabs.length) return false;
    tabs = kept; return true;
  }
  const docDoCaso = (item, plain) => ({
    dia: dayKey(new Date(item.started)), inicio: item.started, atualizado: item.updated,
    hora: new Date(item.started).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
    exame: fullName(item.exam), exameId: item.examId, laudo: plain, laudoHtml: item.html,
    versoes: item.versions, copiado: item.copied, v2: item
  });
  ui.docDoCaso = docDoCaso;
  function persist() {
    if (restoring || !active || ui.semGravar) return writes;
    const item = captureActive(); const pruned = prune(), localOK = journal(), rev = ++revision;
    if (pruned) renderTabs();
    const list = { version: 2, active, ids: tabs.map(t => t.id) };
    // Captura antes de enfileirar: uma troca de aba não pode mudar o destino da escrita.
    const plain = laudoTagged(), anyEdited = tabs.some(t => t.edited);
    writes = writes.catch(() => {}).then(async () => {
      if (item.edited) await db.doc("casos/" + item.id).set(docDoCaso(item, plain));
      // Sessão sem nenhum exame editado não deixa rastro no banco (a menos que já haja uma lista a atualizar).
      if (list.ids.length && (anyEdited || listWritten)) { await db.doc("abas/estado-v2").set(list); listWritten = true; }
      if (rev === revision) setSave("salvo agora");
    }).catch(() => { if (rev === revision) setSave(localOK ? "salvo localmente · banco indisponível" : "falha ao salvar"); });
    return writes;
  }
  saveCaseNow = persist;
  scheduleCaseSave = () => { if (!restoring) persist(); };
  function canSwitch() {
    if (copying) { setStatus("Aguarde a cópia terminar antes de trocar de caso."); return false; }
    return true;
  }
  function renderTabs() {
    const nav = $("caseTabs"); nav.replaceChildren();
    for (const t of tabs) {
      const b = ui.button("", () => ui.switchTab(t.id), { role: "tab", "data-case": t.id,
        "aria-selected": String(t.id === active), "aria-controls": "v2Center", title: fullName(t.exam || { name: t.examId }) + " · Ctrl+Tab", tabindex: t.id === active ? "0" : "-1" });
      // × discreto tira a aba da fileira; o laudo editado continua no Histórico.
      const x = ui.el("small", { class: "case-close", role: "button", "aria-label": "Fechar esta aba", title: "Fechar aba (continua no Histórico)" }, "×");
      x.addEventListener("click", e => { e.stopPropagation(); e.preventDefault(); ui.closeTab(t.id); });
      b.append(ui.el("span", {}, shortName(t.exam || { name: t.examId })), x);
      nav.append(b);
    }
    nav.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  ui.renderTabs = renderTabs;
  function load(t, focus = true) {
    restoring = true;
    clearTimeout(editVerTimer); closePop();
    active = t.id; caseId = t.id; caseStart = t.started || stamp(); caseCopied = !!t.copied;
    current = EXAMS.find(e => e.id === t.examId) || t.exam;
    casoNovoNoMotor(protoDe(current));
    usaMotor(t.motor);
    poeHtml(sheet, t.html);
    if (!t.motor) lembraEscritas();
    modelSig = t.modelSig || ""; versions = clone(t.versions || []); verPtr = t.verPtr ?? versions.length - 1;
    sheetRange = null; getSelection().removeAllRanges();
    store.set("sin.caseId", caseId);
    $("verCount").textContent = versions.length ? "(" + versions.length + ")" : "";
    renderExams();
    setStatus(t.status || (t.examId ? "Caso recuperado." : "Novo caso em branco."));
    if (t.caret) sheetRange = rangeFromOffsets(sheet, t.caret[0], t.caret[1]);
    ui.settings(false); if (focus) focusSheet();
    ui.center.scrollTop = t.scroll || 0;
    restoring = false; renderTabs(); ui.updateOutline(); desenhaPainel();
  }
  ui.switchTab = id => {
    if (!active || id === active) { ui.settings(false); return; }
    const target = tabs.find(t => t.id === id);
    if (!target || !canSwitch()) return;
    ui.closePalette?.(); persist(); load(target); persist();
  };
  ui.cycleTabs = delta => { const index = tabs.findIndex(t => t.id === active); if (tabs.length) ui.switchTab(tabs[(index + delta + tabs.length) % tabs.length].id); };
  const FREQ_KEY = "sin.v2.frequencia";
  const readExamFreq = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(FREQ_KEY) || "{}");
      return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    } catch (_) { return {}; }
  };
  const recordExamUse = examId => {
    if (!EXAMS.some(e => e.id === examId)) return;
    try {
      const map = readExamFreq();
      map[examId] = (Number(map[examId]) || 0) + 1;
      localStorage.setItem(FREQ_KEY, JSON.stringify(map));
    } catch (_) {}
  };
  ui.recordExamUse = recordExamUse;
  ui.frequentExams = (limit = 7) => {
    const map = readExamFreq();
    const recentIds = new Map();
    [...tabs].reverse().forEach((t, idx) => {
      if (t.examId && !recentIds.has(t.examId)) recentIds.set(t.examId, tabs.length - idx);
    });
    return EXAMS.map((ex, idx) => ({
      ex,
      idx,
      count: Number(map[ex.id]) || 0,
      recent: recentIds.get(ex.id) || 0
    }))
      .sort((a, b) => (b.count - a.count) || (b.recent - a.recent) || (a.idx - b.idx))
      .slice(0, limit)
      .map(({ ex, count }) => ({ ex, count }));
  };
  ui.newTab = (examId = null) => {
    if (restoring || !canSwitch()) return;
    if (!examId) {
      persist();
      const t = { id: newId(), examId: "", exam: { id: "", name: "Em branco" }, html: `<p style="${PSTYLE}"><br></p>`, started: stamp(), versions: [] };
      tabs.push(t); load(t); modelSig = ""; persist();
      return;
    }
    const ex = EXAMS.find(e => e.id === examId); if (!ex) return;
    recordExamUse(ex.id);
    persist();
    const t = { id: newId(), examId: ex.id, exam: clone(ex), html: modelSheetHtml(ex), started: stamp(), versions: [] };
    tabs.push(t); load(t); modelSig = laudoTagged(); pushVersion("Modelo"); persist();
  };
  ui.closeCurrent = () => {
    if (!canSwitch()) return;
    persist(); const index = tabs.findIndex(t => t.id === active); tabs.splice(index, 1);
    if (!tabs.length) { const ex = current; tabs.push({ id: newId(), examId: ex.id, exam: clone(ex), html: modelSheetHtml(ex), started: stamp(), versions: [] }); }
    load(tabs[Math.min(index, tabs.length - 1)]); persist();
  };
  ui.closeTab = id => {
    if (id === active) return ui.closeCurrent();
    const i = tabs.findIndex(t => t.id === id); if (i < 0 || !canSwitch()) return;
    tabs.splice(i, 1); renderTabs(); persist();
  };
  selectExam = (id, focus) => {
    if (restoring) return;
    recordExamUse(id);
    if (id === current.id) { if (focus) focusSheet(); return; }
    ui.newTab(id);
  };
  ui.openCase = item => {
    if (!canSwitch()) return;
    const id = item.legado ? newId() : item.id;
    if (tabs.some(t => t.id === id)) { ui.switchTab(id); closeModal("histModal"); return; }
    persist();
    const v1 = item.legado && casoDaV1(item.v1);
    const t = item.v2 ? { edited: true, ...item.v2 } : v1 ? { id, edited: true, examId: v1.examId, exam: v1.exam, html: v1.html, motor: v1.motor, versions: v1.versions, started: stamp(), copied: false, status: AVISO_V1(v1) } : { id, edited: true, examId: item.exameId, exam: EXAMS.find(e => e.id === item.exameId) || { id: "", name: item.exame || "Laudo" },
      html: item.laudoHtml || "", versions: [], started: stamp(), copied: !!item.copiado };
    tabs.push(t); load(t); persist(); closeModal("histModal");
  };
  $("histOpen").onclick = () => { if (histSel) ui.openCase(histSel); };
  // Observa também alterações programáticas (lacunas, versões, máscaras).
  let pending = false;
  new MutationObserver(() => {
    if (restoring || pending) return;
    pending = true; queueMicrotask(() => { pending = false; persist(); ui.updateOutline(); });
  }).observe(sheet, { childList: true, subtree: true, characterData: true });
  sheet.addEventListener("input", () => { if (!restoring) { captureActive(); journal(); } });
  const flush = () => { if (!restoring) { captureActive(); journal(); persist(); } };
  window.addEventListener("pagehide", flush);
  window.addEventListener("beforeunload", flush);
  document.addEventListener("visibilitychange", () => { if (document.hidden) flush(); });
  ui.activeId = () => active;
  ui.flush = persist;
  ui.caseState = () => clone(session());
  ui.ready = (async () => {
    await bancoPronto;
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (_) {}
    const index = await db.doc("abas/estado-v2").get();
    listWritten = index.exists;
    if (!TutuV2Core.validSession(saved)) {
      if (index.exists && Array.isArray(index.data().ids)) {
        const meta = index.data(), rows = await Promise.all(meta.ids.map(id => db.doc("casos/" + id).get()));
        const recovered = rows.filter(r => r.exists && r.data().v2).map(r => r.data().v2);
        saved = { version: 2, active: recovered.some(t => t.id === meta.active) ? meta.active : recovered[0]?.id, tabs: recovered };
      }
    }
    // abas abertas na v1 entram ao lado das daqui; se falhar, fica tudo como estava e a próxima abertura tenta de novo
    let velhas = null, falhou = false; try { velhas = await trazAbasDaV1(docDoCaso); } catch (_) { falhou = true; }
    if (velhas?.tabs.length) {
      const daqui = TutuV2Core.validSession(saved) ? saved.tabs : [], novas = velhas.tabs.filter(t => !daqui.some(x => x.id === t.id));
      saved = { version: 2, active: daqui.some(t => t.id === saved.active && t.edited) ? saved.active : velhas.active || velhas.tabs[0].id, tabs: [...daqui, ...novas] };
    }
    if (TutuV2Core.validSession(saved)) { tabs = saved.tabs.map(t => t.edited === undefined ? { ...t, edited: true } : t); load(tabs.find(t => t.id === saved.active)); await persist(); }
    // Sessão nova: só diário local; o banco recebe o caso na primeira edição (instalação nova fica vazia).
    else { active = caseId || newId(); caseId = active; caseStart = caseStart || stamp(); const ini = EXAMS.find(e => e.id === cfg.startMask); if (ini) { current = ini; loadModel(ini); renderExams(); } tabs = [capture()]; restoring = false; renderTabs(); journal(); }
    if (velhas) { await writes; await velhas.feito().catch(() => {}); }
    if (falhou) setStatus("Não consegui trazer as abas da versão anterior. Nada foi perdido: recarregue a página para tentar de novo.", "err");
    focusSheet(); ui.updateOutline(); ui.initialized = true;
  })().catch(error => { setSave("falha ao recuperar abas"); setStatus(error.message, "err"); throw error; });
})();

/* Paleta e atalhos editáveis. */
(() => {
  "use strict";
  const ui = window.tutuV2;
  ui.actions = {
    proximo: { label: "Próximo campo", run: () => nextField() },
    obrigatorios: { label: "Obrigatórios", run: () => ui.proximoObrigatorio() },
    conversar: { label: "Conversar IA", run: () => ui.conversa.alterna() },
    rascunho: { label: "Montar rascunho", run: () => ui.conversa.montar() },
    diagnostico: { label: "Sugerir diagnóstico", run: () => ui.conversa.diagnostico() },
    conferir: { label: "Conferir com o Gemini", run: () => ui.conversa.conferir() },
    corretor: { label: "Corretor", run: () => ui.openCorretor() },
    comparar: { label: "Comparar versões", run: () => ui.openCorretor(true) },
    copiar: { label: "Copiar", run: () => $("copiar").click() },
    novaAba: { label: "Nova aba", run: () => ui.newTab() },
    foco: { label: "Modo foco", run: () => setFoco(!document.body.classList.contains("foco")) },
    desfazer: { label: "Desfazer", run: () => ui.voltarEdicao() },
    mascaras: { label: "Máscaras", run: () => ui.toggleLeft() },
    compacto: { label: "Compacto", run: () => ui.compact() },
    checklistGrande: { label: "Checklist grande (Ctrl+Shift+Enter)", run: () => ui.checklistGrande?.() }
  };
  // Objeto único editável: rodapé e execução usam exatamente a mesma configuração.
  ui.shortcuts = { F2: "proximo", F4: "obrigatorios", F6: "conversar", F7: "novaAba", F8: "foco", F9: "desfazer", "Ctrl+Shift+L": "compacto", "Alt+R": "rascunho" };
  try {
    const saved = JSON.parse(store.get("sin.v2.v2Shortcuts") || "null") || {};
    for (const [k, a] of Object.entries(saved)) if (k in ui.shortcuts && ui.actions[a]) ui.shortcuts[k] = a;
  } catch (_) {}
  const foot = $("v2Footer");
  ui.renderShortcuts = () => {
    const shortcuts = ui.el("div", { class: "v2-shortcuts" });
    for (const [key, action] of Object.entries(ui.shortcuts)) {
      const b = ui.button("", () => ui.actions[action].run(), { title: ui.actions[action].label + " · " + key });
      b.append(ui.el("kbd", {}, key), ui.el("span", {}, ui.actions[action].label)); shortcuts.append(b);
    }
    foot.replaceChildren(shortcuts);   // os botões ficam no trilho
  };
  ui.renderShortcuts();
  const keyEditor = ui.el("div", { class: "v2-key-editor", "data-aba": "atalhos" });
  keyEditor.append(ui.el("h2", {}, "Teclas do rodapé"));
  for (const key of Object.keys(ui.shortcuts)) {
    const label = ui.el("label", {}, key), select = ui.el("select", { "aria-label": "Ação de " + key });
    for (const [action, entry] of Object.entries(ui.actions)) select.append(ui.el("option", { value: action }, entry.label));
    select.value = ui.shortcuts[key]; select.onchange = () => { ui.shortcuts[key] = select.value; store.set("sin.v2.v2Shortcuts", JSON.stringify(ui.shortcuts)); ui.renderShortcuts(); };
    label.append(select); keyEditor.append(label);
  }
  ui.addSetting(keyEditor, "atalhos");
  let paletteRange = null, previousFocus = null, results = [], selected = 0, history = [], paletteEpoch = 0;
  const pal = ui.el("section", { id: "commandPalette", role: "dialog", "aria-label": "Buscar máscaras e ações" }); pal.hidden = true;
  const input = ui.el("input", { id: "commandSearch", type: "search", role: "combobox", "aria-controls": "commandResults", "aria-expanded": "false", "aria-autocomplete": "list", "aria-label": "Buscar máscaras, calculadoras, ações e histórico", placeholder: "Máscara, cálculo, ação, histórico…", autocomplete: "off" });
  const list = ui.el("div", { id: "commandResults", role: "listbox" });
  pal.append(input, list, ui.el("small", {}, "↑ ↓ escolher · Enter ou Tab aceitar · Esc voltar")); document.body.append(pal);
  function restoreRange() {
    if (paletteRange && sheet.contains(paletteRange.startContainer)) { sheetRange = paletteRange.cloneRange(); focusSheet(); }
  }
  const close = () => { if (pal.hidden) return; pal.hidden = true; input.setAttribute("aria-expanded", "false"); paletteEpoch++; restoreRange(); if (!paletteRange && previousFocus?.isConnected) previousFocus.focus(); };
  ui.closePalette = close;
  ui.positionPalette = () => {
    if (pal.hidden) return;
    let rect;
    try { rect = paletteRange?.getBoundingClientRect(); } catch (_) {}
    if (!rect?.height) {
      const node = paletteRange?.startContainer;
      rect = (node?.nodeType === 1 ? node : node?.parentElement)?.getBoundingClientRect();
    }
    if (!rect?.height) { const paper = sheet.getBoundingClientRect(); rect = { left: paper.left, top: paper.top + 35, bottom: paper.top + 55 }; }
    // Referência sempre é a linha do cursor. Em viewport muito baixo, a lista rola.
    rect = { left: rect.left, top: Math.max(8, Math.min(innerHeight - 28, rect.top)), bottom: Math.max(28, Math.min(innerHeight - 8, rect.bottom)) };
    const p = TutuV2Core.placePalette(rect, innerWidth, innerHeight, 230);
    Object.assign(pal.style, { left: p.left + "px", top: p.top + "px", width: p.width + "px", maxHeight: p.height + "px" });
  };
  function catalog() {
    const items = [], add = (kind, label, run, search = "") => items.push({ kind, label, run, search });
    const shortcutOf = id => Object.entries(ui.shortcuts).filter(([, a]) => a === id).map(([k]) => k).join(", ");
    for (const [id, entry] of Object.entries(ui.actions)) {
      const sc = shortcutOf(id);
      add("Ação", entry.label + (sc ? " · " + sc : ""), entry.run, id + (sc ? " " + sc : ""));
    }
    add("Histórico", "Hoje / Histórico de laudos", () => openHistory());
    for (const row of history) add("Histórico", `${row.exame || "Laudo"} · ${row.dia || ""} ${row.hora || ""}`, () => ui.openCase(row), row.laudo || "");
    add("Ação", "Configurações", () => ui.settings(true));
    add("Ação", "Fechar aba (caso permanece no histórico)", () => ui.closeCurrent());
    add("Ação", "Checklist", () => ui.abreChecklist(true));
    add("Ação", "Calculadoras e ferramentas · Alt+C", () => ui.calculadoras());
    for (const f of ferrFichas()) add("Calculadora", f.titulo, () => ui.calculadoras(f.id), f.grupo + " " + (f.chaves || ""));
    add("Ação", "Outra máscara neste caso (frasco)", () => $("addMask").click());
    add("Ação", "Editar esta máscara", () => abrirEditor());
    add("Ação", "Protocolo do CAP (ler arquivo)", () => openModal("capModal"));
    add("Ação", "Dia / noite", () => ui.night());
    add("Ação", "Versões do laudo", () => $("verBtn").click());
    add("Ação", "Sincronia com a nuvem", () => $("syncState").click());
    add("Ação", "Baixar cópia de segurança", () => { ui.settings(true); ui.settingsTab("dados"); $("bkDown").click(); });
    return items;
  }
  function draw() {
    const q = input.value;
    // Máscaras pela busca dela (sinônimos e relevância); o resto pela busca da casca.
    const mascaras = (q.trim() ? buscarMascaras(q).slice(0, 12) : EXAMS).map((ex, order) => ({ kind: "Máscara", label: fullName(ex), run: () => ui.newTab(ex.id), order, score: 1e3 }));
    const acoes = catalog().map((entry, order) => ({ ...entry, order, score: TutuV2Core.score(q, entry.label + " " + entry.kind + " " + entry.search) })).filter(entry => entry.score > 0).sort((a, b) => b.score - a.score || a.order - b.order);
    results = (q.trim() ? mascaras.concat(acoes) : acoes.concat(mascaras)).slice(0, 30);
    selected = Math.max(0, Math.min(selected, results.length - 1)); list.replaceChildren();
    results.forEach((entry, i) => {
      const b = ui.button("", () => execute(i), { id: "commandOption" + i, role: "option", "aria-selected": String(i === selected), tabindex: "-1" });
      b.append(ui.el("small", {}, entry.kind), ui.el("span", {}, entry.label)); list.append(b);
    });
    if (!results.length) list.append(ui.el("p", {}, "Nenhum resultado."));
    if (results.length) input.setAttribute("aria-activedescendant", "commandOption" + selected); else input.removeAttribute("aria-activedescendant");
    ui.positionPalette();
  }
  function execute(index) { const item = results[index]; if (!item) return; close(); item.run(); }
  input.oninput = () => { selected = 0; draw(); };
  ui.openPalette = async () => {
    if (!pal.hidden) { close(); return; }
    previousFocus = document.activeElement;
    const s = getSelection(); paletteRange = s.rangeCount && sheet.contains(s.anchorNode) ? s.getRangeAt(0).cloneRange() : sheetRange?.cloneRange();
    pal.hidden = false; input.value = ""; selected = 0; input.setAttribute("aria-expanded", "true");
    draw(); input.focus({ preventScroll: true }); const epoch = ++paletteEpoch;
    try {
      history = (await db.collection("casos").get()).docs.map(d => casoDoBanco(d.id, d.data())).sort((a, b) => (b.dia + b.hora).localeCompare(a.dia + a.hora));
      if (!pal.hidden && paletteEpoch === epoch) draw();
    } catch (_) { if (!pal.hidden) setStatus("Histórico indisponível; demais ações continuam disponíveis."); }
  };
  document.addEventListener("pointerdown", e => { if (!pal.hidden && !pal.contains(e.target)) close(); }, true);
  window.addEventListener("keydown", e => {
    if (capturing) return;
    const k = e.key.toLowerCase();
    let action = null;
    if (e.altKey && !e.ctrlKey && !e.shiftKey && k === "c") action = () => ui.calculadoras();
    else if (e.ctrlKey && !e.altKey && (k === "]" || e.code === "BracketRight")) action = () => ui.toggleRight();
    else if (e.ctrlKey && !e.altKey && !e.shiftKey && (k === "k" || k === "p")) action = () => ui.openPalette();
    else if (!pal.hidden && ["escape", "enter", "tab", "arrowdown", "arrowup"].includes(k) && !(k === "tab" && (e.ctrlKey || e.altKey))) action = () => {
      if (k === "escape") close(); else if (k === "enter" || k === "tab") execute(selected);
      else { selected = (selected + (k === "arrowdown" ? 1 : -1) + results.length) % (results.length || 1); draw(); $("commandOption" + selected)?.scrollIntoView({ block: "nearest" }); }
    };
    else if (e.ctrlKey && !e.altKey && k === "tab") action = () => ui.cycleTabs(e.shiftKey ? -1 : 1);
    else if (e.ctrlKey && !e.altKey && !e.shiftKey && k === "e") action = () => ui.toggleLeft();
    else if (e.ctrlKey && !e.altKey && k === ",") action = () => ui.settings($("setModal").hidden);
    else if (e.ctrlKey && e.shiftKey && !e.altKey && k === "enter") action = () => ui.checklistGrande?.();
    else if (e.ctrlKey && e.shiftKey && (e.code === "Digit1" || k === "1" || k === "!")) action = () => $("copiar").click();
    else if (e.ctrlKey && !e.altKey && ["=", "+", "-"].includes(k)) action = () => ui.setScreenSize(k === "-" ? -1 : 1);
    else if (k === "escape" && !$("setModal").hidden) action = () => ui.settings(false);
    else {
      const binding = ui.shortcuts[comboOf(e)];
      if (binding && !document.querySelector('.modal:not(.v2-settings):not([hidden])') && $("setModal").hidden && pal.hidden && !document.querySelector("dialog.v2-grande[open]")) action = ui.actions[binding].run;
    }
    if (action) { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) action(); }
  }, true);
})();

/* Trilho da direita: calculadora, busca e ações; status, voltar e versões ficam logo abaixo da folha. */
(() => {
  "use strict";
  const ui = window.tutuV2, app = ui.app, $id = id => document.getElementById(id);
  app.classList.add("v2-sem-lateral");
  const calc = ui.button("", () => ui.calculadoras(), { id: "rightTab1", title: "Calculadoras e ferramentas · Alt+C", "aria-label": "Calculadoras e ferramentas" });
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("class", "v2-calc-ico");
  const p = document.createElementNS(svg.namespaceURI, "path");
  p.setAttribute("d", "M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8.5 6.5h7v3h-7zM8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01");
  svg.append(p); calc.append(svg, ui.el("span", {}, "Calculadoras")); $id("rightTabs").append(calc);
  const sob = ui.el("div", { id: "v2SobLaudo" });
  const linha = ui.el("div", { class: "v2-sob-linha" });
  const acoes = ui.el("span", { class: "v2-sob-acoes" });
  acoes.append($id("undoBtn"), $id("verBtn").closest(".ver-wrap"));
  linha.append($id("status"), acoes); sob.append(linha);
  $id("laudoBox").after(sob);
})();

/* "#" na folha busca máscaras, "*" busca calculadoras, lupa da busca geral no trilho (Ctrl+P) e o atalho de cada botão aparece na dica. */
(() => {
  "use strict";
  const ui = window.tutuV2; if (!ui?.el || typeof document === "undefined") return;
  const $id = id => document.getElementById(id);
  const sheetEl = typeof sheet !== "undefined" ? sheet : $id("laudo");

  /* ---------- lupa (busca geral) no trilho ---------- */
  {
    const lupa = ui.button("", () => ui.openPalette?.(), { id: "v2Lupa", type: "button", title: "Busca geral · Ctrl+P", "aria-label": "Busca geral" });
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("class", "v2-calc-ico");
    const c = document.createElementNS(svg.namespaceURI, "circle");
    c.setAttribute("cx", "10.5"); c.setAttribute("cy", "10.5"); c.setAttribute("r", "6");
    const p = document.createElementNS(svg.namespaceURI, "path"); p.setAttribute("d", "M15 15l5 5");
    svg.append(c, p);
    const ico = document.createElement("b"); ico.setAttribute("aria-hidden", "true"); ico.append(svg);
    const nome = document.createElement("span"); nome.textContent = "Buscar";
    lupa.append(ico, nome);
    $id("rightTabs").append(lupa);
  }

  /* ---------- atalho visível na dica de cada botão ---------- */
  const DICAS = [["#copiar", "Ctrl+C"], ["#rightTab1", "Alt+C"], ["#newCaseTab", "F7"],
    ["#undoBtn", "F9"], ["#leftToggle", "Ctrl+E"], ["#settingsOpen", "Ctrl+,"], ["#v2Lupa", "Ctrl+P"]];
  const temAtalho = (t, k) => t.replace(/\s/g, "").toLowerCase().includes(k.replace(/\s/g, "").toLowerCase()) ||
    t.replace(/\s/g, "").toLowerCase().includes(k.replace(/\+/g, "").toLowerCase());
  const dicas = () => {
    for (const [sel, k] of DICAS) {
      const b = document.querySelector(sel); if (!b) continue;
      const t = b.title || b.getAttribute("aria-label") || b.textContent.trim();
      if (!temAtalho(t, k)) b.title = (t ? t + " · " : "") + k;
    }
    // Botões do rodapé de atalhos já mostram a tecla; aqui só garante a dica.
    document.querySelectorAll("#v2Footer .v2-shortcuts button").forEach(b => { if (!b.title) b.title = b.textContent; });
  };
  dicas(); setTimeout(dicas, 1500);

  /* ---------- "#" na folha: painel vertical sutil para abrir máscaras ---------- */
  if (!sheetEl) return;
  let menu = null, itens = [], idx = 0, blocoAtivo = null;
  const blocoDoCursor = () => {
    const sel = getSelection();
    if (!sel.rangeCount || !sheetEl.contains(sel.anchorNode)) return null;
    let b = sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement;
    while (b && b.parentElement !== sheetEl) b = b.parentElement;
    return b && b.parentElement === sheetEl ? b : null;
  };
  const gatilho = txt => (String(txt || "").replace(/\u00a0/g, " ").match(/^\s*([#*][^\r\n#*]{0,40})$/) || [])[1];
  const fechar = () => { menu?.remove(); menu = null; itens = []; blocoAtivo = null; };
  const nomeDe = ex => typeof fullName === "function" ? fullName(ex) : ex.name;
  const filtrar = q => {
    // "*": calculadoras; "#": máscaras
    if (q[0] === "*") return ferrBusca(q.slice(1).trim(), 12).map(f => ({ grupo: f.grupo, nome: f.titulo, abre: () => ui.calculadoras(f.id, true) }));
    const t = q.slice(1).trim(), l = t ? buscarMascaras(t).slice(0, 10) : (ui.frequentExams?.(10) || []).map(x => x.ex);
    return l.map(ex => ({ grupo: ex.grupo, nome: shortName(ex), abre: () => { ui.newTab(ex.id); setStatus(`Abri ${nomeDe(ex)}.`); } }));
  };
  const marcar = () => menu?.querySelectorAll(".v2-calc-menu-opt").forEach((b, i) => b.setAttribute("aria-selected", String(i === idx)));
  const abrirMascara = ex => {
    const b = blocoAtivo; fechar();
    if (b?.isConnected) {
      b.innerHTML = "<br>";
      const r = document.createRange(); r.setStart(b, 0); r.collapse(true);
      const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      if (typeof sheetRange !== "undefined") sheetRange = r.cloneRange();
    }
    ex.abre();   // a máscara abre em aba nova; nada do que está na folha é apagado
  };
  const desenhar = (bloco, q) => {
    itens = filtrar(q); idx = 0; blocoAtivo = bloco;
    if (!menu) { menu = ui.el("div", { class: "v2-calc-menu v2-masc-menu", role: "listbox", "aria-label": "Máscaras e calculadoras" }); document.body.append(menu); }
    menu.replaceChildren();
    if (!itens.length) menu.append(ui.el("div", { class: "v2-calc-menu-empty" }, "Nada encontrado"));
    itens.forEach((ex, i) => {
      const b = ui.el("button", { type: "button", class: "v2-calc-menu-opt", role: "option", "aria-selected": String(i === idx) });
      b.append(ui.el("span", { class: "v2-calc-menu-grp" }, ex.grupo), ui.el("span", {}, ex.nome));
      b.addEventListener("mousedown", e => { e.preventDefault(); abrirMascara(ex); });
      menu.append(b);
    });
    const r = bloco.getBoundingClientRect(), h = menu.offsetHeight || 240, w = Math.min(340, innerWidth - 20);
    let top = r.bottom + 6; if (top + h > innerHeight - 54 && r.top - h - 6 >= 48) top = r.top - h - 6;
    menu.style.left = Math.max(10, Math.min(innerWidth - w - 10, r.left)) + "px";
    menu.style.top = Math.max(48, Math.min(innerHeight - h - 10, top)) + "px";
  };
  sheetEl.addEventListener("input", () => {
    const b = blocoDoCursor(); const q = b ? gatilho(b.textContent) : undefined;
    if (q === undefined) { if (menu) fechar(); return; }
    desenhar(b, q.trim());
  });
  window.addEventListener("keydown", e => {
    if (!menu) return;
    const k = e.key;
    if (k === "ArrowDown" || k === "ArrowUp") {
      e.preventDefault(); e.stopImmediatePropagation();
      if (itens.length) { idx = (idx + (k === "ArrowDown" ? 1 : -1) + itens.length) % itens.length; marcar(); menu.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" }); }
    } else if ((k === "Enter" || k === "Tab") && itens.length && !e.ctrlKey && !e.altKey) {
      e.preventDefault(); e.stopImmediatePropagation(); abrirMascara(itens[idx]);
    } else if (k === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); fechar(); }
  }, true);
  document.addEventListener("pointerdown", e => { if (menu && !menu.contains(e.target)) fechar(); });
})();

/* Checklist, microscopia, notas e IHQ no painel da direita. O desenho de cada campo é o do motor (renderForm, renderNotas, renderImuno). */
(() => {
  "use strict";
  const ui = window.tutuV2, app = ui.app, painel = $("v2Checklist"), rola = $("checkRola");
  ui.right.querySelector("#rightTabs").after(painel); painel.hidden = false;
  /* ---------- botão no trilho ---------- */
  const b = ui.button("", () => ui.abreChecklist(!aberto()), { id: "v2CheckBtn", title: "Checklist · Ctrl ]", "aria-label": "Checklist" });
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("class", "v2-calc-ico");
  const p = document.createElementNS(svg.namespaceURI, "path"); p.setAttribute("d", "M4 6.5l1.6 1.6L8.5 5M4 12.5l1.6 1.6 2.9-3.1M4 18.5l1.6 1.6 2.9-3.1M12 6.5h8M12 12.5h8M12 18.5h8"); svg.append(p);
  const conta = ui.el("i", { class: "v2-check-conta" }); b.append(svg, ui.el("span", {}, "Checklist"), conta);
  $("rightTabs").append(b);
  const aberto = () => !app.classList.contains("right-mini");
  ui.abreChecklist = on => { if (on && app.classList.contains("compact")) ui.compact(); if (on && document.body.classList.contains("foco")) setFoco(false); if (on !== aberto()) ui.toggleRight(); };

  /* ---------- cabeçalho ---------- */
  const cabeca = () => {
    const fs = cur && !isRoutine(cur) ? allFields(cur).filter(f => f.req && visivel(f)) : [], falta = fs.filter(f => !isFilled(f)).length;
    conta.textContent = falta || ""; conta.hidden = !falta;
    b.title = (falta ? `Checklist: faltam ${falta} obrigatórios (F4)` : "Checklist") + " · Ctrl ]";
  };
  const desenhaForm = renderForm;
  desenhaPainel = () => {
    const tem = !!cur;
    $("checkVazio").hidden = tem; $("form").hidden = !tem; rola.querySelector(".micro-body").hidden = !tem;
    $("prog").hidden = $("limparForm").hidden = !tem || !allFields(cur).length || isRoutine(cur); $("pCap").textContent = "";
    if (!tem){ $("form").innerHTML = ""; $("checkLabel").textContent = "Checklist"; cabeca(); mostraOfertas(); return; }
    $("checkLabel").textContent = isRoutine(cur) ? "Diagnóstico" : "Checklist CAP";
    $("pCap").textContent = /^sem protocolo/i.test(cur.cap) ? cur.cap : "CAP " + cur.cap;
    $("limparForm").hidden = !allFields(cur).length;
    renderMicroVar(); $("microVarL").hidden = $("microVar").hidden;
    renderNotas(); desenhaForm(); cabeca(); mostraOfertas();
  };
  $("limparForm").onclick = () => {
    if (!confirmArm("limparForm", "Limpar mesmo?")) return;
    vals = {}; spec = {}; src = {}; reserva = {}; nocalc = new Set(); desenhaForm(); folhaViva("Checklist limpo"); setStatus("Checklist limpo. O que você escreveu na folha ficou; Voltar (F9) recupera os campos.");
  };

  /* ---------- trechos dela que o checklist quer mudar ---------- */
  /* contradição entre folha e checklist, e valor escolhido à mão que os dados não confirmam: avisa, não corrige */
  const confere = () => {
    const box = $("checkConfere"), dv = escolhasDivergentes(); box.replaceChildren();
    if (ui.alertasCartoes) ui.alertasCartoes(box);   // 162-v2-alertas.js: cartões dos avisos de incoerência (folha × checklist)
    for (const s of dv){ const p = ui.el("p"); p.append(ui.el("b", {}, s.label.replace(/ \(.*/, "")), ` você escolheu ${vals[s.label]}. Pelos dados: ${s.value} (${s.why}). `, ui.button("Aplicar", () => aplicaSugestao(s))); box.append(p); }
    box.hidden = !box.childElementCount;
  };
  mostraOfertas = () => {
    cabeca(); confere();
    const box = $("checkOferta"), l = ofertas(); box.replaceChildren(); box.hidden = true;
    if (folhaSemMarcas()){
      box.hidden = false; box.append(ui.el("p", {}, "Esta folha não foi montada pelo checklist, então ele não escreve nela."),
        ui.button("Montar pelo checklist", () => { guardaEdicao(); poeHtml(sheet, blocosDoLaudo().map(x => marcaBloco(x).outerHTML).join("")); lembraEscritas(); pushVersion("Montado pelo checklist"); scheduleCaseSave(); mostraOfertas(); setStatus("Folha montada pelo checklist. Voltar (F9) recupera o texto anterior."); }));
      return;
    }
    if (!l.length) return;
    const el = l[0], novo = el.dataset.n ? textoDoBloco(elDoHtml(el.dataset.n)) : "";
    box.hidden = false;
    box.append(ui.el("p", {}, (l.length > 1 ? `${l.length} trechos que você escreveu foram mantidos. ` : "Mantive o trecho que você escreveu. ") + (novo ? "Pelo checklist ficaria:" : "O campo saiu do checklist, mas a linha ficou:")),
      ui.el("blockquote", {}, novo || textoDoBloco(el)));
    const acoes = ui.el("div", { class: "v2-check-acoes" });
    acoes.append(ui.button(novo ? "Atualizar" : "Apagar a linha", () => resolveOferta(el, true)), ui.button("Manter o meu", () => resolveOferta(el, false)), ui.button("Ver na folha", () => { el.scrollIntoView({ block: "center" }); el.classList.add("v2-pisca"); setTimeout(() => el.classList.remove("v2-pisca"), 1400); }));
    box.append(acoes);
  };

  /* ---------- teclado e cálculo ao sair do campo ---------- */
  ui.proximoObrigatorio = () => {
    if (!cur || isRoutine(cur) || !allFields(cur).some(f => f.req && visivel(f))){ setStatus("Esta máscara não tem itens obrigatórios."); return; }
    if (!document.querySelector("#form .frow.missing")){ setStatus("Todos os obrigatórios estão preenchidos.", "ok"); return; }
    ui.abreChecklist(true); $("prog").click();
  };
  /* ---------- configurações ---------- */
  const cartao = ui.el("section"); cartao.append(ui.el("h3", {}, "Diagnóstico no laudo"));
  const sel = ui.el("select", { class: "field", id: "setDiag", "aria-label": "Diagnóstico no laudo" });
  for (const [v, t] of [["orgao", "Órgão (procedimento) – diagnóstico"], ["tipo", "Só o diagnóstico"], ["completo", "Diagnóstico com grau, tamanho, margens e pTNM"]]) sel.append(ui.el("option", { value: v }, t));
  sel.value = cfg.diagMode; sel.onchange = () => { cfg.diagMode = sel.value; saveCfg(); if (cur) folhaViva("Formato do diagnóstico"); };
  cartao.append(sel, ui.el("p", { class: "hint" }, "Vale para as máscaras sem frase própria de diagnóstico.")); ui.addSetting(cartao, "aparencia");
  desenhaPainel();
})();
/* Calculadoras no painel flutuante do site Laudos: lista por área, formulário à esquerda, prévia editável à direita.
   As fichas e a conta são do motor (14-ferramentas.js e 03-calculos.js); aqui só há tela. */
(() => {
  "use strict";
  const ui = window.tutuV2, el = ui.el;
  const d = el("dialog", { id: "ferrDialog", "aria-labelledby": "ferrTitle" });
  const bt = (t, fn, cls, at = {}) => { const b = ui.button(t, fn, at); b.className = cls; return b; };
  const volta = bt("← Ferramentas", () => lista(), "ferr-btn-sec ferr-back"), titulo = el("h2", { id: "ferrTitle" }, "Ferramentas");
  const cab = el("div", { class: "ferr-head" }), ce = el("div", { class: "ferr-head-left" }), cd = el("div", { class: "ferr-head-right" });
  ce.append(volta, titulo); cd.append(bt("Fechar", () => d.close(), "ferr-btn-sec")); cab.append(ce, cd);
  const buscaBox = el("div", { class: "ferr-search-wrap" }), busca = el("input", { id: "ferrSearch", type: "search", placeholder: "Buscar (ex.: mama, Gleason, Breslow, Hans, pTNM)…", "aria-label": "Buscar ferramenta", autocomplete: "off" }); buscaBox.append(busca);
  const rol = el("div", { class: "ferr-list ferr-arvore" });
  const grade = el("div", { class: "ferr-grid" }), colF = el("div", { class: "ferr-form-col" }), form = el("div", { class: "ferr-form" }), colP = el("div", { class: "ferr-prev-col" });
  colF.append(form, el("p", { class: "ferr-kbd-hint" }, "Atalhos: ↑ ↓ ou Enter avança campo · ← → muda opção · Ctrl+Enter insere e fecha"));
  const previa = el("textarea", { id: "ferrPreview", "aria-label": "Prévia do laudo (editável)", placeholder: "Preencha os dados: a prévia aparece aqui e pode ser editada." });
  const ajuda = el("p", { class: "ferr-ajuda-fixa" }), aviso = el("p", { class: "ferr-status", role: "status" }), botoes = el("div", { class: "ferr-actions" });
  const inserir = bt("Inserir no laudo", () => insere(), "ferr-btn-pri", { id: "ferrInserir", title: "Inserir no laudo · Ctrl+Enter" });
  const copiar = bt("Copiar", async () => { if (previa.value && await copyToClipboard(previa.value, "<p>" + esc(previa.value) + "</p>")) aviso.textContent = "Texto copiado."; }, "ferr-btn-sec", { id: "ferrCopia" });
  const refaz = bt("Refazer prévia", () => { editado = false; calcula(); }, "ferr-btn-sec", { id: "ferrRefaz", title: "Descarta a edição e refaz a prévia pelos dados" });
  botoes.append(inserir, copiar);
  colP.append(el("div", { class: "ferr-prev-label" }, "Prévia do laudo"), previa, refaz, aviso, botoes, ajuda); grade.append(colF, colP);
  d.append(cab, buscaBox, rol, grade); document.body.append(d);
  bindBackdropClose(d, () => d.close());

  let ficha = null, v = {}, editado = false, res = null, foco = null;
  const op = o => typeof o === "string" ? { v: o, t: o } : o;
  const campos = () => typeof ficha.campos === "function" ? ficha.campos(v) : ficha.campos;
  const interroga = (txt, nome) => { const q = el("span", { class: "ferr-ajuda", title: txt, "aria-label": nome + ": " + txt }); q.append(el("span", { class: "ferr-ajuda-q" }, "?"), el("span", { class: "ferr-ajuda-tip" }, txt)); return q; };
  const desta = f => !!cur && !!cur.calc && f.calcKey === cur.calc;

  function lista(){
    ficha = null; volta.hidden = true; titulo.textContent = "Ferramentas"; buscaBox.hidden = rol.hidden = false; grade.hidden = true; d.dataset.view = "lista";
    rol.replaceChildren(); const q = busca.value.trim(), l = ferrBusca(q);
    for (const g of [...new Set(l.map(f => f.grupo))]){
      const fs = l.filter(f => f.grupo === g), area = el("details", { class: "ferr-area" }); area.open = !!q || fs.some(desta);
      const s = el("summary"); s.append(el("span", {}, g), el("small", { class: "ferr-area-n" }, String(fs.length))); area.append(s);
      const ramos = el("div", { class: "ferr-ramos" }), ramo = el("div", { class: "ferr-ramo" }), folhas = el("div", { class: "ferr-folhas" });
      for (const f of fs){ const c = el("div", { class: "ferr-item-card" }), b = bt(f.titulo, () => abre(f), "ferr-item-btn", { "data-id": f.id }); c.append(b); folhas.append(c); }
      ramo.append(folhas); ramos.append(ramo); area.append(ramos); rol.append(area);
    }
    if (!l.length) rol.append(el("p", { class: "ferr-lista-aviso" }, "Nenhuma ferramenta encontrada."));
    setTimeout(() => busca.focus(), 0);
  }
  function abre(f){
    ficha = f; v = {}; editado = false; volta.hidden = false; titulo.textContent = f.titulo; buscaBox.hidden = rol.hidden = true; grade.hidden = false; d.dataset.view = "ficha";
    ajuda.textContent = f.ajuda || ""; ajuda.hidden = !f.ajuda; desenha(); (form.querySelector("button,input") || inserir).focus();
  }
  function desenha(){
    form.replaceChildren(); const fs = el("fieldset"), leg = el("legend", {}, ficha.grupo); if (ficha.ajuda) leg.append(interroga(ficha.ajuda, ficha.titulo)); fs.append(leg); form.append(fs);
    for (const c of campos()){
      const linha = el("div", { class: "ferr-field" + (c.tipo === "num" || c.tipo === "texto" ? " ferr-field-curto" : ""), "data-campo": c.id }), rot = el("label", {}, c.rotulo); if (c.ajuda) rot.append(interroga(c.ajuda, c.rotulo)); linha.append(rot);
      if (c.tipo === "opcao" || c.tipo === "multi"){
        const chips = el("div", { class: "ferr-chips", role: "group", "aria-label": c.rotulo });
        for (const o0 of c.opcoes){
          const o = op(o0), on = () => c.tipo === "multi" ? (v[c.id] || []).includes(o.v) : v[c.id] === o.v;
          const b = bt("", () => {
            if (c.tipo === "multi"){ const a = (v[c.id] || []).slice(), i = a.indexOf(o.v); if (i >= 0) a.splice(i, 1); else a.push(o.v); v[c.id] = a; } else v[c.id] = on() ? "" : o.v;
            if (ficha.aoMudar) ficha.aoMudar(v, c.id);
            if (c.reativo){ editado = false; desenha(); [...form.querySelectorAll(`[data-campo="${c.id}"] button`)].find(x => x.dataset.v === o.v)?.focus(); return; }
            chips.querySelectorAll("button").forEach(x => { const s = c.tipo === "multi" ? (v[c.id] || []).includes(x.dataset.v) : v[c.id] === x.dataset.v; x.classList.toggle("selected", s); x.setAttribute("aria-pressed", String(s)); });
            calcula();
          }, "ferr-chip" + (o.ajuda ? " ferr-chip-com-ajuda" : "") + (on() ? " selected" : ""), { "aria-pressed": String(on()), "data-v": o.v });
          b.append(el("span", {}, o.t)); if (o.ajuda) b.append(interroga(o.ajuda, o.t)); chips.append(b);
        }
        linha.append(chips);
      } else {
        const w = el("div", { class: "ferr-input-wrap" }), i = el("input", { type: "text", autocomplete: "off", "aria-label": c.rotulo, ...(c.tipo === "num" ? { inputmode: "decimal", placeholder: "0" } : {}) });
        i.value = v[c.id] || ""; i.oninput = () => { v[c.id] = i.value; calcula(); }; w.append(i); if (c.unidade) w.append(el("small", { class: "ferr-unit" }, c.unidade)); linha.append(w);
      }
      fs.append(linha);
    }
    calcula();
  }
  function calcula(){
    res = ficha.calcular(v); if (!editado) previa.value = res.texto;
    const faltam = (res.pendentes || []).map(s => `Pelos dados, ${s.value}, mas ${dependeDe(s)}`).join(" ");
    aviso.textContent = [res.itens.length ? (desta(ficha) ? "Vai para o checklist desta máscara." : "") : faltam ? "" : "Sem resultado ainda: faltam dados para calcular.", faltam].filter(Boolean).join(" ");
    inserir.disabled = copiar.disabled = !previa.value.trim(); refaz.hidden = !editado;
  }
  function insere(){
    if (!ficha) return; const texto = previa.value.trim(); if (!texto){ aviso.textContent = "Preencha os dados para ter um resultado."; return; }
    d.close();
    const msg = (ficha.aplicar || ((x, r, t, e) => ferrAplicaPadrao(ficha, r, t, e, x)))(v, res, texto, editado);
    ferrNoCursor = false; setStatus(msg || "Inserido.", "ok");
  }
  /* "?": a definição aparece no balão e na caixa fixa, com o mouse ou com o foco */
  const dica = e => {
    const alvo = e.target.closest?.(".ferr-ajuda, .ferr-chip-com-ajuda"); form.querySelectorAll(".ferr-tip-on").forEach(x => x.classList.remove("ferr-tip-on"));
    const tip = alvo && alvo.querySelector(".ferr-ajuda-tip"); ajuda.textContent = tip ? tip.textContent : ficha?.ajuda || ""; if (!tip) return;
    const r = alvo.getBoundingClientRect(); tip.classList.add("ferr-tip-on"); tip.style.left = Math.min(r.left, innerWidth - 280) + "px"; tip.style.top = r.bottom + 6 + "px";
  };
  form.addEventListener("mouseover", dica); form.addEventListener("focusin", dica); form.addEventListener("mouseleave", dica);
  previa.oninput = () => { editado = true; inserir.disabled = copiar.disabled = !previa.value.trim(); refaz.hidden = false; };
  busca.oninput = lista;
  busca.addEventListener("keydown", e => { const l = [...rol.querySelectorAll(".ferr-item-btn")]; if (e.key === "Enter"){ e.preventDefault(); const f = ferrBusca(busca.value.trim())[0]; if (f && busca.value.trim()) abre(f); } else if (e.key === "ArrowDown"){ e.preventDefault(); (l.find(x => x.checkVisibility()) || rol.querySelector("summary"))?.focus(); } });
  d.addEventListener("keydown", e => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)){ e.preventDefault(); e.stopPropagation(); if (ficha) insere(); return; }
    if (!ficha || e.target === previa || !form.contains(e.target)) return;
    const linhas = [...form.querySelectorAll(".ferr-field")], i = linhas.indexOf(e.target.closest(".ferr-field")), botao = e.target.tagName === "BUTTON";
    if (e.key === "ArrowDown" || e.key === "ArrowUp" || (e.key === "Enter" && !botao)){ e.preventDefault(); const n = linhas[i + (e.key === "ArrowUp" ? -1 : 1)]; (n ? n.querySelector("button.selected,button,input") : e.key === "ArrowUp" ? null : inserir)?.focus(); }
    else if (botao && (e.key === "ArrowRight" || e.key === "ArrowLeft")){ e.preventDefault(); const bs = [...linhas[i].querySelectorAll("button")]; bs[(bs.indexOf(e.target) + (e.key === "ArrowRight" ? 1 : -1) + bs.length) % bs.length].focus(); }
  });
  d.addEventListener("close", () => { if (foco && foco.isConnected && !sheet.contains(foco)) foco.focus(); else focusSheet(); });
  /* id: abre direto na ficha; noCursor: veio do "*" na folha, então texto solto entra no cursor */
  ui.calculadoras = (id, noCursor = false) => {
    foco = document.activeElement; ferrNoCursor = noCursor; closePop(); busca.value = ""; if (!d.open) d.showModal();
    const f = id && ferrFichas().find(x => x.id === id); if (f) abre(f); else lista();
  };
})();
/* texto no cursor da folha; sem cursor, em linha nova no fim da microscopia */
function insereNaFolha(texto){
  guardaEdicao();
  if (sheetRange && sheet.contains(sheetRange.startContainer)){ focusSheet(); const s = getSelection(); s.removeAllRanges(); s.addRange(sheetRange); document.execCommand("insertText", false, texto); }
  else { const p = elDoHtml(`<p style="${PSTYLE}">${esc(texto)}</p>`), m = blocosMicro(); if (m.length){ p.dataset.s = "micro"; m[m.length - 1].after(p); } else sheet.append(p); }
  pushVersion("Calculadora"); scheduleCaseSave();
}
/* ================= editor de máscaras ================= */
const armed = {};
function confirmArm(id, label){
  if (armed[id]) { clearTimeout(armed[id].t); $(id).textContent = armed[id].txt; delete armed[id]; return true; }
  armed[id] = { txt: $(id).textContent, t: setTimeout(() => { $(id).textContent = armed[id].txt; delete armed[id]; }, 3500) };
  $(id).textContent = label; return false;
}
let editId = null, edMicroNome0 = "", edMicroExtra = [], edExtra = [], edNotas = [], codeDirty = false, edGap = null, edRange = null;
async function persistCustom(id, data){
  const prev = PROTOS.find(p => p.id === id);
  if (data.texto && prev && prev.texto && prev.texto !== data.texto && !("anterior" in data)) data.anterior = prev.texto;
  custom[id] = data;
  if (db){ try{ await db.doc("protocolos/" + id).set(Object.assign({ atualizadoEm: nowIso() }, data)); }catch(e){ $("pMsg").textContent = "Salvo só neste navegador (sem permissão para gravar)."; } }
  store.set("sin.custom", JSON.stringify(custom));
  mascarasMudaram();
}
function previewGap(g){
  const o = parseGap(g);
  if (o.type === "num") return "número" + (o.unit ? " (" + o.unit + ")" : "");
  if (o.type === "text") return "texto livre";
  const list = o.opts.map(x => x === "" ? "∅" : x);
  const t = (o.type === "many" ? "várias: " : "") + list.slice(0, 3).join(" / ") + (list.length > 3 ? ` / … (+${list.length - 3})` : "");
  return t.length > 70 ? t.slice(0, 68) + "…" : t;
}
function edGapHtml(g){ return `<span class="gap" contenteditable="false" tabindex="0" data-g="${escAttr(g)}">${esc(previewGap(g))}</span>`; }
function loadEditor(p){
  $("mTitulo").value = p.titulo || ""; $("mGrupo").value = p.grupo || ""; $("mCap").value = p.cap || "";
  $("mRotina").checked = isRoutine(p);
  poeHtml($("mEd"), tplToHtml(p.micro || "") || "<p><br></p>").querySelectorAll(".gap").forEach(g => g.outerHTML = edGapHtml(g.dataset.g || "__"));
  const lines = (p.texto || "").split("\n");
  edExtra = lines.filter(l => /^@\w+/.test(l) && !/^@(id|titulo|grupo|cap|micro|nota\??|sinoptico)\b/.test(l));
  $("mCheck").value = lines.filter(l => !/^@/.test(l)).join("\n").trim();
  edNotas = (p.notas || []).map(n => ({ ...n }));
  edMicroNome0 = (p.microNomes && p.microNomes[0]) || ""; edMicroExtra = (p.micros || []).slice(1).map((m, i) => (p.microNomes && p.microNomes[i + 1] ? `[${p.microNomes[i + 1]}] ` : "") + m);
  const vh = $("mVarHint"); if (vh){ vh.hidden = !edMicroExtra.length; vh.textContent = `Esta máscara tem ${edMicroExtra.length + 1} variantes de microscopia. Aqui você edita a 1ª; as outras ficam na aba Código (linhas @micro) e são preservadas ao salvar.`; }
  renderNotaEd(); closeGapEd();
}
function openProtoEditor(id){
  editId = id || (cur && cur.id) || (PROTOS[0] && PROTOS[0].id);
  const p = PROTOS.find(x => x.id === editId);
  if (p) loadEditor(p);
  $("protoTitle").textContent = p ? "Editar máscara · " + p.titulo : "Nova máscara";
  $("pRestaurar").disabled = !(p && DEF_BY_ID[p.id] && p.editado);
  $("pAnterior").disabled = !(custom[editId] && custom[editId].anterior);
  $("pExcluir").disabled = !p;
  $("pMsg").textContent = ""; codeDirty = false; mTab("micro");
  renderList("plist2", openProtoEditor, $("busca2").value);
}
/* texto vindo do Gemini: abre no editor como está, sem gravar */
function abrirProposta(id, txt){
  openProtoEditor(PROTOS.some(p => p.id === id) ? id : undefined); const p = parseProto(txt), nova = !PROTOS.some(x => x.id === id); if (nova) editId = null;
  loadEditor(p); $("protoTitle").textContent = (nova ? "Proposta de máscara nova · " : "Proposta de atualização · ") + p.titulo; mTab("code"); $("pTexto").value = txt; codeDirty = true;
  $("pMsg").textContent = "Proposta do Gemini, ainda não salva: confira e clique em Salvar."; openModal("protoModal");
}
$("busca2").oninput = () => renderList("plist2", openProtoEditor, $("busca2").value);
function serializeEd(){
  const t = caixaHtml($("mEd").innerHTML);
  t.querySelectorAll(".gap").forEach(g => g.replaceWith(document.createTextNode("{" + (g.dataset.g || "__") + "}")));
  t.querySelectorAll("div").forEach(d => { const p = document.createElement("p"); if (d.getAttribute("style")) p.setAttribute("style", d.getAttribute("style")); p.append(...d.childNodes); d.replaceWith(p); });
  let h = sanitize(t.innerHTML).replace(/\n/g, " ").replace(/<p><br><\/p>/g, "<p></p>").trim();
  if (h && !/^<(p|ul|ol)\b/.test(h)) h = "<p>" + h + "</p>";
  return h;
}
function slugify(t){ return fold(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "mascara"; }
function composeDSL(){
  let id = editId;
  if (!id){ id = slugify($("mTitulo").value); let k = 2; while (PROTOS.some(p => p.id === id)) id = slugify($("mTitulo").value) + "-" + k++; }
  const head = [`@id ${id}`, `@titulo ${$("mTitulo").value.trim() || "Nova máscara"}`, `@grupo ${$("mGrupo").value.trim() || "Geral"}`, `@cap ${$("mCap").value.trim() || "Sem protocolo CAP"}`, ...edExtra];
  if ($("mRotina").checked) head.push("@sinoptico nao");
  const mic = serializeEd(); if (mic) head.push("@micro " + (edMicroNome0 ? `[${edMicroNome0}] ` : "") + mic);
  for (const m of edMicroExtra) head.push("@micro " + m);
  for (const n of edNotas) if (n.texto.trim()) head.push((n.on ? "@nota " : "@nota? ") + n.texto.trim().replace(/\n+/g, " "));
  return head.join("\n") + "\n" + $("mCheck").value.trim() + "\n";
}
function mTab(t){
  const from = document.querySelector('[data-mt][aria-selected="true"]')?.dataset.mt;
  if (from === "code" && t !== "code" && codeDirty){ const p = parseProto($("pTexto").value); if (p.id){ editId = p.id; loadEditor(p); } codeDirty = false; }
  if (t === "code" && from !== "code"){ $("pTexto").value = composeDSL(); codeDirty = false; }
  document.querySelectorAll("[data-mt]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.mt === t)));
  document.querySelectorAll("[data-mp]").forEach(p => p.hidden = p.dataset.mp !== t);
}
document.querySelectorAll("[data-mt]").forEach(b => b.onclick = () => mTab(b.dataset.mt));
$("pTexto").oninput = () => codeDirty = true;
/* notas padrão */
function renderNotaEd(){
  const ul = $("mNotas"); ul.innerHTML = "";
  edNotas.forEach((n, i) => {
    const li = document.createElement("li");
    const ta = document.createElement("textarea"); ta.className = "field"; ta.value = n.texto; ta.oninput = () => n.texto = ta.value; ta.setAttribute("aria-label", "Texto da nota " + (i + 1));
    const side = document.createElement("div"); side.className = "side";
    const lab = document.createElement("label"); lab.className = "toggle"; const c = document.createElement("input"); c.type = "checkbox"; c.checked = n.on; c.onchange = () => n.on = c.checked; lab.append(c, " marcada por padrão");
    const del = document.createElement("button"); del.className = "del"; del.type = "button"; del.textContent = "Remover"; del.onclick = () => { edNotas.splice(i, 1); renderNotaEd(); };
    side.append(lab, del); li.append(ta, side); ul.append(li);
  });
}
$("mNotaAdd").onclick = () => { edNotas.push({ texto:"", on:true }); renderNotaEd(); $("mNotas").querySelector("li:last-child textarea").focus(); };
/* barra de formatação do editor */
function initMBar(){
  $("mFont").innerHTML = FONTS.map(f => `<option>${f}</option>`).join(""); $("mFont").value = "Arial";
  $("mSize").innerHTML = SIZES.map(s => `<option value="${s}">${fmtNum(s)}</option>`).join(""); $("mSize").value = "12";
}
document.addEventListener("selectionchange", () => { const s = getSelection(); if (s.rangeCount && $("mEd").contains(s.getRangeAt(0).commonAncestorContainer)) edRange = s.getRangeAt(0).cloneRange(); });
function edRestore(){ $("mEd").focus(); if (edRange){ const s = getSelection(); s.removeAllRanges(); s.addRange(edRange); } }
document.querySelectorAll("[data-mcmd]").forEach(b => { b.addEventListener("mousedown", e => e.preventDefault()); b.onclick = () => { edRestore(); document.execCommand(b.dataset.mcmd, false, null); }; });
function edWrap(fn){
  edRestore(); const s = getSelection(); if (!s.rangeCount || s.isCollapsed){ $("pMsg").textContent = "Selecione um trecho do texto primeiro."; return; }
  document.execCommand("styleWithCSS", false, false); document.execCommand("fontSize", false, "7");
  $("mEd").querySelectorAll('font[size="7"]').forEach(f => { const sp = document.createElement("span"); fn(sp); sp.append(...f.childNodes); f.replaceWith(sp); });
}
$("mFont").onchange = () => edWrap(sp => sp.style.fontFamily = $("mFont").value);
$("mSize").onchange = () => edWrap(sp => sp.style.fontSize = $("mSize").value + "pt");
/* lacunas no editor */
function closeGapEd(){ if (edGap) edGap.classList.remove("active"); edGap = null; $("gapEdForm").hidden = true; $("gapEdHint").hidden = false; }
function renderGeOpts(opts){
  const ol = $("geOpts"); ol.innerHTML = "";
  opts.forEach((o, i) => {
    const li = document.createElement("li");
    const inp = document.createElement("input"); inp.className = "field"; inp.value = o; inp.placeholder = "(vazio = nada)"; inp.setAttribute("aria-label", "Opção " + (i + 1));
    inp.onkeydown = e => { if (e.key === "Enter"){ e.preventDefault(); $("geAdd").click(); } };
    const up = document.createElement("button"); up.type = "button"; up.textContent = "↑"; up.title = "Subir"; up.onclick = () => { const a = geRead(); if (i > 0){ [a[i-1], a[i]] = [a[i], a[i-1]]; renderGeOpts(a); } };
    const dn = document.createElement("button"); dn.type = "button"; dn.textContent = "↓"; dn.title = "Descer"; dn.onclick = () => { const a = geRead(); if (i < a.length - 1){ [a[i+1], a[i]] = [a[i], a[i+1]]; renderGeOpts(a); } };
    const x = document.createElement("button"); x.type = "button"; x.textContent = "✕"; x.title = "Remover opção"; x.onclick = () => { const a = geRead(); a.splice(i, 1); renderGeOpts(a); };
    li.append(inp, up, dn, x); ol.append(li);
  });
}
const geRead = () => [...$("geOpts").querySelectorAll("input")].map(i => i.value.replace(/[{}|]/g, "").trim());
function geSync(){ const t = $("geTipo").value; $("geUnitL").hidden = t !== "num"; $("geOptsL").hidden = t === "num" || t === "text"; }
$("geTipo").onchange = geSync;
function editGap(el){
  closeGapEd(); edGap = el; el.classList.add("active");
  const o = parseGap(el.dataset.g);
  $("geTipo").value = o.type; $("geUnit").value = o.unit || ""; $("geOutro").checked = !!o.other;
  renderGeOpts(o.opts && o.opts.length ? o.opts : ["", ""]);
  geSync(); $("gapEdHint").hidden = true; $("gapEdForm").hidden = false;
}
$("mEd").addEventListener("click", e => { const g = e.target.closest(".gap"); if (g){ e.preventDefault(); editGap(g); } });
$("mEd").addEventListener("keydown", e => { const g = e.target.closest && e.target.closest(".gap"); if (g && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); editGap(g); } });
$("geAdd").onclick = () => { const a = geRead(); a.push(""); renderGeOpts(a); const ins = $("geOpts").querySelectorAll("input"); ins[ins.length - 1].focus(); };
$("geOk").onclick = () => {
  if (!edGap) return;
  const type = $("geTipo").value, opts = geRead();
  const g = gapSpec({ type, unit: $("geUnit").value.trim(), opts: type === "one" || type === "many" ? opts.filter((o, i) => o !== "" || i < opts.length) : [], other: $("geOutro").checked });
  if ((type === "one" || type === "many") && !opts.some(Boolean)){ $("pMsg").textContent = "Coloque pelo menos uma opção."; return; }
  edGap.dataset.g = g; edGap.textContent = previewGap(g); $("pMsg").textContent = "Lacuna atualizada. Lembre de salvar a máscara.";
};
$("geDel").onclick = () => { if (!edGap) return; const g = edGap; closeGapEd(); g.remove(); };
$("mAddGap").addEventListener("mousedown", e => e.preventDefault());
$("mAddGap").onclick = () => {
  edRestore();
  const s = getSelection(); if (!s.rangeCount){ $("pMsg").textContent = "Clique no texto onde a lacuna deve entrar."; return; }
  const r = s.getRangeAt(0); r.deleteContents();
  const tmp = document.createElement("span"); tmp.innerHTML = edGapHtml("opção 1|opção 2"); const g = tmp.firstChild;
  r.insertNode(g); r.setStartAfter(g); r.collapse(true); s.removeAllRanges(); s.addRange(r);
  editGap(g); $("geOpts").querySelector("input").select();
};
/* salvar e demais ações */
$("pNovo").onclick = () => {
  editId = null;
  loadEditor({ titulo:"", grupo: cur ? cur.grupo : "Geral", cap:"Sem protocolo CAP", micro:"<p>Cortes histológicos exibem {opção 1|opção 2|__}.</p>", texto:"## Diagnóstico\nDiagnóstico* : opção 1 | opção 2 | Outro (especificar)", notas:[] });
  $("protoTitle").textContent = "Nova máscara"; $("pMsg").textContent = "Dê um nome e salve."; mTab("micro"); $("mTitulo").focus();
  renderList("plist2", openProtoEditor, $("busca2").value);
};
$("pSalvar").onclick = async () => {
  const txt = document.querySelector('[data-mt="code"]').getAttribute("aria-selected") === "true" && codeDirty ? $("pTexto").value.trim() : composeDSL();
  const p = parseProto(txt);
  if (!p.id || !/^[\w-]+$/.test(p.id)){ $("pMsg").textContent = "Falta um @id válido (letras, números e hífen)."; return; }
  if (!allFields(p).length && !p.micro){ $("pMsg").textContent = "A máscara está vazia: escreva a microscopia ou os itens do checklist."; return; }
  if (editId && editId !== p.id && !DEF_BY_ID[editId]) await persistCustom(editId, { excluido:true });
  await persistCustom(p.id, { texto: txt });
  editId = p.id; openProtoEditor(p.id);
  $("pMsg").textContent = "Máscara salva.";
  mascaraSalva(p.id);
};
$("pRestaurar").onclick = async () => { if (!editId || !DEF_BY_ID[editId]) return; await persistCustom(editId, { texto:"" }); openProtoEditor(editId); $("pMsg").textContent = "Original restaurado."; mascaraSalva(editId); };
$("pExcluir").onclick = async () => {
  if (!editId) return;
  if (!confirmArm("pExcluir", "Confirmar exclusão")) return;
  await persistCustom(editId, { excluido:true, texto:"" });
  openProtoEditor(PROTOS[0] && PROTOS[0].id); $("pMsg").textContent = "Máscara removida da lista.";
};
$("pAnterior").onclick = async () => {
  const c = custom[editId]; if (!c || !c.anterior) return;
  await persistCustom(editId, { texto: c.anterior, anterior: c.texto || "" });
  openProtoEditor(editId); $("pMsg").textContent = "Versão anterior restaurada (a que estava vira a nova 'anterior').";
  mascaraSalva(editId);
};

/* ================= atualização pelo PDF / Word do CAP ================= */
const LIBS = {
  pdf: ["https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"],
  docx: ["https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js"]
};
/* resumo de cada arquivo (o mesmo publicado pelo cdnjs): se vier diferente, o navegador não roda */
const INTEGRO = {
  "pdf.min.js": "sha512-q+4liFwdPC/bNdhUpZx6aXDx/h77yEQtn4I1slHydcbZK34nLaR3cAeYSJshoxIOq3mjEf7xJE8YWIUHMn+oCQ==",
  "pdf.worker.min.js": "sha512-BbrZ76UNZq5BhH7LL7pn9A4TKQpQeNCHOo65/akfelcIBbcVvYWOFQKPXIrykE3qZxYjmDX573oa4Ywsc7rpTw==",
  "mammoth.browser.min.js": "sha512-sG5Q7boJL+ft/weuz6Mmi9XBD+bEzE9AI2FMP4YMFxp3FpTFUQSQQm5K5cSgJCyed6bWs3W8f8h0lp36lHXhQA=="
};
const loaded = {};
function loadScript(u){ return loaded[u] || (loaded[u] = new Promise((ok, no) => { const s = document.createElement("script"); s.src = u; s.integrity = INTEGRO[u.split("/").pop()]; s.crossOrigin = "anonymous"; s.onload = ok; s.onerror = () => { delete loaded[u]; no(new Error("Não foi possível carregar o leitor de arquivos.")); }; document.head.append(s); })); }
async function readPdf(file){
  for (const u of LIBS.pdf) await loadScript(u);
  const lib = window.pdfjsLib;   // o pdf.worker já veio por loadScript, conferido: roda nesta página, sem buscar outro arquivo
  const doc = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), disableWorker: true, isEvalSupported: false }).promise;
  const pages = [];
  for (let i = 1; i <= doc.numPages; i++){
    const pg = await doc.getPage(i), tc = await pg.getTextContent();
    let last = null, line = "", lines = [];
    for (const it of tc.items){
      const y = Math.round(it.transform[5]);
      if (last !== null && Math.abs(y - last) > 2){ lines.push(line); line = ""; }
      line += (line && !line.endsWith(" ") && !it.str.startsWith(" ") ? " " : "") + it.str; last = y;
      if (it.hasEOL){ lines.push(line); line = ""; last = null; }
    }
    if (line) lines.push(line);
    pages.push(lines.join("\n"));
  }
  return pages.join("\n");
}
async function readDocx(file){
  await loadScript(LIBS.docx[0]);
  const r = await window.mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
  return r.value;
}
function caseSummary(txt){
  const a = txt.search(/CASE SUMMARY/i);
  let b = txt.search(/\n\s*Explanatory Notes/i);
  if (a < 0) return { body: txt.slice(0, 60000), found:false };
  if (b < a) b = a + 60000;
  const body = txt.slice(a, b).split("\n").filter(l => !/^\s*CAP\s*$|^\s*Approved\s*$|REL_CAPCP\s*$|^\s*\d+\s*$/.test(l)).join("\n");
  return { body, found:true };
}
function capMeta(txt, name){
  const ver = (txt.match(/Version:\s*([\d.]+)/i) || name.match(/_(\d+\.\d+\.\d+\.\d+)/) || [])[1] || "";
  const date = (txt.match(/Protocol Posting Date:\s*([A-Za-z]+ \d{4})/i) || [])[1] || "";
  const code = (name.match(/^([A-Za-z0-9._]+?)_\d+\.\d+/) || [])[1] || "";
  const title = (txt.match(/Protocol for the Examination of ([^\n]+(?:\n[^\n]+)?)/i) || [])[1] || "";
  return { ver, date, code, title: title.replace(/\s+/g, " ").trim() };
}
const MES = { january:"jan", february:"fev", march:"mar", april:"abr", may:"mai", june:"jun", july:"jul", august:"ago", september:"set", october:"out", november:"nov", december:"dez" };
function capLog(html, cls){ const li = document.createElement("li"); li.className = cls || ""; li.innerHTML = html; $("capLog").prepend(li); return li; }
function mergeKeep(newTxt, old){
  // mantém as linhas @calc, @micro, @diag, @macro, @sinoptico da máscara antiga quando a nova não trouxer
  if (!old) return newTxt;
  const keep = old.split("\n").filter(l => /^@(calc|micro|diag|macro|sinoptico|ajcc)\s/.test(l) && !new RegExp("^@" + l.match(/^@(\w+)/)[1] + "\\s", "m").test(newTxt));
  if (!keep.length) return newTxt;
  const lines = newTxt.split("\n"); const i = lines.findIndex(l => l.startsWith("## ")); lines.splice(i < 0 ? lines.length : i, 0, ...keep);
  return lines.join("\n");
}
/* versão do arquivo × versão da máscara: 1 = arquivo mais novo, 0 = igual, -1 = mais antigo */
function comparaVersao(a, b){
  const x = String(a).split(".").map(Number), y = String(b).split(".").map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++){ const d = (x[i] || 0) - (y[i] || 0); if (d) return Math.sign(d); }
  return 0;
}
/* máscaras do mesmo protocolo do arquivo lido */
function capMascaras(meta){
  const so = t => fold(t).replace(/[^a-z0-9]+/g, ""), cod = so(meta.code); if (!cod) return [];
  return PROTOS.filter(p => so(p.cap.replace(/\d+\.\d+[\s\S]*$/, "")) === cod).map(p => ({ p, ver:(p.cap.match(/\d+(\.\d+){3}/) || [""])[0] }));
}
function capSemIa(li, meta, dt, found, aviso){
  const nome = (meta.code || meta.title || "Protocolo sem código") + (meta.ver ? " " + meta.ver : "") + dt, casam = capMascaras(meta);
  const frase = x => !meta.ver || !x.ver ? `Máscara do mesmo protocolo: ${x.p.titulo}.` : comparaVersao(meta.ver, x.ver) > 0 ? `O arquivo é mais novo que a máscara ${x.p.titulo} (${x.ver}).` : comparaVersao(meta.ver, x.ver) < 0 ? `A máscara ${x.p.titulo} já está numa versão mais nova (${x.ver}).` : `A máscara ${x.p.titulo} já está nesta versão.`;
  li.className = found ? "ok" : ""; li.innerHTML = `<b>${esc(nome)}</b><span class="meta"></span>`;
  li.querySelector(".meta").textContent = (found ? "" : "Não achei o título CASE SUMMARY neste arquivo. ") + (casam.length ? casam.map(frase).join(" ") : meta.code ? "Nenhuma máscara usa este protocolo." : "Não dá para saber qual é o protocolo: use o arquivo com o nome original do CAP (ex.: Breast.Invasive.Res_4.11.0.0.REL_CAPCP.pdf).") + " " + aviso;
  for (const x of casam){ const b = document.createElement("button"); b.className = "btn small"; b.type = "button"; b.textContent = "Abrir no editor · " + x.p.titulo; b.onclick = () => { closeModal("capModal"); abrirEditor(x.p.id); }; li.append(b); }
}
async function importCapFile(file){
  const li = capLog(`<b>${esc(file.name)}</b><span class="meta">lendo o arquivo…</span>`);
  const st = t => li.querySelector(".meta").textContent = t;
  try{
    const name = file.name;
    const raw = /\.pdf$/i.test(name) ? await readPdf(file) : /\.docx$/i.test(name) ? await readDocx(file) : await file.text();
    const { body, found } = caseSummary(raw);
    if (!found) st("Não achei o título CASE SUMMARY; vou usar o início do texto.");
    const meta = capMeta(raw, name);
    const dt = meta.date ? " (" + (MES[meta.date.split(" ")[0].toLowerCase()] || meta.date.split(" ")[0]) + "/" + meta.date.split(" ")[1] + ")" : "";
    capSemIa(li, meta, dt, found, "Para virar máscara, o Gemini traduz o protocolo e você revisa no editor antes de salvar.");
    const conv = document.createElement("button"); conv.className = "btn small primary"; conv.type = "button"; conv.textContent = "Converter com o Gemini";
    conv.onclick = () => { conv.disabled = true; capConverte(li, meta, dt, found, body, conv); }; li.append(conv);
  }catch(e){
    li.className = "err"; st((e && (e.message)) || "Falha ao ler o arquivo.");
  }
}
/* protocolo em inglês → proposta de máscara no editor; só vira máscara quando ela clica em Salvar */
async function capConverte(li, meta, dt, found, body, conv){
  const st = t => li.querySelector(".meta").textContent = t;
  try{
    const capStr = (meta.code || "CAP") + " " + meta.ver + dt;
    const catalog = PROTOS.map(p => `${p.id} | ${p.grupo} · ${p.titulo} | ${p.cap}`).join("\n");
    st("Traduzindo e montando a máscara com o Gemini… (1 a 2 minutos)");
    const prompt = `Converta o CASE SUMMARY deste protocolo do College of American Pathologists (em inglês) para o formato de máscara abaixo, em português do Brasil, com a terminologia usual da patologia brasileira e da OMS.

MÁSCARAS QUE JÁ EXISTEM (id | nome | protocolo):
${catalog}

Se o arquivo for uma versão de uma dessas máscaras (mesmo órgão e mesmo tipo de espécime), use o MESMO @id dela. Se for um protocolo novo, crie um @id curto em minúsculas com hífens.

FORMATO (uma linha por item, sem comentários):
@id <id>
@titulo <Órgão/lesão · Procedimento>
@grupo <Mama|Próstata|Gastrointestinal|Pele|Endócrino|Ginecológico|Urológico|Cabeça e pescoço|Tórax|Partes moles|Hematológico|Sistema nervoso|Outros>
@cap ${capStr}
@fonte PDF oficial do CAP
@micro <p>Microscopia padrão em TEXTO CORRIDO (parágrafos em <p>…</p>), com lacunas de escolha entre chaves.</p>
@nota <nota padrão sobre imuno-histoquímica, teste molecular ou exame complementar indicado pelo protocolo (uma linha por nota; use "@nota?" para notas que não devem vir marcadas)>
${/AJCC[^\n]{0,15}9|Version 9|9th Version/i.test(body) ? "@ajcc versão 9 do AJCC\n" : ""}## <Seção em português, na ordem do CAP: Espécime, Tumor, Margens, Linfonodos regionais, Metástase à distância, Classificação pTNM (AJCC ...), Achados adicionais, Estudos especiais e comentários>
<Rótulo>* : <opção> | <opção> | Outro (especificar)      ← escolha única
<Rótulo>* :: <opção> | <opção>                            ← "select all that apply"
<Rótulo>* : # cm                                          ← número com unidade (use a unidade do CAP)
<Rótulo> : ___                                            ← texto livre / comentário

REGRAS
- Inclua TODOS os elementos do case summary, na mesma ordem. Os que NÃO começam com "+" são obrigatórios: marque com "*". Os "(required only if applicable)" NÃO levam "*"; ponha a condição entre parênteses no rótulo, ex.: "(só tumores retais)". Os "+" (opcionais) entram sem "*".
- Traduza as opções fielmente. Opções com "(specify)" ou com linha "_____" terminam com "(especificar)". Omita "Cannot be determined" só quando ele não tiver sentido clínico; em geral mantenha como "Não pode ser determinado".
- Blocos "Exact number / At least" de linfonodos viram números. Use EXATAMENTE estes rótulos quando existirem: "Estado dos linfonodos regionais", "Linfonodos comprometidos", "Total de linfonodos examinados", "Extensão tumoral", "Tipo histológico", "Grau histológico", "Tamanho do tumor (maior dimensão)", "Depósitos tumorais", "Descritor TNM", "pT", "Sufixo T", "pN", "pM".
- "pT", "pN" e "pM": uma opção por categoria, no formato "código = definição traduzida do CAP" (ex.: "pT3 = Tumor invade através da muscular própria até os tecidos pericolorretais"); "pT not assigned" vira "pT não atribuído = Não pode ser determinado…"; subcategoria indeterminada vira "pT4 (subcategoria indeterminada) = …".
- "@micro": escreva a microscopia padrão como um patologista brasileiro escreveria o laudo (frases completas, texto corrido, sem formato de lista), cobrindo tipo histológico, grau, tamanho, extensão, invasões, margens e linfonodos. Cada dado variável vira uma lacuna: {opção 1|opção 2|opção 3} para escolha única, {+opção 1|opção 2} para várias, {#cm} ou {#mm} ou {#%} ou {#} para número, {__} para texto livre, e "__" dentro de uma opção para um trecho a completar (ex.: {livres|comprometidas (margem __)}). Use as opções do próprio protocolo, redigidas para caber na frase. Não use chaves, "|" ou "<" fora dessas regras. Tudo numa única linha.
- "@nota": inclua notas padrão para os biomarcadores, testes moleculares ou exames complementares recomendados pelo protocolo (seção SPECIAL STUDIES / Biomarker); se não houver, não inclua @nota.
- Não use ":" dentro de rótulos nem de opções. Não use "|" fora das listas. Sem linhas em branco dentro das seções.

CASE SUMMARY:
"""${body.slice(0, 70000)}"""

Responda só com a máscara, começando por @id.`;
    const { text } = await sample(prompt);
    let txt = text.replace(/^```\w*\n?/, "").replace(/```\s*$/, "").trim();
    txt = txt.slice(Math.max(0, txt.indexOf("@id")));
    let p = parseProto(txt);
    if (!p.id || !/^[\w-]+$/.test(p.id) || allFields(p).length < 5) throw new Error("A conversão não gerou uma máscara válida. Tente de novo ou envie a versão Word.");
    const old = PROTOS.find(x => x.id === p.id);
    txt = mergeKeep(txt, old && old.texto);
    p = parseProto(txt); const n = allFields(p).length, req = allFields(p).filter(f => f.req).length;
    li.className = "ok";
    li.innerHTML = `<b>${esc(p.grupo + " · " + p.titulo)}</b><span class="meta">Proposta do Gemini: ${esc(p.cap)} · ${n} itens (${req} obrigatórios)${old ? ` · atualiza a máscara atual (${esc(old.cap)})` : " · máscara nova"}. Nada foi salvo: revise e clique em Salvar no editor.</span>`;
    const b = document.createElement("button"); b.className = "btn small primary"; b.type = "button"; b.textContent = "Revisar no editor"; b.onclick = () => { closeModal("capModal"); abrirProposta(p.id, txt); }; li.append(b);
  }catch(e){
    capSemIa(li, meta, dt, found, errMsg(e)); conv.disabled = false; li.className = "err"; li.append(conv);
  }
}
$("capUpBtn").onclick = () => { closeModal("protoModal"); openModal("capModal"); };
$("capPick").onclick = () => $("capFile").click();
$("capFile").onchange = async () => {
  const files = [...$("capFile").files]; $("capFile").value = "";
  for (const f of files) await importCapFile(f);
};
$("capModal").addEventListener("dragover", e => e.preventDefault());
$("capModal").addEventListener("drop", async e => { e.preventDefault(); for (const f of [...e.dataTransfer.files]) await importCapFile(f); });

/* Editor de máscaras e importador do CAP nos modais da casca. A lógica é do motor (07-editor-mascaras.js, 07-importador-cap.js). */
initMBar();
for (const id of ["protoModal", "capModal", "addModal"]) bindBackdropClose($(id), () => closeModal(id));
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  for (const id of ["addModal", "capModal", "protoModal"]) if (!$(id).hidden){ if (e.target.closest?.(".notas, .gap-pop")) return; closeModal(id); e.stopPropagation(); return; }
}, true);
function abrirEditor(id){ openProtoEditor(id || current.id); openModal("protoModal"); $("mTitulo").focus(); }
/* botão direito na máscara abre a edição, como no site Laudos */
$("exams").addEventListener("contextmenu", e => { const b = e.target.closest(".exam"); if (b){ e.preventDefault(); abrirEditor(b.dataset.id); } });
$("mascBtn").onclick = () => abrirEditor();
/* ================= Gemini pela ponte local: único caminho de saída do texto ================= */
/* Só corre quando ela pede. O texto passa por semIdentificadores antes de sair e a resposta volta com os dados no lugar. */
const IA_FECHADA = "O Gemini não está ligado neste computador (ponte local fechada). Abra a ponte e tente de novo; o resto do site funciona normalmente.";
/* a ponte só existe no computador com o Antigravity: no celular e no tablet nem tenta */
const SEM_TECLADO = matchMedia("(pointer:coarse)").matches && !matchMedia("(any-pointer:fine)").matches;
const IA_CELULAR = "O Gemini só funciona no computador com o Antigravity aberto. Aqui, o resto do site funciona normalmente.";
const IA_ILEGIVEL = "O Gemini respondeu em um formato que não deu para ler. Nada foi mudado. Tente de novo.";
const errMsg = e => e && (e.name === "AbortError" || e.code === "cancelled") ? "Pedido cancelado." : e && e.code === "ponte_indisponivel" ? (SEM_TECLADO ? IA_CELULAR : IA_FECHADA) : e && e.code === "empty_completion" ? "O Gemini devolveu uma resposta vazia. Tente de novo." : (e && e.message) || "O Gemini não respondeu. Tente de novo.";
/* opts.cru: devolve sem repor os dados retirados (para o que vai ser guardado) */
sample = async (texto, opts = {}) => {
  const ponte = SEM_TECLADO ? null : await window.claude.use("sample"); if (!ponte) throw Object.assign(new Error(IA_FECHADA), { code:"ponte_indisponivel" });
  const mapa = [], r = await ponte(semIdentificadores(texto, mapa), { modelTier: opts.modelTier || "balanced", signal: opts.signal });
  return { text: opts.cru ? r.text : repoeDados(r.text, mapa) };
};
sample.json = async (texto, opts) => { const j = jsonDaIA((await sample(texto, opts)).text); if (!j) throw new Error(IA_ILEGIVEL); return j; };
/* ---------- regras de estilo dela ---------- */
let rules = [];
const rulesBlock = () => rules.length ? "REGRAS DE ESTILO DA MÉDICA (siga sempre):\n" + rules.map(r => "- " + r.texto).join("\n") : "";
async function guardaRegra(texto, origem){
  const t = semIdentificadores(String(texto).trim()); if (!t || /\[dado \d+\]/.test(t) || rules.some(r => fold(r.texto) === fold(t)) || !db) return false;
  await db.collection("regras").add({ texto:t, ...(origem ? { origem } : {}), criadoEm:nowIso() }); return true;
}
/* ================= a folha em linhas numeradas ================= */
/* pedaços de texto e lacunas de uma linha; cada lacuna vale um caractere reservado (26-ia-nucleo.js) */
function pedacosDaLinha(el){
  const segs = [], gaps = []; let texto = "";
  const anda = n => { for (const c of n.childNodes){
    if (c.nodeType === 3){ const v = c.nodeValue.replace(/[ \n]/g, " "); if (v) segs.push({ no:c, ini:texto.length, fim:texto.length + v.length }); texto += v; }
    else if (c.nodeType !== 1 || c.tagName === "BR") continue;
    else if (c.classList.contains("gap")){ segs.push({ no:c, gap:true, ini:texto.length, fim:texto.length + 1 }); texto += String.fromCharCode(LAC0 + gaps.push(c) - 1); }
    else anda(c);
  } };
  anda(el); return { segs, gaps, texto };
}
function linhasDaFolha(){
  const out = []; let n = 0;
  for (const b of sheet.children){
    const s = b.dataset.s || "", miolo = "p,div,li";
    if (s === "refs" || s === "cons") continue;
    if (b.tagName === "TABLE"){ out.push({ fixa:[...b.rows].map(r => [...r.cells].map(c => c.textContent.trim()).join(" | ")).join("\n") }); continue; }
    for (const el of b.querySelector(miolo) ? [...b.querySelectorAll(miolo)].filter(x => !x.querySelector(miolo)) : [b]){
      const p = pedacosDaLinha(el), texto = p.texto.trim();
      if (s === "tit" || isHeading(texto)){ if (texto) out.push({ fixa:"## " + texto }); continue; }
      if (!texto && !["macro", "micro", "diag"].includes(s)) continue;
      out.push({ n:++n, el, s, texto, desloca:p.texto.length - p.texto.trimStart().length, valores:p.gaps.map(gapVal), presas:p.gaps.flatMap((g, i) => g.dataset.c ? [i] : []) });
    }
  }
  return out;
}
const linhasParaPedido = ls => ls.map(l => l.n ? `L${l.n} ${linhaParaIA(l.texto, l.valores) || "(vazia)"}` : l.fixa).join("\n");
/* lacuna que pede grau, escore ou estadiamento fica de fora: a escolha é dela */
const LACUNA_DE_GRAU = /(?:\bp[TNM]|grau(?: \p{L}+)*|isup|gleason[^.]*|nottingham[^.]*|escores?[^.]*|est[áa]dio|figo|t[úu]bulos|pleomorfismo|mitoses)[^\p{L}]*$/iu;
function lacunasAbertas(){
  return [...sheet.querySelectorAll(".gap:not(.filled)")].map((g, i) => {
    const o = parseGap(g.dataset.g), par = g.closest("p,div,li") || sheet, r = document.createRange(); r.setStart(par, 0); r.setEndBefore(g);
    const antes = r.toString().replace(/\s+/g, " ").slice(-70).trim();
    return { id:"G" + (i + 1), el:g, opts:(o.opts || []).filter(x => !/^_*$/.test(x)), tipo:o.type, livre:o.type === "text" || o.type === "many" || !!o.other, unidade:o.unit || "", valor:"", antes, trava:LACUNA_DE_GRAU.test(antes) || CAMPO_CALCULADO.test(g.dataset.c || "") };
  });
}
const rotulosCalculados = () => new Set([...calcList().map(s => s.label), ...Object.keys(src).filter(k => src[k] === "calc")]);
function camposParaPedido(){
  const calc = rotulosCalculados();
  return allFields(cur).map((f, i) => CAMPO_CALCULADO.test(f.label) || calc.has(f.label) ? "" : `F${i} | ${f.label} | ${f.type === "num" ? "número" + (f.unit ? " em " + f.unit : "") : f.type === "text" ? "texto livre" : (f.multi ? "várias: " : "uma: ") + f.opts.join(" / ")} | ${displayVal(f) || "vazio"}`).filter(Boolean).join("\n");
}
/* troca o texto de uma linha mexendo só no que mudou: negrito, lacunas e o resto ficam como estão */
function reescreveLinha(l, para){
  const gaps = pedacosDaLinha(l.el).gaps;
  const monta = t => { const f = document.createDocumentFragment(); let s = ""; for (const ch of t){ if (ehLac(ch) && gaps[ch.charCodeAt(0) - LAC0]){ if (s) f.append(s); s = ""; f.append(gaps[ch.charCodeAt(0) - LAC0]); } else s += ch; } if (s) f.append(s); return f; };
  for (const t of trocasDaLinha(l.texto, para).reverse()){
    const ini = t.ini + l.desloca, fim = t.fim + l.desloca, segs = pedacosDaLinha(l.el).segs;
    for (const s of segs) if (s.fim > ini && s.ini < fim){ if (s.gap) s.no.remove(); else s.no.deleteData(Math.max(ini, s.ini) - s.ini, Math.min(fim, s.fim) - Math.max(ini, s.ini)); }
    if (!t.novo) continue;
    const dentro = segs.find(s => !s.gap && s.no.isConnected && s.ini <= ini && s.fim > ini) || segs.filter(s => !s.gap && s.no.isConnected && s.fim === ini).pop(), novo = monta(t.novo);
    if (dentro){ const r = document.createRange(); r.setStart(dentro.no, Math.min(ini - dentro.ini, dentro.no.length)); r.collapse(true); r.insertNode(novo); }
    else { const depois = segs.find(s => s.no.isConnected && s.ini >= fim); if (depois) depois.no.before(novo); else { l.el.querySelectorAll(":scope > br").forEach(b => b.remove()); l.el.append(novo); } }
  }
  l.el.normalize(); if (!l.el.textContent.trim() && !l.el.querySelector("br,.gap")) l.el.innerHTML = "<br>";
}
/* ================= painel Conversar com a IA (F6) ================= */
(() => {
  "use strict";
  const ui = window.tutuV2, el = ui.el, button = ui.button, $id = id => document.getElementById(id);
  const estados = new Map();                                   // por aba: { hist, prop, aviso }
  const doCaso = () => { const id = ui.activeId(); if (!estados.has(id)) estados.set(id, { hist:[], prop:[], aviso:"" }); return estados.get(id); };
  let modo = "editar", ctl = null;
  const MODOS = {
    editar: { nome:"Editar laudo", dica:"Peça um ajuste no laudo… ex.: \"a lateralidade é esquerda\", \"descreve necrose focal\", \"melhora a redação da microscopia\".", chips:[["Sugerir diagnóstico", () => pede("diagnostico")], ["Conferir laudo", () => confere()], ["Melhorar redação", "Melhore a redação da microscopia sem mudar nenhum achado."], ["Revisar português", "Corrija ortografia, concordância e pontuação, sem mudar o conteúdo."]] },
    montar: { nome:"Montar rascunho", dica:"Escreva ou cole os achados soltos… ex.: \"setorectomia direita, CDIS associado, margens livres a 4 mm, 3 linfonodos sem metástase\".", chips:[] },
    chat: { nome:"Conversar", dica:"Converse sobre o caso… ex.: \"quais diferenciais valem a pena?\", \"como descrever melhor?\"", chips:[["Diferenciais", "Quais diagnósticos diferenciais valem a pena citar ou afastar neste caso?"], ["Como descrever?", "Qual a melhor forma de descrever estes achados na microscopia?"], ["Que marcadores pedir?", "Que painel de imuno-histoquímica você pediria neste caso, e por quê?"]] }
  };
  const box = el("section", { id:"conversaBox", class:"conversa", "aria-label":"Conversar com a IA", hidden:"" });
  const texto = el("textarea", { id:"conversaTexto", rows:"2", "aria-label":"Pedido para o Gemini" });
  const msg = el("p", { id:"conversaMsg", role:"status", "aria-live":"polite" });
  const enviar = button("Enviar", () => ctl ? ctl.abort() : manda(), { id:"conversaEnviar", title:"Enviar · Enter" });
  const cab = el("div", { class:"conversa-cab" }), esq = el("div", { class:"conversa-cab-esq" }), dir = el("div", { class:"conversa-cab-dir" });
  const modos = el("div", { class:"conversa-modos", role:"tablist", "aria-label":"Modo do painel" });
  for (const [k, m] of Object.entries(MODOS)) modos.append(button(m.nome, () => poeModo(k), { id:"conversaModo-" + k, class:"conversa-modo", role:"tab", "aria-selected":"false" }));
  const limpar = button("Limpar", () => { const c = doCaso(); modo === "chat" ? c.hist = [] : (c.prop = [], c.aviso = ""); dizer(""); desenha(); }, { id:"conversaLimparChat", class:"conversa-limpar", hidden:"" });
  esq.append(el("b", {}, "Gemini"), el("kbd", { class:"conversa-kbd" }, "F6"), modos);
  dir.append(limpar, button("×", () => { abrir(false); focusSheet(); }, { id:"conversaFechar", "aria-label":"Fechar", title:"Fechar · Esc" })); cab.append(esq, dir);
  const hist = el("div", { id:"conversaHist", class:"conversa-hist", hidden:"" }), prop = el("div", { id:"conversaProp", class:"conversa-hist", "aria-label":"Propostas do Gemini", hidden:"" }), chips = el("div", { class:"conversa-chips", role:"group", "aria-label":"Pedidos prontos" });
  const wrap = el("div", { class:"conversa-input-wrap" }), bar = el("div", { class:"conversa-bar" }), be = el("div", { class:"conversa-bar-esq" }), body = el("div", { class:"conversa-body" });
  be.append(el("span", { class:"conversa-dica" }, "Enter envia · Shift+Enter linha · F9 desfaz · CPF, datas e prontuário são retirados; não escreva nome solto")); bar.append(be, enviar); wrap.append(texto, bar);
  body.append(hist, prop, chips, wrap, msg); box.append(cab, body); document.body.append(box);
  const abrirBtn = button("Conversar", () => abrir(box.hidden), { id:"conversaAbrir", title:"Conversar com a IA · F6", "aria-pressed":"false" });
  ui.actionIcon(abrirBtn, "Conversar com a IA · F6", "M4 5h16v11H9l-5 4V5ZM8 9.5h8M8 12.5h5"); $id("copiar").after(abrirBtn);
  const dizer = (t, ruim) => { msg.textContent = t; msg.style.color = ruim ? "var(--crit)" : ""; };
  const cresce = () => { texto.style.height = "auto"; texto.style.height = Math.min(Math.max(180, innerHeight * .45), Math.max(76, texto.scrollHeight)) + "px"; };
  texto.addEventListener("input", cresce);
  texto.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey && !e.altKey){ e.preventDefault(); e.stopPropagation(); if (!ctl) manda(); }
    else if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); abrir(false); focusSheet(); }
  });
  // em tela larga fica sobre a folha, sem encostar no checklist
  const encaixa = () => { const r = $id("laudoBox").getBoundingClientRect(), largo = innerWidth >= 1024 && r.width >= 560; Object.assign(box.style, largo ? { left:r.left + "px", width:r.width + "px", transform:"none" } : { left:"", width:"", transform:"" }); };
  new ResizeObserver(encaixa).observe($id("laudoBox")); addEventListener("resize", encaixa);
  function abrir(on){ if (on) encaixa(); box.hidden = !on; abrirBtn.setAttribute("aria-pressed", String(!!on)); if (on){ desenha(); cresce(); if (SEM_TECLADO) dizer(IA_CELULAR, true); else texto.focus(); } }
  function poeModo(k){
    modo = k; for (const b of modos.children) b.setAttribute("aria-selected", String(b.id === "conversaModo-" + k));
    texto.placeholder = MODOS[k].dica;
    chips.replaceChildren(...MODOS[k].chips.map(([n, a]) => button(n, typeof a === "function" ? a : () => { texto.value = a; cresce(); texto.focus(); }, { class:"conversa-chip" }))); chips.hidden = !MODOS[k].chips.length;
    desenha();
  }
  /* ---------- pedidos ---------- */
  const mascara = () => current && current.id && cur ? `${cur.grupo} · ${cur.titulo} (${cur.cap})` : "laudo livre, sem máscara";
  async function corre(aviso, faz){
    if (ctl) return; ctl = new AbortController(); const caso = doCaso(), t0 = performance.now(); enviar.textContent = "Parar"; dizer(aviso);
    try{ const t = await faz(ctl.signal, caso); dizer(`${t} · ${((performance.now() - t0) / 1000).toFixed(1).replace(".", ",")} s`); return true; }
    catch(e){ dizer(errMsg(e), true); return false; }
    finally{ ctl = null; enviar.textContent = "Enviar"; desenha(); }
  }
  async function pede(tipo, pedido = ""){
    if (!cur || !sheetHasContent()){ dizer("Abra uma máscara ou escreva um laudo na folha primeiro.", true); return false; }
    const ls = linhasDaFolha(), gs = tipo === "diagnostico" ? [] : lacunasAbertas(), semDiag = tipo === "diagnostico" && !ls.some(l => l.s === "diag");
    if (semDiag){ dizer("Esta folha não tem a seção DIAGNÓSTICO.", true); return false; }
    return corre(tipo === "diagnostico" ? "O Gemini está lendo o caso…" : tipo === "montar" ? "Montando o rascunho…" : "Preparando a proposta…", async (signal, caso) => {
      const j = await sample.json(pedidoDeAjuste({ modo:tipo, mascara:mascara(), linhas:linhasParaPedido(ls), regras:rulesBlock(), pedido,
        campos: tipo === "diagnostico" ? "" : camposParaPedido(), lacunas: gs.filter(g => !g.trava).map(g => `${g.id} | …${g.antes} | ${g.tipo === "num" ? "número" + (g.unidade ? " em " + g.unidade : "") : g.opts.join(" / ") || "texto livre"}`).join("\n") }), { signal });
      const r = lerProposta(j, { linhas:ls.filter(l => l.n), campos:allFields(cur), lacunas:gs, vals, calc:rotulosCalculados(), so:tipo === "diagnostico" ? ["diag"] : null });
      if (!r) throw new Error(IA_ILEGIVEL);
      if (tipo === "diagnostico" && cfg.caps) for (const x of r.itens) x.para = capsDiag(x.para);
      for (const x of r.itens) if (x.tipo === "lacuna") x.el = gs.find(g => g.id === x.id).el;
      caso.prop = r.itens; caso.aviso = r.mensagem;
      const bons = r.itens.filter(x => !x.trava).length, calc = r.fora.includes("calculado") ? " pT, pN e grau ficam por conta do cálculo." : "";
      return (bons ? `${bons} ${bons === 1 ? "proposta" : "propostas"} para você aceitar ou recusar.` : "Nenhuma mudança para propor.") + calc;
    });
  }
  async function confere(){
    if (!sheetHasContent()){ dizer("Abra uma máscara ou escreva um laudo na folha primeiro.", true); return false; }
    const ls = linhasDaFolha(), faltam = cur && !isRoutine(cur) ? allFields(cur).filter(f => f.req && visivel(f) && !isFilled(f)).map(f => f.label).join("; ") : "";
    return corre("O Gemini está conferindo o laudo…", async (signal, caso) => {
      const itens = lerConferencia(await sample.json(pedidoDeConferencia({ mascara:mascara(), linhas:linhasParaPedido(ls), faltam, regras:rulesBlock() }), { signal }), ls.filter(l => l.n)); if (!itens) throw new Error(IA_ILEGIVEL);
      caso.prop = itens; caso.aviso = ""; return itens.length ? `${itens.length} ${itens.length === 1 ? "ponto" : "pontos"} para revisar` : "Conferido: nada a corrigir";
    });
  }
  async function manda(){
    const pedido = texto.value.trim(); if (!pedido){ dizer(modo === "montar" ? "Escreva os achados primeiro." : "Escreva o pedido primeiro."); texto.focus(); return; }
    if (modo !== "chat"){ if (await pede(modo, pedido)){ texto.value = ""; cresce(); } return; }
    const caso = doCaso(); caso.hist.push({ role:"user", text:pedido }); desenha();
    const ok = await corre("O Gemini está respondendo…", async signal => {
      const { text } = await sample(pedidoDeConversa({ mascara:mascara(), linhas:sheetHasContent() ? linhasParaPedido(linhasDaFolha()) : "", historico:caso.hist.slice(-9, -1), pedido }), { signal });
      caso.hist.push({ role:"assistant", text:text.trim() }); return "Respondido";
    });
    if (ok){ texto.value = ""; cresce(); } else { caso.hist.pop(); desenha(); }
  }
  /* ---------- propostas ---------- */
  const acha = x => { const ls = linhasDaFolha().filter(l => l.n && l.texto === x.de); return ls.find(l => l.n === x.n) || (ls.length === 1 ? ls[0] : null); };
  function brilha(n){ if (!n || !n.isConnected) return; n.classList.add("conversa-flash"); setTimeout(() => { n.classList.remove("conversa-flash"); if (!n.className) n.removeAttribute("class"); }, 2400); n.scrollIntoView({ block:"nearest" }); }
  function aceita(x){
    if (x.trava || x.feito) return false;
    const VELHA = "A linha mudou depois do pedido. Peça de novo."; guardaEdicao();
    if (x.tipo === "campo"){
      const f = allFields(cur).find(f => f.label === x.rotulo); if (!f || rotulosCalculados().has(f.label)) return false;
      const agora = vals[f.label]; if ((agora == null ? "" : [].concat(agora).join("; ")) !== x.de){ x.erro = "Esse campo mudou depois do pedido. Peça de novo."; return false; }
      setVal(f, x.valor, "ai"); if (x.espec) spec[f.label + "|" + x.espec.opcao] = x.espec.texto;
      redesenhaLinhas([f.label, ...recalcula()]); refreshState(); folhaViva("Gemini: " + f.label);
    } else if (x.tipo === "lacuna"){
      if (!x.el.isConnected || x.el.dataset.f){ x.erro = "Essa lacuna já mudou."; return false; }
      setGap(x.el, x.para); brilha(x.el.closest("p,li,div"));
    } else {
      const l = acha(x); if (!l){ x.erro = VELHA; return false; }
      let alvo = l.el;
      if (x.tipo === "linha") reescreveLinha(l, x.para);
      else if (x.tipo === "apaga") alvo.remove();
      else { alvo = elDoHtml(`<p style="${PSTYLE}">${esc(x.para)}</p>`); if (l.s) alvo.dataset.s = l.s; l.el.after(alvo); }
      aplicaChecklist(); mostraOfertas(); pushVersion("Gemini: " + (x.categoria || "ajuste aceito")); scheduleCaseSave(); brilha(alvo);
    }
    x.feito = "Aceito"; return true;
  }
  const textoVisivel = (t, x) => { const l = x.tipo === "linha" ? acha(x) : null; return [...t].map(ch => ehLac(ch) ? (l && l.valores[ch.charCodeAt(0) - LAC0]) || "[a escolher]" : ch).join(""); };
  function cartao(x){
    const c = el("div", { class:"rv-card " + (x.inverte ? "inverte " : "") + (x.trava || x.inverte ? "crit" : x.tipo === "aviso" || x.obrig ? "warn" : "ok") + (x.feito ? " done" : "") }), corpo = el("div"), top = el("div", { class:"rv-top" }), d = el("div", { class:"rv-diff" }), act = el("div", { class:"rv-act" });
    const ONDE = { macro:"Macroscopia", micro:"Microscopia", diag:"Diagnóstico", nota:"Nota", syn:"Resumo" }, l = x.n && linhasDaFolha().find(l => l.n === x.n);
    top.append(el("b", {}, x.categoria || (x.tipo === "campo" ? "Checklist: " + x.rotulo : x.tipo === "lacuna" ? "Lacuna" : x.tipo === "insere" ? "Linha nova" : x.tipo === "apaga" ? "Apagar a linha" : (l && ONDE[l.s]) || "Laudo")));
    if (x.inverte) top.append(el("span", { class:"tag t-crit" }, "inverte o sentido"));
    if (x.obrig) top.append(el("span", { class:"tag t-warn" }, "obrigatório")); if (x.feito) top.append(el("span", { class:"tag t-ok" }, x.feito));
    if (x.tipo === "linha") for (const k of diffLinha(x.de, x.para)) d.append(k.t === "eq" ? textoVisivel(k.s, x) : el(k.t === "del" ? "del" : "ins", {}, textoVisivel(k.s, x)));
    else { if (x.tipo === "lacuna") d.append("…" + x.antes + " "); if (x.de && x.tipo !== "insere") d.append(el("del", {}, textoVisivel(x.de, x)), " "); if (x.para) d.append(el("ins", {}, x.para)); }
    corpo.append(top, d); for (const t of [x.motivo, x.inverte && !x.feito && !x.trava ? "O achado passa de um lado para o outro: confira na lâmina antes de aceitar." : "", x.trava, x.erro]) if (t) corpo.append(el("div", { class:"rv-why" }, t));
    if (!x.feito && !x.trava && x.tipo !== "aviso") act.append(button("Aceitar", () => { aceita(x); desenha(); }, { class:"btn small primary" }), button("Recusar", () => { x.feito = "Recusado"; desenha(); }, { class:"btn small" }));
    c.append(corpo, act); return c;
  }
  function desenha(){
    if (box.hidden) return; const caso = doCaso(), chat = modo === "chat", rol = prop.scrollTop;
    hist.hidden = !chat || !caso.hist.length; prop.hidden = chat || !caso.prop.length && !caso.aviso; limpar.hidden = chat ? hist.hidden : prop.hidden;
    if (!hist.hidden){
      hist.replaceChildren(...caso.hist.map(h => {
        const c = el("div", { class:"conversa-msg conversa-msg-" + (h.role === "user" ? "user" : "ia") }), t = el("div", { class:"conversa-msg-txt" }, h.role === "user" ? h.text : ""); c.append(t);
        if (h.role !== "user"){ poeHtml(t, markdownDaConversa(h.text)); const r = el("div", { class:"conversa-msg-rod" }); r.append(button("Propor no laudo", () => { poeModo("editar"); pede("editar", "Aplique no laudo a orientação a seguir, só no que couber:\n" + h.text.slice(0, 1800)); }, { class:"conversa-aplicar" })); c.append(r); }
        return c;
      })); hist.scrollTop = hist.scrollHeight;
    }
    if (!prop.hidden){
      const abertas = caso.prop.filter(x => !x.trava && !x.feito && x.tipo !== "aviso"), bons = abertas.filter(x => !x.muda), topo = el("div", { class:"rv-top" });
      if (caso.aviso) topo.append(el("span", { class:"conversa-msg-meta" }, caso.aviso));
      if (bons.length > 1) topo.append(button(`Aceitar as ${bons.length}`, () => { for (const x of bons) aceita(x); desenha(); }, { id:"conversaAceitaTudo", class:"btn small" }));
      if (abertas.length > bons.length) topo.append(el("span", { class:"conversa-msg-meta inverte-aviso" }, abertas.length - bons.length === 1 ? "1 muda o que já está escrito: aceite no próprio cartão" : `${abertas.length - bons.length} mudam o que já está escrito: aceite em cada cartão`));
      prop.replaceChildren(...(topo.childNodes.length ? [topo] : []), ...caso.prop.map(cartao)); prop.scrollTop = rol;
    }
  }
  const pinta = desenhaPainel; desenhaPainel = () => { pinta(); desenha(); };      // troca de aba ou de versão: as propostas são as daquele caso
  // as ações do rodapé e da busca (102-v2-commands.js) chamam por aqui
  ui.conversa = { abrir, modo:poeModo, alterna:() => abrir(box.hidden), montar:() => { abrir(true); poeModo("montar"); texto.focus(); },
    diagnostico:() => { abrir(true); poeModo("editar"); pede("diagnostico"); }, conferir:() => { abrir(true); poeModo("editar"); confere(); } };
  poeModo("editar");
  /* ---------- regras de estilo nas configurações ---------- */
  const card = el("section"), lista = el("ul", { id:"ruleList", class:"rules" }), nova = el("input", { id:"novaRegra", class:"field", type:"text", "aria-label":"Nova regra de estilo", placeholder:"Ex.: escrever sempre \"não identificada\" em vez de \"ausente\"" }), linha = el("div", { class:"v2-set-actions" });
  const poeRegra = async () => { if (!nova.value.trim()){ nova.focus(); return; } const ok = await guardaRegra(nova.value).catch(() => false); if (ok) nova.value = ""; else setStatus("A regra não foi salva: já existe ou traz dado de paciente.", "err"); };
  nova.onkeydown = e => { if (e.key === "Enter"){ e.preventDefault(); poeRegra(); } }; linha.append(nova, button("Adicionar", poeRegra, { id:"addRegra", class:"btn" }));
  card.append(el("h3", {}, "Estilo do laudo"), el("p", { class:"hint" }, "O Gemini segue estas regras nas propostas. As aprendidas no Corretor só entram aqui depois que você aceita."), linha, lista); ui.addSetting(card, "ferramentas");
  bancoPronto.then(() => db.collection("regras").orderBy("criadoEm").onSnapshot(s => {
    rules = s.docs.map(d => ({ id:d.id, ...d.data() }));
    lista.replaceChildren(...rules.map(r => { const li = el("li"); li.append(el("span", {}, r.texto + (r.origem === "aprendida" ? " · aprendida" : "")), button("Excluir", () => db.doc("regras/" + r.id).delete().catch(() => {}), { class:"btn small" })); return li; }));
  }, () => {})).catch(() => {});
})();

/* Corretor: o texto dela × o do preceptor, ou duas versões do laudo da tela. A comparação é local; só "Aprender estilo" usa o Gemini. */
(() => {
  "use strict";
  const ui = window.tutuV2, el = ui.el, button = ui.button;
  const dlg = el("dialog", { id:"corretorFlutuante", class:"corretor-flutuante", "aria-labelledby":"corretorTitulo" }), painel = el("section", { id:"rightPanelCorretor", class:"v2-panel" });
  const cab = el("header", { class:"corretor-cab" }), esq = el("div", { class:"corretor-esq" }), dir = el("div", { class:"corretor-dir" });
  cab.append(el("h2", { id:"corretorTitulo" }, "Corretor · seu texto × revisão"), button("×", () => dlg.close(), { id:"corretorFechar", class:"corretor-fechar", "aria-label":"Fechar Corretor", title:"Fechar (Esc)" }));
  const area = (id, rotulo) => { const l = el("label", { class:"cor-campo" }, rotulo), t = el("textarea", { id, class:"field", rows:"6", spellcheck:"false" }); l.append(t); return [l, t]; };
  const [la, A] = area("corA", "Seu texto"), [lb, B] = area("corB", "Versão revisada");
  const status = el("p", { id:"corMsg", class:"meta", role:"status" }), saida = el("div", { id:"corSaida" }), aprendido = el("div", { id:"corRegras" }), lista = el("div", { id:"corretorLista" }), filtro = el("input", { id:"corBusca", type:"search", class:"field", placeholder:"Buscar nos pares salvos", "aria-label":"Buscar nos pares salvos" });
  const dizer = (t, ruim) => { status.textContent = t || ""; status.style.color = ruim ? "var(--crit)" : ""; };
  const salvar = button("Salvar par", guarda, { id:"corSalvar", class:"btn small", disabled:"" }), ensinar = button("Aprender estilo", aprende, { id:"corEnsinar", class:"btn small", disabled:"", title:"O Gemini lê as duas versões e propõe regras; nada é salvo sem você aceitar" });
  const b1 = el("div", { class:"corretor-actions" }), b2 = el("div", { class:"corretor-actions" }), daTela = t => { t.value = folhaParaCopia(sheet.innerHTML).texto; velho(); };
  b1.append(button("Usar o laudo da tela", () => daTela(A), { id:"corTela", class:"btn small" }), button("Limpar", () => { A.value = B.value = ""; velho(); dizer(""); A.focus(); }, { id:"corLimpar", class:"btn small" }));
  b2.append(button("Comparar", compara, { id:"corComparar", class:"btn small primary" }), salvar, ensinar);
  const vA = el("select", { id:"corVerA", class:"field", "aria-label":"Versão de antes" }), vB = el("select", { id:"corVerB", class:"field", "aria-label":"Versão de depois" }), vers = el("div", { class:"corretor-actions", id:"corVersoes" });
  vers.append(el("span", { class:"meta" }, "Versões do laudo da tela:"), vA, vB);
  esq.append(b1, la, lb, b2, vers, status, el("h3", {}, "Pares salvos"), filtro, lista); dir.append(saida, aprendido); painel.append(cab, esq, dir); dlg.append(painel); document.body.append(dlg);
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  let pares = [], atual = null, ouvindo = false;
  function velho(){ atual = null; salvar.disabled = ensinar.disabled = true; saida.replaceChildren(); aprendido.replaceChildren(); }
  A.oninput = B.oninput = velho; filtro.oninput = desenhaLista;
  function tabela(titulo, linhas){
    const t = el("table"), h = el("thead"), tr = el("tr"), b = el("tbody"); tr.append(el("th", { scope:"col" }, "Saiu"), el("th", { scope:"col" }, "Entrou")); h.append(tr);
    for (const m of linhas){ const r = el("tr"); r.append(el("td", {}, m.de || "—"), el("td", {}, m.para || "—")); b.append(r); } t.append(h, b); return [el("h3", {}, titulo), t];
  }
  function compara(){
    const antes = A.value.trim(), depois = B.value.trim(); if (!antes || !depois){ velho(); dizer("Cole os dois textos para comparar.", true); return; }
    const an = corretorAnalisar(antes, depois); atual = { antes, depois, an }; saida.replaceChildren(); aprendido.replaceChildren(); salvar.disabled = ensinar.disabled = !an.mudancas;
    if (!an.mudancas){ dizer("Os dois textos são iguais, palavra por palavra."); return; }
    dizer(`${an.mudancas} mudança(s): ${an.removidas} palavra(s) tirada(s), ${an.adicionadas} acrescentada(s).` + (an.aproximado ? " Texto muito longo: comparado por frase." : ""));
    for (const s of an.secoes){
      const d = el("div", { class:"corretor-diff" }); s.tokens.forEach((k, i) => d.append(k.t === "eq" ? k.s : el(k.t === "del" ? "del" : "span", { class:k.t === "del" ? "rm" : "chg" }, k.s), i < s.tokens.length - 1 ? " " : ""));
      if (an.secoes.length > 1) saida.append(el("h4", {}, s.nome)); saida.append(d);
    }
    saida.append(...tabela("O que mudou", an.secoes.flatMap(s => s.mudancas).slice(0, 60)));
  }
  async function guarda(){
    if (!atual) return; const { antes, depois, an } = atual, ja = pares.find(p => p.antes === antes && p.depois === depois), id = ja ? ja.id : crypto.randomUUID(), agora = nowIso();
    try{
      await db.doc("corretor/" + id).set({ antes, depois, secoes:an.secoes.filter(s => s.mudancas.length).map(s => s.nome), nMudancas:an.mudancas, criadoEm:ja ? ja.criadoEm : agora, atualizadoEm:agora });
      if (typeof sincSoltar === "function") sincSoltar("corretor/" + id);      // salvar o par é pedido explícito: pode seguir para a sincronia, se ela estiver ligada para textos
      dizer("Par salvo.");
    }catch(e){ dizer("Não foi possível salvar o par.", true); }
  }
  async function aprende(){
    if (!atual) return; ensinar.disabled = true; dizer("O Gemini está comparando as duas versões…");
    try{
      const j = await sample.json(`${IA_PAPEL}
Compare o texto da médica com a versão revisada e aponte PREFERÊNCIAS GERAIS de estilo que valem para os próximos laudos: ordem, títulos, frases fixas, termos preferidos, forma do diagnóstico.
TEXTO DELA:
<<<
${atual.antes}
>>>
VERSÃO REVISADA:
<<<
${atual.depois}
>>>
REGRAS QUE JÁ EXISTEM (não repita):
${rules.map(r => "- " + r.texto).join("\n") || "(nenhuma)"}
Ignore mudanças de dados deste caso (medidas, achados, diagnóstico). No máximo 4 regras curtas, no imperativo, sem nome nem dado do caso. Se não houver, lista vazia.
Responda só com JSON: {"regras":["..."]}`, { cru:true });
      if (!Array.isArray(j.regras)) throw new Error(IA_ILEGIVEL);
      const novas = j.regras.map(x => String(x).trim()).filter(x => x && !/\[dado \d+\]/.test(x) && !rules.some(r => fold(r.texto) === fold(x))).slice(0, 4);
      dizer(novas.length ? "Confira as regras propostas e salve as que quiser." : "Nenhuma regra geral nova nessas correções.");
      aprendido.replaceChildren(...(novas.length ? [el("h3", {}, "Regras propostas pelo Gemini")] : []), ...novas.map(x => {
        const c = el("div", { class:"rv-card ok" }), a = el("div", { class:"rv-act" });
        a.append(button("Salvar regra", async () => { const ok = await guardaRegra(x, "aprendida").catch(() => false); c.classList.add("done"); a.replaceChildren(el("span", { class:"tag t-ok" }, ok ? "Salva" : "Não salva")); }, { class:"btn small primary" }), button("Recusar", () => c.remove(), { class:"btn small" })); c.append(el("div", {}, x), a); return c;
      }));
    }catch(e){ dizer(errMsg(e) + " A comparação não depende dele.", true); }
    finally{ ensinar.disabled = !atual; }
  }
  function desenhaLista(){
    const q = fold(filtro.value), ls = pares.filter(p => !q || fold(p.antes + " " + p.depois).includes(q));
    if (!ls.length){ lista.replaceChildren(el("p", { class:"meta" }, pares.length ? "Nada encontrado." : "Nenhum par salvo ainda.")); return; }
    lista.replaceChildren(...ls.map(p => {
      const l = el("div", { class:"corretor-linha" }), b = button("", () => { A.value = p.antes; B.value = p.depois; compara(); }, { class:"corretor-par", "aria-pressed":"false" });
      b.append(el("span", { class:"cp-t" }, (p.secoes || []).join(", ") || "Texto"), el("span", { class:"cp-m" }, `${String(p.atualizadoEm || "").slice(0, 10).split("-").reverse().join("/")} · ${p.nMudancas ?? "?"} mudança(s)`));
      l.append(b, button("Excluir", () => db.doc("corretor/" + p.id).delete().catch(() => dizer("Não foi possível excluir.", true)), { class:"btn small", "aria-label":"Excluir este par" })); return l;
    }));
  }
  const textoDaVersao = v => folhaParaCopia(v.html).texto;
  function versoes(compare){
    guardaEdicao(); vers.hidden = versions.length < 2; if (vers.hidden) return false;
    for (const s of [vA, vB]) s.replaceChildren(...versions.map((v, i) => el("option", { value:String(i) }, `${v.hora} · ${v.label}`)));
    vA.value = "0"; vB.value = String(verPtr); if (compare) vA.onchange(); return true;
  }
  vA.onchange = vB.onchange = () => { A.value = textoDaVersao(versions[vA.value]); B.value = textoDaVersao(versions[vB.value]); compara(); };
  ui.openCorretor = comparar => {
    if (!$("setModal").hidden) ui.settings(false); if (!dlg.open) dlg.showModal();
    const tem = versoes(comparar); if (comparar && !tem) dizer("Este laudo ainda não tem duas versões para comparar."); if (!ouvindo && db){ ouvindo = true; db.collection("corretor").orderBy("atualizadoEm", "desc").limit(200).onSnapshot(s => { pares = s.docs.map(d => ({ id:d.id, ...d.data() })); desenhaLista(); }, () => {}); } else desenhaLista();
    if (!comparar) A.focus();
  };
  const card = el("section"), ac = el("div", { class:"v2-set-actions" }); ac.append(button("Abrir Corretor", () => ui.openCorretor(), { id:"corretorSet" })); card.append(el("h3", {}, "Corretor"), el("p", { class:"hint" }, "Compara o seu texto com a versão revisada. A comparação é feita aqui mesmo, sem IA."), ac); ui.addSetting(card, "ferramentas");
  const bc = button("Corretor", () => ui.openCorretor(), { id:"corretorOpen" }), bv = button("Comparar", () => ui.openCorretor(true), { id:"compararOpen" });
  ui.actionIcon(bc, "Corretor", "M4 20l4.2-1L19.5 7.7a2.1 2.1 0 0 0-3-3L5 16l-1 4ZM14.5 6.7l3 3M13 20h7"); ui.actionIcon(bv, "Comparar versões do laudo", "M4 5h6v14H4ZM14 5h6v14h-6ZM12 3v18"); $("conversaAbrir").after(bc, bv);
})();

/* Modo frase: "@" na folha procura frases prontas nas máscaras dela (27-frases.js). Enter ou Tab põe a frase com as lacunas clicáveis. Tudo local. */
(() => {
  "use strict";
  const ui = window.tutuV2, el = ui.el;
  const box = el("section", { id:"fraseBox", role:"listbox", "aria-label":"Frases das suas máscaras" }); box.hidden = true; document.body.append(box);
  box.addEventListener("mousedown", e => e.preventDefault());                  // o cursor não sai da folha
  let frases = null, dePROTOS = null, modo = null, dispensado = "";
  const indice = () => { if (dePROTOS !== PROTOS){ dePROTOS = PROTOS; frases = frasesDasMascaras(PROTOS); } return frases; };
  const fechar = () => { modo = null; box.hidden = true; box.replaceChildren(); };
  function contexto(){
    const s = getSelection(); if (!s.rangeCount || !s.isCollapsed || s.anchorNode.nodeType !== 3 || !sheet.contains(s.anchorNode) || s.anchorNode.parentElement.closest(".gap")) return null;
    const no = s.anchorNode, antes = no.nodeValue.slice(0, s.anchorOffset), c = consultaDaFrase(antes); if (!c) return null;
    if (c.ini === 0 && no.previousSibling && /[^\s(\[]$/.test(no.previousSibling.textContent)) return null;      // "@" colado numa palavra ou lacuna
    return { no, ini:c.ini, fim:s.anchorOffset, q:c.q };
  }
  function avaliar(){
    const c = contexto(); if (!c || dispensado && c.q.startsWith(dispensado)){ if (modo) fechar(); if (!c) dispensado = ""; return; }
    dispensado = ""; modo = { ...c, sel:0, res:buscaFrases(indice(), c.q, { id:current.id, grupo:cur ? cur.grupo : "", max:5 }) }; desenhar();
  }
  function desenhar(){
    const cab = el("div", { class:"fr-head" }); cab.append(el("span", { class:"fr-chip" }, "@ Frase"), el("span", { class:"fr-q" }, modo.q || "digite o achado…"), el("small", {}, "das suas máscaras"));
    const ops = modo.res.map((r, i) => {
      const o = el("div", { class:"fr-op", role:"option", "aria-selected":String(i === modo.sel) }), t = el("span", { class:"fr-t" }); t.textContent = r.tpl.replace(/\{([^{}]*)\}/g, (m, g) => "[" + ((parseGap(g).opts || [])[0] || "__") + "]");
      const p = PROTOS.find(p => p.id === (r.ids.includes(current.id) ? current.id : r.ids[0]));
      o.append(el("kbd", {}, String(i + 1)), t, el("small", {}, p.grupo + " · " + p.titulo + (r.ids.length > 1 ? ` e mais ${r.ids.length - 1}` : ""))); o.onclick = () => { modo.sel = i; confirmar(); }; return o;
    });
    box.replaceChildren(cab, ...ops, ...(modo.q.trim() && !ops.length ? [el("div", { class:"fr-vazio" }, "Nenhuma frase parecida nas suas máscaras.")] : []), el("div", { class:"fr-dica" }, "↑ ↓ escolher · Enter ou Tab inserir · Esc cancelar"));
    box.hidden = false; const r = document.createRange(); r.setStart(modo.no, modo.ini); r.setEnd(modo.no, modo.fim); const q = r.getBoundingClientRect();
    const p = TutuV2Core.placePalette({ left:q.left, top:Math.max(8, q.top), bottom:Math.min(innerHeight - 8, q.bottom) }, innerWidth, innerHeight, 260); Object.assign(box.style, { left:p.left + "px", top:p.top + "px", width:p.width + "px", maxHeight:p.height + "px" });
  }
  function confirmar(){
    const m = modo, f = m.res[m.sel]; fechar(); if (!f || !m.no.isConnected) return;
    const r = document.createRange(); r.setStart(m.no, m.ini); r.setEnd(m.no, m.fim); r.deleteContents();
    const t = document.createElement("template"); t.innerHTML = sanitize(tplToHtml("<p>" + esc(f.tpl) + "</p>")); const nos = [...t.content.firstElementChild.childNodes], ult = nos[nos.length - 1];
    t.content.replaceChildren(...nos); r.insertNode(t.content);
    const s = getSelection(), c = document.createRange(); c.setStartAfter(ult); c.collapse(true); s.removeAllRanges(); s.addRange(c); sheetRange = c.cloneRange();
    aplicaChecklist(); mostraOfertas(); pushVersion("Frase da máscara"); scheduleCaseSave();
    const vazia = nos.find(n => n.nodeType === 1 && n.classList.contains("gap")); if (vazia) openGap(vazia);
  }
  sheet.addEventListener("input", avaliar);
  document.addEventListener("selectionchange", () => { if (modo && !contexto()) fechar(); });
  window.addEventListener("keydown", e => {
    if (!modo || e.ctrlKey || e.altKey || e.metaKey) return; const n = modo.res.length, para = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && n){ para(); modo.sel = (modo.sel + (e.key === "ArrowDown" ? 1 : -1) + n) % n; desenhar(); box.querySelector('[aria-selected="true"]').scrollIntoView({ block:"nearest" }); }
    else if ((e.key === "Enter" || e.key === "Tab") && n && !e.shiftKey){ para(); confirmar(); }
    else if (e.key === "Escape"){ para(); dispensado = modo.q || " "; fechar(); }
  }, true);
})();

/* Barra ao selecionar texto (corrigir palavra, regra de estilo, pedir ao Gemini) e dicionário das máscaras, que só sublinha; nada muda sem ela escolher. */
(() => {
  "use strict";
  const ui = window.tutuV2, el = ui.el, button = ui.button;
  /* ---------- dicionário: palavras das máscaras + as que ela adicionou ---------- */
  let voc = null, dePROTOS = null, extras = [], ligado = store.get("sin.v2.dicionario") !== "0", tempo = null;
  const dicionario = () => { if (dePROTOS !== PROTOS || !voc){ dePROTOS = PROTOS; voc = vocabulario(PROTOS.map(p => [p.texto || "", ...(p.micros || [p.micro || ""])].join(" ").replace(/<[^>]+>/g, " "))); for (const w of extras) voc.set(semAcento(w), { palavra:w, n:1 }); } return voc; };
  const HL = window.CSS && CSS.highlights && window.Highlight ? new Highlight() : null; if (HL) CSS.highlights.set("juju-dicionario", HL);
  let marcas = [];
  function revisa(){
    if (!HL) return; HL.clear(); marcas = []; if (!ligado) return; const v = dicionario();
    for (const n of sheetTextNodes(sheet)){ if (n.parentElement.closest('[data-s="refs"]')) continue; for (const m of n.nodeValue.matchAll(/\p{L}{6,}/gu)){ const sug = provavelErro(v, m[0]); if (!sug.length) continue; const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); HL.add(r); marcas.push({ r, palavra:m[0], sug }); } }
  }
  const agenda = () => { clearTimeout(tempo); tempo = setTimeout(revisa, 700); };
  new MutationObserver(agenda).observe(sheet, { childList:true, subtree:true, characterData:true });
  async function aprendePalavra(w){ if (!extras.includes(w.toLowerCase())) extras.push(w.toLowerCase()); voc = null; revisa(); if (db) await db.doc("config/dicionario").set({ palavras:extras }).catch(() => {}); }
  bancoPronto.then(() => db.doc("config/dicionario").get()).then(d => { if (d.exists && Array.isArray(d.data().palavras)){ extras = d.data().palavras.map(String); voc = null; } agenda(); }).catch(agenda);
  const card = el("section"), lab = el("label", { class:"v2-set-linha" }), chk = el("input", { type:"checkbox", id:"setDicionario" }); chk.checked = ligado; chk.onchange = () => { ligado = chk.checked; store.set("sin.v2.dicionario", ligado ? "1" : "0"); revisa(); };
  lab.append(chk, " Sublinhar prováveis erros de digitação"); card.append(el("h3", {}, "Dicionário"), lab, el("p", { class:"hint" }, "Compara com as palavras das suas máscaras. Clique na palavra sublinhada para ver as sugestões.")); ui.addSetting(card, "ferramentas");
  /* ---------- barra e caixinha ---------- */
  const ICONE = { corrigir:"M3 13l.6-3.2L11 2.4 13.6 5 6.2 12.4zM9.6 3.8l2.6 2.6", estilo:"M8 2v12M2 8h12M3.8 3.8l8.4 8.4M12.2 3.8l-8.4 8.4", gemini:"M2.5 3.5h11v7.5H6L2.5 14zM5.5 6.5h5M5.5 8.5h3" };
  const barra = el("div", { id:"selbar", role:"toolbar", "aria-label":"Texto selecionado" }), caixa = el("div", { id:"qfix", role:"dialog", "aria-label":"Corrigir ou ensinar" }); barra.hidden = caixa.hidden = true;
  const bt = (m, t) => { const b = button("", () => age(m), { "data-m":m, title:t, "aria-label":t, tabindex:"-1" }); b.innerHTML = `<svg viewBox="0 0 16 16"><path d="${ICONE[m]}"/></svg>`; return b; };
  barra.append(bt("corrigir", "Corrigir esta palavra"), bt("estilo", "Criar regra de estilo a partir deste trecho"), bt("gemini", "Pedir ajuste ao Gemini neste trecho"));
  const lin = el("div", { class:"qf-row" }), rot = el("span", { class:"qf-lab" }), inp = el("input", { id:"qfIn", type:"text", class:"field", autocomplete:"off" }), sugBox = el("div", { id:"qfSug", class:"qf-sug", role:"listbox" });
  lin.append(rot, inp, button("OK", () => aplica(), { id:"qfOk", class:"btn small primary" }), button("×", () => volta(), { id:"qfX", class:"btn small", "aria-label":"Fechar" })); caixa.append(lin, sugBox); document.body.append(barra, caixa);
  let alvo = null, texto = "", modo = "";
  const some = () => { barra.hidden = caixa.hidden = true; alvo = null; };
  const poe = (n, r) => { n.hidden = false; const w = n.offsetWidth, h = n.offsetHeight; n.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + "px"; n.style.top = (r.bottom + h + 12 < innerHeight ? r.bottom + 6 : Math.max(8, r.top - h - 6)) + "px"; };
  const seleciona = () => { sheet.focus({ preventScroll:true }); if (alvo && sheet.contains(alvo.startContainer)){ const s = getSelection(); s.removeAllRanges(); s.addRange(alvo.cloneRange()); } };
  const volta = () => { seleciona(); some(); };
  function mostra(){
    const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return some(); const r = s.getRangeAt(0), t = s.toString().trim(); if (!sheet.contains(r.commonAncestorContainer) || !t || t.length > 6000) return some();
    alvo = r.cloneRange(); texto = t; caixa.hidden = true; barra.firstChild.hidden = !/^[\p{L}-]{3,32}$/u.test(t) || !!r.cloneContents().querySelector?.(".gap"); poe(barra, r.getBoundingClientRect());
  }
  function abre(m, sugs){
    modo = m; barra.hidden = true; rot.textContent = m === "corrigir" ? "Corrigir para" : "Regra de estilo"; inp.value = m === "corrigir" ? texto : ""; inp.placeholder = m === "estilo" ? "Ex.: escrever sempre assim… / nunca usar…" : "";
    sugBox.replaceChildren(...sugs.map(w => button(w, () => { inp.value = w; aplica(); }, { role:"option" })), ...(m === "corrigir" && !dicionario().has(semAcento(texto)) ? [button("Adicionar ao dicionário", () => { aprendePalavra(texto); volta(); setStatus(`"${texto}" entrou no seu dicionário.`, "ok"); }, { id:"qfDic" })] : [])); sugBox.hidden = !sugBox.childNodes.length;
    poe(caixa, alvo.getBoundingClientRect()); inp.focus(); inp.select();
  }
  function age(m){
    if (!alvo) return; if (m === "gemini"){ const t = texto.replace(/\s+/g, " ").slice(0, 400); some(); ui.conversa.abrir(true); ui.conversa.modo("editar"); const c = $("conversaTexto"); c.value = `No trecho "${t}": `; c.focus(); c.setSelectionRange(c.value.length, c.value.length); return; }
    abre(m, m === "corrigir" ? palavrasParecidas(dicionario(), texto) : []);
  }
  async function aplica(){
    const v = inp.value.trim(); if (!v || !alvo) return;
    if (modo === "corrigir"){ if (v !== texto){ guardaEdicao(); seleciona(); document.execCommand("insertText", false, v); pushVersion("Palavra corrigida"); setStatus(`"${texto}" trocado por "${v}".`, "ok"); } some(); return; }
    const ex = texto.length <= 160 ? ` (exemplo: "${texto.replace(/\s+/g, " ")}")` : "", ok = await guardaRegra(v + ex).catch(() => false); volta(); setStatus(ok ? "Regra de estilo salva. Vale para as próximas propostas do Gemini." : "A regra não foi salva: já existe ou traz dado de paciente.", ok ? "ok" : "err");
  }
  const botoes = () => [...barra.children].filter(b => !b.hidden);
  barra.addEventListener("mousedown", e => e.preventDefault()); caixa.addEventListener("mousedown", e => { if (e.target !== inp) e.preventDefault(); });
  barra.addEventListener("keydown", e => {
    const l = botoes(), i = l.indexOf(document.activeElement), n = { ArrowRight:i + 1, ArrowLeft:i - 1, Home:0, End:l.length - 1 }[e.key];
    if (n != null){ e.preventDefault(); e.stopPropagation(); l[(n + l.length) % l.length].focus(); } else if (e.key === "Escape" || e.key === "ArrowUp"){ e.preventDefault(); e.stopPropagation(); seleciona(); }
  });
  inp.addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); aplica(); } else if (e.key === "Escape"){ e.preventDefault(); volta(); } e.stopPropagation(); });
  sheet.addEventListener("keydown", e => { if (e.key !== "ArrowDown" || e.shiftKey || e.ctrlKey || e.altKey || barra.hidden) return; e.preventDefault(); e.stopPropagation(); botoes()[0].focus(); });
  sheet.addEventListener("mouseup", e => setTimeout(() => {
    if (!getSelection().isCollapsed || e.target.closest?.(".gap")) return mostra();
    const p = marcas.find(x => x.r.toString() === x.palavra && [...x.r.getClientRects()].some(q => e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top && e.clientY <= q.bottom)); if (p){ alvo = p.r.cloneRange(); texto = p.palavra; abre("corrigir", p.sug); }
  }, 0));
  sheet.addEventListener("keyup", e => { if (e.shiftKey && /^(Arrow|Home|End)/.test(e.key)) mostra(); });
  sheet.addEventListener("mousedown", some); sheet.addEventListener("input", () => { if (caixa.hidden) some(); });
  addEventListener("scroll", e => { if (e.target.id === "v2Center") some(); }, true);
  document.addEventListener("mousedown", e => { if (!caixa.hidden && !caixa.contains(e.target) && !sheet.contains(e.target)) some(); });
})();

/* Celular e janela estreita (até 760 px): máscaras e checklist viram gavetas por cima da folha; aqui ficam os botões de abrir e de voltar.
   Janela média (até 1000 px, tablet em pé): máscaras e checklist dividem o espaço, um aberto de cada vez, para a folha não ficar espremida. */
(() => {
  "use strict";
  const ui = window.tutuV2, app = ui.app, estreita = matchMedia("(max-width:760px)"), media = matchMedia("(min-width:761px) and (max-width:1000px)");
  const esqAberta = () => !app.classList.contains("left-mini") || app.classList.contains("left-peek");
  const fechaEsq = () => { if (estreita.matches && esqAberta()) setCollapsed(true); }, fecha = () => { if (!estreita.matches) return; fechaEsq(); ui.abreChecklist(false); };
  const abre = ui.button("Checklist", () => { fechaEsq(); ui.abreChecklist(true); }, { id:"checkEstreito", class:"so-estreito", title:"Checklist" }), conta = ui.el("i", { class:"v2-check-conta" }); abre.append(conta);
  $("copiar").after(abre);
  const volta = () => ui.button("Voltar à folha", fecha, { class:"so-estreito v2-volta-folha" });
  $("v2Checklist").append(volta()); $("v2Left").append(volta());
  // o número de obrigatórios que faltam é o mesmo do trilho
  const trilho = document.querySelector("#v2CheckBtn .v2-check-conta"), copia = () => { conta.textContent = trilho.textContent; conta.hidden = trilho.hidden; };
  new MutationObserver(copia).observe(trilho, { childList:true, characterData:true, subtree:true, attributes:true }); copia();
  // escolher a máscara mostra a folha; abrir as máscaras fecha o checklist
  const nova = ui.newTab; ui.newTab = (...a) => { const r = nova(...a); fecha(); return r; };
  const escolhe = selectExam; selectExam = (...a) => { const r = escolhe(...a); fecha(); return r; };
  $("leftToggle").addEventListener("click", () => { if ((estreita.matches || media.matches) && esqAberta()) ui.abreChecklist(false); });
  const direita = ui.toggleRight; ui.toggleRight = () => { direita(); if (media.matches && !app.classList.contains("right-mini")) setCollapsed(true); };
  const reparte = () => { if (media.matches && !app.classList.contains("left-mini") && !app.classList.contains("right-mini")) ui.abreChecklist(false); };
  media.addEventListener("change", () => setTimeout(reparte)); reparte();
})();

/* Teclado no checklist (painel lateral e painel grande usam o mesmo #form) e abertura da 1ª lacuna ao inserir uma máscara. */
(() => {
  "use strict";
  const ui = window.tutuV2, form = $("form");
  const ENTRADAS = ".fctl button[data-o], .fctl input.field:not(.spec), .fctl select";
  const linhas = () => [...form.querySelectorAll(".frow:not([hidden])")];
  const opcoes = r => [...r.querySelectorAll(".fctl button[data-o]")];
  const aparece = el => { const d = el.closest("details.sec"); if (d && !d.open) d.open = true; el.focus(); el.scrollIntoView({ block: "nearest" }); };
  let selAbertoPorTeclado = false;
  /* leva o foco a uma pergunta: a opção marcada (ou a primeira/última) ou o campo */
  function foca(r, fim){
    if (!r) return false;
    const op = opcoes(r);
    if (op.length && !r.querySelector(".fctl > .numrow")) { aparece(fim ? op[op.length - 1] : op.find(b => b.getAttribute("aria-pressed") === "true") || op[0]); return true; }
    const c = r.querySelector(".fctl input.field:not(.spec), .fctl select") || op[0]; if (!c) return false;
    aparece(c);
    if (c.tagName === "SELECT"){ selAbertoPorTeclado = true; try{ c.showPicker?.(); }catch(_){} }
    else if (c.select && c.tagName === "INPUT") c.select();
    return true;
  }
  const indice = (l, r) => l.findIndex(x => x.dataset.label === r.dataset.label);   // por rótulo: a linha pode ter sido refeita
  const vizinha = (r, d) => { const l = linhas(); return l[indice(l, r) + d] || null; };
  const proximaVazia = r => { const l = linhas(); return l.slice(indice(l, r) + 1).find(x => !x.classList.contains("filled")) || null; };
  const escolhe = (b, r) => {   // marca a opção e segue para a próxima célula
    const multi = !!b.closest(".multi");
    if (multi || b.getAttribute("aria-pressed") !== "true") b.click();
    const p = vizinha(r, 1); if (p) foca(p);
  };

  form.addEventListener("keydown", e => {
    if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target, r = t.closest && t.closest(".frow"); if (!r) return;
    const emTexto = t.tagName === "INPUT", k = e.key;
    if (t.tagName === "SELECT"){
      if (k === "ArrowLeft" || k === "ArrowRight"){ e.preventDefault(); selAbertoPorTeclado = true; try{ t.showPicker?.(); }catch(_){} return; }
      if (k === "Enter"){ e.preventDefault(); selAbertoPorTeclado = false; const p = vizinha(r, 1); if (p) foca(p); else t.blur(); }
      return;
    }
    if (emTexto){
      if (k === "Enter"){ e.preventDefault(); const p = vizinha(r, 1); if (p) foca(p); else t.blur(); return; }
      if (k === "ArrowDown"){ e.preventDefault(); const p = vizinha(r, 1); if (p) foca(p); return; }
      if (k === "ArrowUp"){
        e.preventDefault();
        if (t.classList.contains("spec")){ const op = opcoes(r).find(b => b.getAttribute("aria-pressed") === "true"); if (op){ aparece(op); return; } }
        const p = vizinha(r, -1); if (p) foca(p, true); return;
      }
      if (k === "ArrowLeft" || k === "ArrowRight"){
        const op = opcoes(r);
        const semTexto = !t.value;
        const naBorda = k === "ArrowLeft" ? t.selectionStart === 0 && t.selectionEnd === 0 : t.selectionStart === t.value.length && t.selectionEnd === t.value.length;
        if (op.length && (semTexto || naBorda)){
          e.preventDefault();
          aparece(k === "ArrowLeft" ? op[op.length - 1] : op[0]);
        }
      }
      return;
    }
    if (t.tagName !== "BUTTON" || !t.dataset.o) return;
    const op = opcoes(r), i = op.indexOf(t);
    if (k === "ArrowDown" || k === "ArrowUp"){
      e.preventDefault();
      const p = vizinha(r, k === "ArrowDown" ? 1 : -1);
      if (p) foca(p, k === "ArrowUp");
    } else if (k === "ArrowRight" || k === "ArrowLeft"){
      e.preventDefault();
      if (!op.length) return;
      const j = (i + (k === "ArrowRight" ? 1 : -1) + op.length) % op.length;
      aparece(op[j]);
    } else if (k === "Enter"){
      e.preventDefault(); escolhe(t, r);
    }
  });
  form.addEventListener("change", e => {
    const t = e.target;
    if (!t || t.tagName !== "SELECT" || !selAbertoPorTeclado) return;
    selAbertoPorTeclado = false;
    const r = t.closest(".frow"), p = r && vizinha(r, 1);
    if (p) setTimeout(() => foca(p), 0);
  });
  /* escolher "(especificar)" leva o foco ao campo de texto dele */
  form.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("button[data-o]"); if (!b || !needsSpec(b.dataset.o) || b.getAttribute("aria-pressed") !== "true") return;
    const c = [...b.closest(".frow").querySelectorAll(".spec")].pop(); if (c) c.focus();
  });

  /* ---------- 1ª lacuna aberta ao inserir uma máscara (não ao reabrir caso, restaurar versão ou desfazer) ---------- */
  const nova = ui.newTab;
  ui.newTab = (examId = null, ...resto) => {
    const antes = ui.activeId?.(), r = nova(examId, ...resto);
    if (examId && cfg.autoNext && ui.activeId?.() !== antes) setTimeout(() => {
      if (!$("gapPop").hidden) return;
      const g = sheet.querySelector(".gap:not(.filled)"); if (g){ g.scrollIntoView({ block: "nearest" }); openGap(g); }
    }, 0);
    return r;
  };
})();

/* Alças arrastáveis e persistentes nos painéis laterais (máscaras à esquerda e checklist à direita). */
(() => {
  "use strict";
  const ui = window.tutuV2, app = ui.app, FOLHA = 450, PASSO = 20;
  function montaAlca({ pai, cls, label, lado, key, varCss, min, padrao, maxFn, aoSalvar }){
    const alca = ui.el("div", { class: "v2-alca" + (cls ? " " + cls : ""), role: "separator", "aria-orientation": "vertical", "aria-label": label, tabindex: "0", title: "Arraste para mudar a largura · duplo clique volta ao padrão" });
    pai.append(alca);
    const limita = w => Math.round(Math.max(min, Math.min(maxFn(), w)));
    const largura = () => pai.getBoundingClientRect().width;
    const aplica = (w, guarda) => {
      if (w == null){ app.style.removeProperty(varCss); store.set(key, ""); if (aoSalvar) aoSalvar(padrao, guarda); }
      else { w = limita(w); app.style.setProperty(varCss, w + "px"); if (guarda) store.set(key, String(w)); if (aoSalvar) aoSalvar(w, guarda); }
      alca.setAttribute("aria-valuemin", String(min)); alca.setAttribute("aria-valuemax", String(maxFn())); alca.setAttribute("aria-valuenow", String(Math.round(w ?? Math.min(padrao, maxFn()))));
    };
    const guardada = +store.get(key); aplica(guardada >= min ? guardada : null, false);
    let x0 = 0, w0 = 0;
    alca.addEventListener("pointerdown", e => {
      if (e.button) return; e.preventDefault(); alca.setPointerCapture(e.pointerId); x0 = e.clientX; w0 = largura(); document.body.classList.add("resizing");
    });
    alca.addEventListener("pointermove", e => {
      if (!alca.hasPointerCapture(e.pointerId)) return;
      const dx = lado === "esq" ? (e.clientX - x0) : (x0 - e.clientX);
      aplica(w0 + dx, false);
    });
    const solta = e => { if (!alca.hasPointerCapture(e.pointerId)) return; alca.releasePointerCapture(e.pointerId); document.body.classList.remove("resizing"); aplica(largura(), true); };
    alca.addEventListener("pointerup", solta); alca.addEventListener("pointercancel", solta);
    alca.addEventListener("dblclick", () => aplica(null, true));
    alca.addEventListener("keydown", e => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const d = lado === "esq" ? (e.key === "ArrowRight" ? PASSO : -PASSO) : (e.key === "ArrowLeft" ? PASSO : -PASSO);
      aplica(largura() + d, true);
    });
    return () => { const w = +store.get(key); if (w >= min) aplica(w, false); };
  }
  const reajustaEsq = montaAlca({
    pai: ui.left, cls: "v2-alca-esq", label: "Largura da lista de máscaras", lado: "esq",
    key: "sin.v2.leftW", varCss: "--v2-left-width", min: 180, padrao: 240,
    maxFn: () => Math.max(240, Math.min(520, innerWidth - (ui.right.getBoundingClientRect().width || 0) - 360)),
    aoSalvar: (w, guarda) => { if (!guarda || typeof layout === "undefined") return; layout.side = w; if (typeof saveLayout === "function") saveLayout(); }
  });
  const reajustaDir = montaAlca({
    pai: ui.right, cls: "", label: "Largura do painel do checklist", lado: "dir",
    key: "sin.v2.rightW", varCss: "--v2-right-width", min: 320, padrao: 440,
    maxFn: () => Math.max(320, innerWidth - ($("v2Left").getBoundingClientRect().width || 0) - FOLHA)
  });
  addEventListener("resize", () => { reajustaEsq(); reajustaDir(); });
})();

/* Checklist grande: o MESMO painel (#v2Checklist, com o mesmo #form) vai para uma camada quase tela cheia, com índice das seções,
   prévia do laudo e progresso. Enquanto está aberta a folha não é reescrita; ao concluir (ou fechar) tudo entra de uma vez, numa só versão. */
(() => {
  "use strict";
  const ui = window.tutuV2, painel = $("v2Checklist"), rola = $("checkRola"), form = $("form");
  const el = (tag, attrs = {}, ...kids) => { const n = ui.el(tag, attrs); n.append(...kids); return n; }, nativo = typeof HTMLDialogElement === "function";
  let aberto = false, marca = null, foto = null, rolagem = 0, avisou = false, vivaOriginal = null, tempo = 0, pendVar = null, pend = [], tRascunho = 0;
  /* tudo o que o caso guarda (respostas, notas, consenso, IHQ, informações, variante), sem o registro do que o checklist já escreveu */
  const estado = () => { const m = motorDoCaso(); delete m.escritas; return JSON.stringify(m); };
  const microVarOriginal = $("microVar").onchange;
  /* trocar a variante da microscopia reescreve a folha: dentro do painel grande fica anotado e só vale ao concluir */
  $("microVar").onchange = function (...a){
    if (!aberto) return microVarOriginal.apply(this, a);
    pendVar = this.value; setStatus("A variante da microscopia será trocada ao concluir.");
    desenhaPrevia();
  };
  /* ações que mexeriam na folha (ex.: "Usar" no guia) esperam o Concluir; quem chama recebe true se ficou na fila */
  ui.adiaNaGrande = (fn, aviso) => { if (!aberto) return false; pend.push(fn); if (aviso) setStatus(aviso); return true; };

  /* ---------- botão no cabeçalho do checklist ---------- */
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("class", "v2-grande-ico"); svg.setAttribute("aria-hidden", "true");
  const tr = document.createElementNS(svg.namespaceURI, "path"); tr.setAttribute("d", "M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"); svg.append(tr);
  const abre = ui.button("", () => abrir(), { id: "abrirGrande", title: "Abrir grande · Ctrl+Shift+Enter" }); abre.append(svg, el("span", {}, "Abrir grande"));
  $("limparForm").before(abre);
  const temForm = () => !!cur && !!allFields(cur).length;
  const dp = desenhaPainel; desenhaPainel = (...a) => { dp(...a); abre.hidden = !temForm(); }; abre.hidden = !temForm();

  /* ---------- a camada ---------- */
  const dlg = el("dialog", { id: "checkGrande", class: "v2-grande", "aria-modal": "true", "aria-labelledby": "gTitulo" });
  const titulo = el("h2", { id: "gTitulo" }), cap = el("small", { id: "gCap" }), tx = el("span", { id: "gProgTx" }), barra = el("b"), fechar = ui.button("✕", () => fecha(true), { class: "g-x", title: "Fechar e levar o que foi respondido para o laudo · Esc", "aria-label": "Fechar" });
  const topo = el("header", { class: "g-topo" }, el("div", { class: "g-tit" }, titulo, cap), el("div", { class: "g-prog" }, tx, el("i", { "aria-hidden": "true" }, barra)), fechar);
  const indice = el("nav", { class: "g-indice", "aria-label": "Seções do checklist" }), indiceLista = el("div", { class: "g-indice-lista" }), meio = el("div", { class: "g-meio" });
  /* coluna da direita: abas "Como vai ficar no laudo" e "O que procurar"; explicação do item em foco fica fixa abaixo das seções */
  const previa = el("aside", { class: "g-previa", "aria-label": "Prévia do laudo e guia" }), corpoPrevia = el("div", { class: "g-previa-corpo", id: "gTabPrevia", role: "tabpanel" }), corpoGuia = el("div", { class: "g-guia-corpo", id: "gTabGuia", role: "tabpanel", hidden: "" }), ajudaFoco = el("div", { class: "g-ajuda-foco", id: "gAjudaFoco", "aria-live": "polite", hidden: "" });
  const abaPrevia = ui.button("Como vai ficar no laudo", () => aba("previa"), { class: "g-aba", id: "gAbaPrevia", role: "tab" }), abaGuia = ui.button("O que procurar", () => aba("guia"), { class: "g-aba", id: "gAbaGuia", role: "tab" });
  const abas = el("div", { class: "g-abas", role: "tablist" }, abaPrevia, abaGuia);
  indice.append(el("h3", {}, "Seções"), indiceLista, ajudaFoco);
  previa.append(abas, corpoPrevia, corpoGuia); ui.grandeAjudaEl = ajudaFoco;
  function aba(qual){
    const g = qual === "guia" && abaGuia.hidden === false; abaPrevia.setAttribute("aria-selected", String(!g)); abaGuia.setAttribute("aria-selected", String(g));
    corpoPrevia.hidden = g; corpoGuia.hidden = !g; if (g && ui.guiaMonta && !corpoGuia.firstChild) ui.guiaMonta(corpoGuia);
  }
  const descartar = ui.button("Descartar", () => { if (confirmArm("gDescartar", "Descartar mesmo?")) fecha(false); }, { id: "gDescartar", class: "g-descartar" });
  const falta = ui.button("", () => vaiAoQueFalta(), { id: "gFalta", class: "g-falta" });
  const concluir = ui.button("Concluir e pôr no laudo", () => conclui(), { id: "gConcluir", class: "g-concluir" });
  const atalhos = el("span", { class: "g-atalhos", "aria-label": "Atalhos do teclado" },
    el("kbd", {}, "← →"), " opções · ", el("kbd", {}, "↑ ↓"), " células · ", el("kbd", {}, "Enter"), " confirma · ", el("kbd", {}, "?"), " ajuda · ", el("kbd", {}, "Esc"), " fecha"
  );
  dlg.append(topo, el("div", { class: "g-corpo" }, indice, meio, previa), el("footer", { class: "g-pe" }, descartar, falta, atalhos, concluir));
  document.body.append(dlg);
  function alcaGrande({ pai, cls, label, lado, key, varCss, min, max, padrao }){
    const a = el("div", { class: "v2-alca " + cls, role: "separator", "aria-orientation": "vertical", "aria-label": label, tabindex: "0", title: "Arraste para mudar a largura · duplo clique volta ao padrão" });
    pai.append(a);
    const limita = w => Math.round(Math.max(min, Math.min(max, w)));
    const largura = () => pai.getBoundingClientRect().width;
    const aplica = (w, guarda) => {
      if (w == null){ dlg.style.removeProperty(varCss); store.set(key, ""); }
      else { w = limita(w); dlg.style.setProperty(varCss, w + "px"); if (guarda) store.set(key, String(w)); }
      a.setAttribute("aria-valuemin", String(min)); a.setAttribute("aria-valuemax", String(max)); a.setAttribute("aria-valuenow", String(Math.round(w ?? padrao)));
    };
    const restaura = () => { const w = +store.get(key); aplica(w >= min ? w : null, false); };
    let x0 = 0, w0 = 0;
    a.addEventListener("pointerdown", e => { if (e.button) return; e.preventDefault(); a.setPointerCapture(e.pointerId); x0 = e.clientX; w0 = largura(); document.body.classList.add("resizing"); });
    a.addEventListener("pointermove", e => { if (!a.hasPointerCapture(e.pointerId)) return; aplica(w0 + (lado === "esq" ? (e.clientX - x0) : (x0 - e.clientX)), false); });
    const solta = e => { if (!a.hasPointerCapture(e.pointerId)) return; a.releasePointerCapture(e.pointerId); document.body.classList.remove("resizing"); aplica(largura(), true); };
    a.addEventListener("pointerup", solta); a.addEventListener("pointercancel", solta);
    a.addEventListener("dblclick", () => aplica(null, true));
    a.addEventListener("keydown", e => { if (e.key === "ArrowLeft" || e.key === "ArrowRight"){ e.preventDefault(); const d = lado === "esq" ? (e.key === "ArrowRight" ? 20 : -20) : (e.key === "ArrowLeft" ? 20 : -20); aplica(largura() + d, true); } });
    return restaura;
  }
  const restauraIndice = alcaGrande({ pai: indice, cls: "v2-alca-esq g-alca-indice", label: "Largura das seções do checklist", lado: "esq", key: "sin.v2.grandeIndiceW", varCss: "--g-indice-w", min: 150, max: 360, padrao: 200 });
  const restauraPrevia = alcaGrande({ pai: previa, cls: "g-alca-previa", label: "Largura da prévia e guia", lado: "dir", key: "sin.v2.grandePreviaW", varCss: "--g-previa-w", min: 300, max: 680, padrao: 440 });
  dlg.addEventListener("cancel", e => { e.preventDefault(); fecha(true); });   // Esc: leva o que já foi respondido
  dlg.addEventListener("click", e => { if (e.target === dlg) fecha(true); });

  /* ---------- estado: obrigatórios, índice, prévia ---------- */
  const faltam = () => !cur || isRoutine(cur) ? [] : allFields(cur).filter(f => f.req && visivel(f) && !isFilled(f));
  const rolagemDe = () => rola.getBoundingClientRect();
  function atualiza(){
    if (!aberto || !cur) return;
    /* máscara de rotina (@sinoptico nao) não cobra obrigatórios: o asterisco some e a barra também, em vez de mostrar "1 de 1" sem resposta */
    const vis = isRoutine(cur) ? [] : allFields(cur).filter(f => f.req && visivel(f)), fl = faltam(), ok = vis.length - fl.length;
    titulo.textContent = cur.titulo; cap.textContent = /^sem protocolo/i.test(cur.cap) ? cur.cap : "CAP " + cur.cap;
    tx.textContent = vis.length ? `${ok} de ${vis.length} obrigatórios` : "Sem obrigatórios"; barra.style.width = (vis.length ? Math.round(100 * ok / vis.length) : 100) + "%";
    topo.querySelector(".g-prog").hidden = !vis.length;
    falta.textContent = fl.length ? `Faltam ${fl.length} obrigatório${fl.length > 1 ? "s" : ""}` : vis.length ? "Todos os obrigatórios preenchidos" : "Sem campos obrigatórios"; falta.classList.toggle("ok", !fl.length); falta.disabled = !fl.length;
    if (!fl.length) avisou = false;
    if (!avisou) concluir.textContent = "Concluir e pôr no laudo";
    indiceLista.replaceChildren();
    cur.secs.forEach((s, i) => {
      const vs = s.fields.filter(f => visivel(f)); if (!vs.length) return;
      const m = isRoutine(cur) ? 0 : vs.filter(f => f.req && !isFilled(f)).length;
      const b = ui.button("", () => vaiASecao(i), { class: "g-sec", "data-i": String(i) }); b.append(el("span", {}, s.nome || "Campos"), el("i", { class: m ? "miss" : "" }, m ? String(m) : "✓"));
      b.title = m ? `Faltam ${m} obrigatórios` : "Sem pendências"; indiceLista.append(b);
    });
    const microBody = painel.querySelector(".micro-body");
    if (microBody && !microBody.hidden){
      const bm = ui.button("", () => { microBody.scrollIntoView({ block: "start", behavior: "smooth" }); }, { class: "g-sec", "data-i": "micro" });
      bm.append(el("span", {}, "Microscopia e Notas"), el("i", {}, "·"));
      indiceLista.append(bm);
    }
    marcaSecao(); desenhaPrevia();
  }
  function previaMicroHtml(){
    if (!cur) return [];
    const campos = allFields(cur);
    let idxVar = pendVar != null ? +pendVar : null;
    const st = ui.grandeSubtipoPreview;
    if (st && idxVar == null && Array.isArray(cur.microNomes) && cur.microNomes.length){
      const fn = fold(st.variante || st.nome || "");
      const achou = cur.microNomes.findIndex((n, i) => (st.variante ? fold(n) === fn : i > 0 && (fold(n) === fn || fold(n).includes(fn) || fn.includes(fold(n)))));
      if (achou >= 0) idxVar = achou;
    }
    const cx = caixaHtml("");
    if (idxVar != null && cur.micros && cur.micros[idxVar]){
      const frag = microFolha(cur.micros[idxVar], campos);
      cx.append(...frag);
    } else {
      for (const p of sheet.querySelectorAll('[data-s="micro"]')) cx.append(p.cloneNode(true));
    }
    for (const g of cx.querySelectorAll(".gap[data-c]")){
      const f = campos.find(x => x.label === g.dataset.c); if (!f) continue;
      const ops = parseGap(g.dataset.g).opts, v = gapVal(g); if (v != null && !ops.includes(v)) continue;
      const i = f.opts.indexOf(vals[f.label]), novo = i < 0 ? null : ops[i]; if (novo === v) continue;
      if (novo == null){ delete g.dataset.v; delete g.dataset.f; } else { g.dataset.v = novo; g.dataset.f = "1"; }
      g.className = "gap" + (novo == null ? "" : " filled"); g.textContent = gapLabel(g.dataset.g, novo || "", novo != null);
    }
    if (st && idxVar == null){
      let aplicou = false;
      const alvoFrase = fold(st.frase || ""), alvoNome = fold(st.nome || "");
      for (const g of cx.querySelectorAll(".gap")){
        const o = parseGap(g.dataset.g); if (o.type !== "one" && o.type !== "many") continue;
        const opt = o.opts.find(x => { const fx = fold(x); return (alvoFrase && (fx === alvoFrase || fx.includes(alvoFrase) || alvoFrase.includes(fx))) || (alvoNome && (fx === alvoNome || fx.includes(alvoNome))); });
        if (opt){ g.dataset.v = opt; g.dataset.f = "1"; g.className = "gap filled"; g.textContent = opt; aplicou = true; break; }
      }
      if (!aplicou && st.frase){
        const s = String(st.frase).trim(), txt = (s.charAt(0).toUpperCase() + s.slice(1)).replace(/([^.!?])$/, "$1.");
        const ex = cx.querySelector('[data-subtipo="1"]');
        if (ex) ex.textContent = txt;
        else { const p = document.createElement("p"); p.textContent = txt; cx.append(p); }
      }
    }
    return [...cx.children].map(p => p.outerHTML).filter(Boolean);
  }
  function desenhaPrevia(){
    clearTimeout(tempo); tempo = setTimeout(() => {
      corpoPrevia.replaceChildren();
      let n = 0;
      const microLinhas = previaMicroHtml();
      if (microLinhas.length){
        const bm = el("section", { class: "g-bloco" });
        bm.append(el("div", { class: "g-bloco-t" }, el("b", {}, "MICROSCOPIA:")));
        for (const html of microLinhas){ const d = el("div", { class: "g-linha" }); poeHtml(d, html); bm.append(d); n++; }
        corpoPrevia.append(bm);
      }
      for (const g of gruposVivos().filter(x => x.s === "diag" || x.s === "syn" || x.s === "nota")){
        const bloco = el("section", { class: "g-bloco" });
        if (g.titulo){ const t = el("div", { class: "g-bloco-t" }); poeHtml(t, g.titulo.html); bloco.append(t); }
        for (const l of g.linhas){ const d = el("div", { class: "g-linha" }); poeHtml(d, l.html); bloco.append(d); n++; }
        corpoPrevia.append(bloco);
      }
      if (!n) corpoPrevia.append(el("p", { class: "hint" }, "Responda o checklist e o diagnóstico e o resumo aparecem aqui."));
    }, 80);
  }
  const secoes = () => [...form.querySelectorAll("details.sec")];
  function marcaSecao(){
    const topoR = rolagemDe().top, l = secoes(); let atual = 0;
    l.forEach((d, i) => { if (d.getBoundingClientRect().top - topoR <= 40) atual = i; });
    indice.querySelectorAll(".g-sec").forEach(b => b.classList.toggle("atual", +b.dataset.i === atual));
  }
  function vaiASecao(i){ const d = secoes()[i]; if (!d) return; d.open = true; d.scrollIntoView({ block: "start", behavior: "smooth" }); const c = d.querySelector(".frow:not([hidden]) button[data-o], .frow:not([hidden]) input"); if (c) setTimeout(() => c.focus({ preventScroll: true }), 250); }
  function vaiAoQueFalta(){ const r = form.querySelector(".frow.missing"); if (!r) return; const d = r.closest("details"); if (d) d.open = true; r.scrollIntoView({ block: "center", behavior: "smooth" }); const c = r.querySelector("button[data-o], input, select"); if (c) c.focus({ preventScroll: true }); }
  rola.addEventListener("scroll", () => { if (aberto) marcaSecao(); }, { passive: true });
  const rs = refreshState; refreshState = (...a) => { const r = rs(...a); atualiza(); if (aberto && ui.alertasAtualiza) ui.alertasAtualiza(); return r; };

  /* ---------- abrir e fechar ---------- */
  function abrir(){
    if (aberto) return;
    if (!cur || !allFields(cur).length){ setStatus("Escolha uma máscara com checklist para abrir o painel grande."); return; }
    if (document.body.classList.contains("foco")) setFoco(false);
    ui.closePalette?.();
    foto = { estado: estado(), motor: motorDoCaso(), html: sheet.innerHTML }; pendVar = null; pend = []; ui.grandeSubtipoPreview = null; rolagem = rola.scrollTop; avisou = false;
    marca = document.createComment("checklist"); painel.before(marca); meio.append(painel); painel.classList.add("em-grande");
    /* a folha só é reescrita ao concluir; enquanto isso as respostas viram rascunho do caso (a folha segue como estava) */
    vivaOriginal = folhaViva; folhaViva = () => { clearTimeout(tRascunho); tRascunho = setTimeout(() => { if (aberto) scheduleCaseSave(); }, 400); };
    aberto = true; restauraIndice(); restauraPrevia(); nativo ? dlg.showModal() : dlg.setAttribute("open", "");
    abaGuia.hidden = !(ui.guiaTem && ui.guiaTem()); corpoGuia.replaceChildren(); ajudaFoco.hidden = true; ajudaFoco.replaceChildren(); aba("previa");
    rola.scrollTop = rolagem; atualiza(); if (ui.alertasAtualiza) ui.alertasAtualiza();
    const r = form.querySelector(".frow.missing") || form.querySelector(".frow:not([hidden])"); const c = r && r.querySelector("button[data-o], input, select");
    if (c){ const d = c.closest("details"); if (d) d.open = true; c.focus({ preventScroll: true }); r.scrollIntoView({ block: "center" }); }
  }
  /* aplica = true leva as respostas para a folha numa versão só; false volta ao estado de quando abriu */
  function fecha(aplica){
    if (!aberto) return;
    aberto = false; clearTimeout(tempo); clearTimeout(tRascunho); folhaViva = vivaOriginal; vivaOriginal = null;
    const pv = pendVar, pe = pend; pendVar = null; pend = []; ui.grandeSubtipoPreview = null;
    painel.classList.remove("em-grande"); rolagem = rola.scrollTop; marca.replaceWith(painel); marca = null;
    nativo && dlg.open ? dlg.close() : dlg.removeAttribute("open");
    rola.scrollTop = rolagem; avisou = false;
    if (aplica){
      let mexeu = false;
      if (pv != null && +pv !== microVar){ const s = $("microVar"); s.value = pv; microVarOriginal.call(s); mexeu = true; }
      for (const fn of pe){ try { fn(); mexeu = true; } catch (_) {} }
      if (mexeu || estado() !== foto.estado){ folhaViva("Checklist concluído"); setStatus("Checklist concluído e levado para o laudo. Voltar (F9) desfaz.", "ok"); }
    } else {
      usaMotor(foto.motor); if (sheet.innerHTML !== foto.html) poeHtml(sheet, foto.html);
      desenhaPainel(); if (typeof renderImuno === "function") renderImuno(); syncCaseInfo(); scheduleCaseSave();
      setStatus("Descartado: o checklist voltou ao que estava antes.");
    }
    foto = null;
  }
  function conclui(){
    const fl = faltam();
    if (fl.length && !avisou){ avisou = true; concluir.textContent = "Concluir assim mesmo"; vaiAoQueFalta(); return; }
    fecha(true); if (ui.aposConcluir) ui.aposConcluir();   // 162: avisa se o laudo ficou com pontos que não batem
  }
  ui.checklistGrande = () => aberto ? conclui() : abrir();
  ui.atualizaPreviaGrande = () => { if (aberto) desenhaPrevia(); };
  ui.checklistGrandeAberto = () => aberto; ui.fechaChecklistGrande = aplica => fecha(aplica);

  /* ---------- trocar de aba ou de máscara com o painel aberto: fecha antes, no caso certo ---------- */
  for (const nome of ["newTab", "switchTab", "closeCurrent", "closeTab", "openCase"]){ const o = ui[nome]; if (o) ui[nome] = (...a) => { fecha(true); return o(...a); }; }
  const escolhe = selectExam; selectExam = (...a) => { fecha(true); return escolhe(...a); };
})();

/* Imagens de referência (OMS, Commons): têm direitos autorais e NUNCA estão em src/, dist/ nem no repositório público.
   Ficam em laudos-juju/img/ do repositório privado e são lidas, só leitura, com a sessão dela (/gh-raw). Cache no IndexedDB do site (LRU ~60 MB);
   cada imagem só é buscada quando o item aparece na tela; sem sessão ou sem rede, um aviso discreto no lugar. */
(() => {
  "use strict";
  const ui = window.tutuV2, LIMITE = 60 * 1024 * 1024, MAX_UMA = 8 * 1024 * 1024, NOME_OK = /^[\w][\w.-]{0,120}\.(?:jpe?g|png|webp|gif)$/i;
  const MIME = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif" };
  const el = (tag, attrs = {}, ...kids) => { const n = ui.el(tag, attrs); n.append(...kids); return n; };
  const memo = new Map();   // arquivo -> Promise<{ url } | { erro }>
  let dbP = null;

  /* ---------- cache ---------- */
  const abreDb = () => dbP || (dbP = new Promise(res => {
    try { const r = indexedDB.open("laudos-juju-img", 1); r.onupgradeneeded = () => r.result.createObjectStore("img", { keyPath: "arq" }); r.onsuccess = () => res(r.result); r.onerror = r.onblocked = () => res(null); } catch (e) { res(null); }
  }));
  const pede = (db, modo, fn) => new Promise(res => { try { const t = db.transaction("img", modo), r = fn(t.objectStore("img")); t.oncomplete = () => res(r && r.result !== undefined ? r.result : true); t.onerror = t.onabort = () => res(null); } catch (e) { res(null); } });
  async function doCache(arq){
    const db = await abreDb(); if (!db) return null;
    const r = await pede(db, "readwrite", s => { const g = s.get(arq); g.onsuccess = () => { if (g.result) s.put({ ...g.result, t: Date.now() }); }; return g; });   // leitura renova o uso (LRU)
    return r && r !== true && r.blob ? r.blob : null;
  }
  async function guarda(arq, blob){
    const db = await abreDb(); if (!db) return;
    await pede(db, "readwrite", s => s.put({ arq, blob, n: blob.size, t: Date.now() }));
    const todos = await pede(db, "readonly", s => s.getAll()); if (!Array.isArray(todos)) return;
    let soma = todos.reduce((a, x) => a + (x.n || 0), 0);
    for (const x of todos.sort((a, b) => (a.t || 0) - (b.t || 0))){ if (soma <= LIMITE) break; if (x.arq === arq) continue; await pede(db, "readwrite", s => s.delete(x.arq)); soma -= x.n || 0; }
  }

  /* ---------- rede: GET {sessão}/gh-raw/pato/laudos-juju/img/<arquivo> ---------- */
  const tipoPorBytes = b => b[0] === 0xff && b[1] === 0xd8 ? "image/jpeg" : b[0] === 0x89 && b[1] === 0x50 ? "image/png" : b[0] === 0x47 && b[1] === 0x49 ? "image/gif" : b[0] === 0x52 && b[1] === 0x49 && b[8] === 0x57 ? "image/webp" : "";
  async function busca(arq){
    const sess = typeof sincSessao === "function" ? sincSessao() : null;
    if (!sess) return { erro: "sessao" };
    if (navigator.onLine === false) return { erro: "offline" };
    try {
      const r = await fetch(sess.url + "/gh-raw/pato/laudos-juju/img/" + encodeURIComponent(arq), { headers: { Authorization: "Bearer " + sess.sessionToken }, signal: AbortSignal.timeout(30000) });
      if (!r.ok) return { erro: r.status === 404 ? "falta" : "rede" };
      const buf = await r.arrayBuffer(); if (!buf.byteLength || buf.byteLength > MAX_UMA) return { erro: "rede" };
      const tipo = tipoPorBytes(new Uint8Array(buf, 0, Math.min(16, buf.byteLength)));
      if (!tipo) return { erro: "rede" };   // página de erro ou outra coisa: nunca vira imagem
      return { blob: new Blob([buf], { type: tipo }) };
    } catch (e) { return { erro: navigator.onLine === false ? "offline" : "rede" }; }
  }
  /* arquivo → Promise<{ url } | { erro }>; resultado com erro não fica guardado (tenta de novo quando a rede volta) */
  function carrega(arq){
    if (!NOME_OK.test(String(arq))) return Promise.resolve({ erro: "nome" });
    if (memo.has(arq)) return memo.get(arq);
    const p = (async () => {
      const c = await doCache(arq); if (c) return { url: URL.createObjectURL(c) };
      const r = await busca(arq); if (!r.blob) { memo.delete(arq); return { erro: r.erro }; }
      guarda(arq, r.blob); return { url: URL.createObjectURL(r.blob) };
    })();
    memo.set(arq, p); return p;
  }
  const AVISO = { sessao: "Imagem disponível quando conectada.", offline: "Imagem disponível quando conectada.", rede: "Imagem indisponível agora.", falta: "Imagem não encontrada.", nome: "Imagem indisponível." };

  /* ---------- miniatura (carrega só quando aparece) ---------- */
  const io = typeof IntersectionObserver === "function" ? new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting){ io.unobserve(e.target); e.target._carrega && e.target._carrega(); } }, { rootMargin: "120px" }) : null;
  function miniatura(arq, leg, lista, i){
    const fig = el("figure", { class: "img-mini", "data-arq": arq }), btn = ui.button("", () => { if (fig.dataset.ok) amplia(lista || [{ arq, leg }], i || 0); }, { class: "img-mini-b", "aria-label": "Ampliar imagem: " + (leg || arq), title: leg || "" });
    const aviso = el("span", { class: "img-off" }, "Carregando imagem…"); btn.append(aviso); fig.append(btn);
    if (leg) fig.append(el("figcaption", {}, leg));
    fig._carrega = async () => {
      const r = await carrega(arq); if (!fig.isConnected && !btn.isConnected) return;
      if (r.url){ const im = el("img", { src: r.url, alt: leg || "Imagem de referência", loading: "lazy", draggable: "false" }); fig.dataset.ok = "1"; btn.replaceChildren(im); }
      else { aviso.textContent = AVISO[r.erro] || AVISO.rede; fig.classList.add("off"); btn.disabled = true; }
    };
    io ? io.observe(fig) : fig._carrega();
    return fig;
  }

  /* ---------- ampliar: camada com legenda, ‹ › entre as imagens do mesmo item e Esc ---------- */
  const dlg = el("dialog", { id: "imgAmplia", class: "img-amplia", "aria-label": "Imagem ampliada" }), foto = el("img", { alt: "" }), leg = el("p", { class: "img-leg", id: "imgLeg" }), pos = el("span", { class: "img-pos" });
  const ant = ui.button("‹", () => vai(-1), { class: "img-nav ant", "aria-label": "Imagem anterior" }), prox = ui.button("›", () => vai(1), { class: "img-nav prox", "aria-label": "Próxima imagem" }), x = ui.button("✕", () => fecha(), { class: "img-x", "aria-label": "Fechar imagem", title: "Fechar · Esc" });
  dlg.append(x, ant, el("div", { class: "img-quadro" }, foto), prox, el("div", { class: "img-pe" }, leg, pos)); document.body.append(dlg);
  let lista = [], atual = 0;
  const fecha = () => { dlg.open ? dlg.close() : 0; };
  async function mostra(){
    const it = lista[atual]; if (!it) return;
    leg.textContent = it.leg || ""; pos.textContent = lista.length > 1 ? `${atual + 1} de ${lista.length}` : ""; ant.hidden = prox.hidden = lista.length < 2; foto.alt = it.leg || "Imagem de referência";
    const r = await carrega(it.arq); if (lista[atual] !== it) return;
    if (r.url) foto.src = r.url; else { foto.removeAttribute("src"); leg.textContent = (AVISO[r.erro] || AVISO.rede) + (it.leg ? " " + it.leg : ""); }
  }
  function vai(d){ if (lista.length < 2) return; atual = (atual + d + lista.length) % lista.length; mostra(); }
  function amplia(l, i){ lista = l; atual = Math.max(0, Math.min(i, l.length - 1)); foto.removeAttribute("src"); typeof dlg.showModal === "function" ? (dlg.open || dlg.showModal()) : dlg.setAttribute("open", ""); mostra(); x.focus({ preventScroll: true }); }
  dlg.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft"){ e.preventDefault(); e.stopPropagation(); vai(-1); }
    else if (e.key === "ArrowRight"){ e.preventDefault(); e.stopPropagation(); vai(1); }
    else if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); fecha(); }
  });
  dlg.addEventListener("click", e => { if (e.target === dlg || e.target.classList.contains("img-quadro")) fecha(); });
  dlg.addEventListener("cancel", e => { e.preventDefault(); e.stopPropagation(); fecha(); });
  ui.imagem = { carrega, miniatura, amplia, aberta: () => dlg.open };
})();

/* "O que procurar" (guia da máscara) e "?" explicativo em cada item do checklist.
   Guia: bloco recolhível no topo do checklist e aba no painel grande. "?": balão com texto e imagem ao passar o mouse, focar, tocar ou apertar "?" no item em foco. */
(() => {
  "use strict";
  const ui = window.tutuV2, form = $("form"), rola = $("checkRola");
  const el = (tag, attrs = {}, ...kids) => { const n = ui.el(tag, attrs); n.append(...kids); return n; };

  /* ---------- guia ---------- */
  const lista = (p, k) => p && Array.isArray(p[k]) ? p[k] : [];
  const guiaTem = p => ["essencial", "desejavel", "subtipos", "dif", "imgs"].some(k => lista(p, k).length > 0);
  function marcaSubtipoChecklist(st){
    const fnome = fold(st.nome || ""); if (!fnome) return false;
    const campo = allFields(cur).find(f => /tipo histol|subtipo|variante/i.test(f.label) && Array.isArray(f.opts) && f.opts.length);
    if (!campo) return false;
    const opt = campo.opts.find(o => { const fo = fold(o); return fo === fnome || fo.includes(fnome) || fnome.includes(fo); });
    if (!opt) return false;
    if (campo.type === "many"){
      const arr = Array.isArray(vals[campo.label]) ? vals[campo.label] : [];
      if (!arr.includes(opt)) setVal(campo, [...arr, opt]);
    } else {
      setVal(campo, opt);
    }
    changed();
    return true;
  }
  function formataFraseSubtipo(txt){
    const s = String(txt || "").trim(); if (!s) return "";
    const cap = s.charAt(0).toUpperCase() + s.slice(1);
    return /[.!?]$/.test(cap) ? cap : cap + ".";
  }
  function aplicaSubtipoNaFolha(st){
    const nomeAlvo = st.variante || st.nome;
    if (nomeAlvo && Array.isArray(cur.microNomes) && cur.microNomes.length){
      const fn = fold(nomeAlvo);
      const i = cur.microNomes.findIndex((n, idx) => (st.variante ? fold(n) === fn : idx > 0 && (fold(n) === fn || fold(n).includes(fn) || fn.includes(fold(n)))));
      if (i >= 0){
        if (microVar === i){ setStatus(`A variante "${cur.microNomes[i]}" já está na folha.`, "ok"); return; }
        const s = $("microVar"); s.value = String(i); s.onchange(); return;
      }
    }
    const alvoFrase = fold(st.frase || ""), alvoNome = fold(st.nome || "");
    for (const g of sheet.querySelectorAll('[data-s="micro"] .gap')){
      const o = parseGap(g.dataset.g); if (o.type !== "one" && o.type !== "many") continue;
      const opt = o.opts.find(x => { const fx = fold(x); return (alvoFrase && (fx === alvoFrase || fx.includes(alvoFrase) || alvoFrase.includes(fx))) || (alvoNome && (fx === alvoNome || fx.includes(alvoNome))); });
      if (opt){ guardaEdicao(); setGap(g, opt); g.scrollIntoView({ block: "nearest" }); setStatus(`"${st.nome}" posto na microscopia. Voltar (F9) desfaz.`, "ok"); return; }
    }
    const frasePronta = formataFraseSubtipo(st.frase);
    if (!frasePronta){ setStatus(`"${st.nome}" marcado no checklist.`, "ok"); return; }
    guardaEdicao();
    const existente = sheet.querySelector('[data-s="micro"][data-subtipo="1"]');
    if (existente){
      existente.textContent = frasePronta;
      existente.scrollIntoView({ block: "nearest" });
    } else {
      const p = elDoHtml(`<p style="${PSTYLE}">${esc(frasePronta)}</p>`);
      p.dataset.s = "micro"; p.dataset.subtipo = "1";
      const m = blocosMicro();
      if (m.length) m[m.length - 1].after(p); else sheet.append(p);
      p.scrollIntoView({ block: "nearest" });
    }
    pushVersion("Subtipo: " + st.nome); scheduleCaseSave();
    setStatus(`"${st.nome}" aplicado à microscopia. Voltar (F9) desfaz.`, "ok");
  }
  function usaSubtipo(st, botao){
    if (!cur) return;
    const marcou = marcaSubtipoChecklist(st);
    const grande = !!(ui.checklistGrandeAberto && ui.checklistGrandeAberto());
    document.querySelectorAll(".guia-usar.usado").forEach(b => { b.classList.remove("usado"); b.textContent = "Usar"; });
    if (botao){ botao.classList.add("usado"); botao.textContent = grande ? "Selecionado ✓" : "Aplicado ✓"; }
    if (grande){ ui.grandeSubtipoPreview = st; ui.atualizaPreviaGrande?.(); }
    if (ui.adiaNaGrande && ui.adiaNaGrande(() => aplicaSubtipoNaFolha(st), marcou ? `"${st.nome}" marcado no checklist e será aplicado à microscopia ao concluir.` : `"${st.nome}" será aplicado à microscopia ao concluir.`)) return;
    aplicaSubtipoNaFolha(st);
  }
  const secao = (t, cls, ...filhos) => { const s = el("section", { class: "guia-sec" + (cls ? " " + cls : "") }, el("h4", {}, t)); s.append(...filhos); return s; };
  const RE_IHQ_GUIA = /\b(imuno|ihq|ish|fish|p53|p16|p40|p63|ki-?67|ck\d|cd\d|her2|mmr|mlh1|msh2|msh6|pms2|pd-?l1|glipican|heppar|arginase|smad4|dpc4|gata3|ttf-?1|pax8|sox10|s100|hmb45|erg|braf|kras|nras|idh|pole|brca|wt1|er|pr|re|rp|eber|claudina|sinaptofisina|cromogranina|insm1|dog1|cd117|sdhb|tfe3|fgfr3|napsin|calretinina|d2-40|rcb)\b/i;
  function itemDidatico(texto){
    const s = String(texto || "").trim();
    const m = s.match(/^([^:—]{2,55}?)(\s*:\s*|\s+—\s+)(.+)$/);
    if (!m) return el("li", {}, s);
    return el("li", {}, el("b", {}, m[1] + m[2].trimEnd()), " " + m[3]);
  }
  function conteudoGuia(p){
    const box = el("div", { class: "guia-conteudo" });
    const marcas = (itens, cls) => { const ul = el("ul", { class: "guia-lista " + cls }); for (const t of itens) ul.append(itemDidatico(t)); return ul; };
    if (lista(p, "essencial").length) box.append(secao("O que confirmar na lâmina (essencial)", "guia-card-ess", marcas(p.essencial, "cheio")));
    const des = lista(p, "desejavel");
    if (des.length){
      const ihqItens = des.filter(t => RE_IHQ_GUIA.test(t));
      const bancadaItens = des.filter(t => !RE_IHQ_GUIA.test(t));
      if (bancadaItens.length) box.append(secao("Atenção na bancada & Armadilhas (CAP/OMS)", "guia-card-dica", marcas(bancadaItens, "vazio")));
      if (ihqItens.length) box.append(secao("Imuno-histoquímica & Molecular", "guia-card-ihq", marcas(ihqItens, "vazio")));
    }
    if (lista(p, "imgs").length) box.append(secao("Imagens de referência", "", el("div", { class: "guia-imgs" }, ...p.imgs.map((im, i) => ui.imagem.miniatura(im.arq, im.leg, p.imgs, i)))));
    if (lista(p, "subtipos").length){
      const grid = el("div", { class: "guia-subs" });
      for (const st of p.subtipos){
        const c = el("article", { class: "guia-sub" }, el("header", {}, el("b", {}, st.nome)));
        if (st.frase || st.variante){ const b = ui.button("Usar", () => usaSubtipo(st, b), { class: "guia-usar", title: st.variante ? "Trocar para esta variante da microscopia" : "Aplicar este subtipo na microscopia" }); b.setAttribute("aria-label", "Usar subtipo " + st.nome); c.firstChild.append(b); }
        c.append(el("p", {}, st.como));
        if (st.imgs.length) c.append(el("div", { class: "guia-imgs" }, ...st.imgs.map((im, i) => ui.imagem.miniatura(im.arq, im.leg, st.imgs, i))));
        grid.append(c);
      }
      box.append(secao("Subtipos e variantes", "", grid));
    }
    if (lista(p, "dif").length){ const ul = el("ul", { class: "guia-dif" }); for (const d of p.dif) ul.append(el("li", {}, el("b", {}, d.nome), " — " + d.t)); box.append(secao("Diagnósticos diferenciais", "", ul)); }
    if (p.titulo){
      /* links do tópico (20/12/2026): @po, @whoref e @capref da máscara levam direto à página; sem eles, a busca do site com o nome em inglês (@en) */
      const ok = u => /^https:\/\/[a-z0-9.-]+\.(pathologyoutlines\.com|iarc\.who\.int|cap\.org)\//i.test(String(u || "")) ? String(u) : "";
      const termo = encodeURIComponent((p.en || p.titulo).replace(/[·–—]/g, " ").trim());
      const po = ok(p.po) || "https://www.google.com/search?q=site%3Apathologyoutlines.com+" + termo;
      const who = ok(p.whoref) || "https://tumourclassification.iarc.who.int/welcome/";
      const a = (href, txt, exato) => el("a", { href, target: "_blank", rel: "noopener noreferrer", title: exato ? "Abre a página do tópico" : "Abre a busca do site" }, txt);
      /* 20/12/2026: discreto, só OMS e Pathology Outlines, no fim da aba */
      const links = el("div", { class: "guia-refs" }, "Referências: ", a(who, "OMS", !!ok(p.whoref)), " · ", a(po, "Pathology Outlines", !!ok(p.po)));
      box.append(links);
    }
    return box;
  }
  /* bloco recolhível, no topo do checklist lateral */
  const lat = el("details", { id: "guiaLat", class: "guia v2-check-bloco" }), resumo = el("summary", {}, "O que procurar"), corpoLat = el("div", { class: "guia-corpo" });
  lat.append(resumo, corpoLat); lat.hidden = true; lat.open = store.get("sin.v2.guia") === "1";
  $("form").before(lat);
  let desenhado = null;
  const desenhaLat = () => {
    const tem = !!cur && guiaTem(cur); lat.hidden = !tem;
    if (!tem){ corpoLat.replaceChildren(); desenhado = null; return; }
    if (lat.open && desenhado !== cur){ corpoLat.replaceChildren(conteudoGuia(cur)); desenhado = cur; }
    if (!lat.open) { corpoLat.replaceChildren(); desenhado = null; }
  };
  lat.addEventListener("toggle", () => { store.set("sin.v2.guia", lat.open ? "1" : "0"); desenhaLat(); });
  const notasCab = $("notasBox")?.previousElementSibling?.previousElementSibling;
  const notasQ = el("span", { id: "notasAjudaQ", class: "ajuda-q", role: "button", tabindex: "0", "aria-label": "Dicas de bancada desta máscara (CAP/OMS)", hidden: "" });
  notasQ.style.marginRight = "auto";
  if (notasCab && notasCab.tagName === "H3") ($("notaAdd") || notasCab.lastChild)?.before(notasQ);
  const dicaNotas = () => {
    const des = lista(cur, "desejavel");
    if (!des.length) return null;
    return { nome: "Dicas de bancada · " + cur.titulo, aj: { t: des.join("\n\n"), fonte: "CAP / OMS — uso interno no checklist (não vai para o laudo)" } };
  };
  const dp = desenhaPainel; desenhaPainel = (...a) => { dp(...a); desenhaLat(); notasQ.hidden = !lista(cur, "desejavel").length; }; desenhaLat(); notasQ.hidden = !lista(cur, "desejavel").length;
  ui.guiaTem = () => guiaTem(cur); ui.guiaMonta = alvo => alvo.replaceChildren(cur && guiaTem(cur) ? conteudoGuia(cur) : el("p", { class: "hint" }, "Esta máscara não tem guia."));

  /* ---------- "?" ---------- */
  const tip = el("div", { id: "ajudaTip", class: "ajuda-tip", role: "tooltip", hidden: "" }); document.body.append(tip);
  let ancora = null, sumir = 0, porClique = false, tMostrou = 0;
  const qEl = (nome, op) => { const q = el("span", { class: "ajuda-q" + (op ? " op" : ""), role: op ? "presentation" : "button", "aria-label": "Ajuda: " + nome, "data-aj": "1" }); if (!op) q.tabIndex = 0; else q.setAttribute("aria-hidden", "true"); return q; };
  /* ajuda do item a partir do elemento: opção (botão) ou campo (rótulo/linha) → { aj, nome } */
  function ajudaDe(alvo, soCampo){
    const row = alvo && alvo.closest && alvo.closest(".frow"); if (!row || !cur) return null;
    const label = row.dataset.label, b = !soCampo && alvo.closest("button[data-o]");
    if (b){ const a = ajudaAcha(cur, label, b.dataset.o); if (a) return { aj: a, nome: b.dataset.o }; }
    const a = ajudaAcha(cur, label, null); return a ? { aj: a, nome: label.replace(/\*$/, "") } : null;
  }
  const conteudoAjuda = (a, grande) => {
    const d = el("div", { class: "ajuda-corpo" }, el("p", {}, a.aj.t));
    const imgs = (a.aj.img || []).map((arq, i) => ({ arq, leg: (a.aj.leg || [])[i] || "" }));
    if (imgs.length) d.append(el("div", { class: "guia-imgs" + (grande ? " grande" : "") }, ...imgs.map((im, i) => ui.imagem.miniatura(im.arq, im.leg, imgs, i))));
    if (a.aj.fonte) d.append(el("small", { class: "ajuda-fonte" }, a.aj.fonte));
    return d;
  };
  function escondeTip(){ clearTimeout(sumir); tip.hidden = true; tip.replaceChildren(); ancora = null; porClique = false; }
  function mostraTip(alvo, a){
    clearTimeout(sumir); ancora = alvo; tMostrou = Date.now();
    const host = document.querySelector("dialog.v2-grande[open]") || document.body; if (tip.parentNode !== host) host.append(tip);
    tip.replaceChildren(el("b", { class: "ajuda-nome" }, a.nome), conteudoAjuda(a)); tip.hidden = false; tip.style.left = "0px"; tip.style.top = "0px";
    const r = alvo.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, vw = innerWidth, vh = innerHeight;
    let x = r.left + r.width / 2 - w / 2, y = r.bottom + 8;
    if (y + h > vh - 8) y = Math.max(8, r.top - h - 8);
    x = Math.max(8, Math.min(x, vw - w - 8)); tip.style.left = x + "px"; tip.style.top = y + "px";
  }
  const logo = () => { clearTimeout(sumir); sumir = setTimeout(escondeTip, 160); };
  tip.addEventListener("mouseenter", () => clearTimeout(sumir)); tip.addEventListener("mouseleave", logo);
  const grandeAberto = () => !!(ui.checklistGrandeAberto && ui.checklistGrandeAberto());
  /* coluna da direita do painel grande: explicação do item em foco, fixa, com a imagem maior */
  function fixa(a){
    const c = ui.grandeAjudaEl; if (!c) return;
    if (!a){ c.hidden = true; c.replaceChildren(); return; }
    c.hidden = false; c.replaceChildren(el("b", { class: "ajuda-nome" }, a.nome), conteudoAjuda(a, true));
  }
  notasQ.addEventListener("mouseenter", () => { const a = dicaNotas(); if (a){ mostraTip(notasQ, a); if (grandeAberto()) fixa(a); } });
  notasQ.addEventListener("mouseleave", logo);
  notasQ.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); const a = dicaNotas(); if (!a) return; if (ancora === notasQ && !tip.hidden && porClique){ escondeTip(); return; } mostraTip(notasQ, a); porClique = true; if (grandeAberto()) fixa(a); });
  notasQ.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " " || e.key === "?"){ e.preventDefault(); const a = dicaNotas(); if (a){ mostraTip(notasQ, a); if (grandeAberto()) fixa(a); } } });
  form.addEventListener("mouseover", e => { const q = e.target.closest && e.target.closest(".ajuda-q"); if (!q) return; const a = ajudaDe(q, !q.classList.contains("op")); if (a){ mostraTip(q, a); if (grandeAberto()) fixa(a); } });
  form.addEventListener("mouseout", e => { if (e.target.closest && e.target.closest(".ajuda-q")) logo(); });
  form.addEventListener("focusin", e => {
    if (e.target.closest && e.target.closest(".ajuda-q")){ const q = e.target.closest(".ajuda-q"), a = ajudaDe(q, true); if (a) mostraTip(q, a); }
    else if (ancora) escondeTip();
    if (grandeAberto()) fixa(ajudaDe(e.target, false));
  });
  form.addEventListener("focusout", e => { if (e.target.closest && e.target.closest(".ajuda-q")) logo(); });
  /* o "?" nunca marca a opção; no toque, abre e fecha o balão */
  form.addEventListener("click", e => {
    const q = e.target.closest && e.target.closest(".ajuda-q"); if (!q) return;
    e.preventDefault(); e.stopPropagation();
    if (ancora === q && !tip.hidden && porClique){ escondeTip(); return; }   // tocar de novo fecha; o balão aberto só pelo mouse não fecha
    const a = ajudaDe(q, !q.classList.contains("op")); if (a){ mostraTip(q, a); porClique = true; }
  }, true);
  /* tecla "?" no item em foco; Esc fecha o balão */
  form.addEventListener("keydown", e => {
    if (e.key === "Escape" && !tip.hidden){ escondeTip(); e.stopPropagation(); return; }
    if (e.key !== "?" || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target; if (!t || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    const a = ajudaDe(t, false); e.preventDefault();
    if (!a){ setStatus("Este item não tem explicação.", ""); return; }
    if (ancora === t && !tip.hidden) escondeTip(); else mostraTip(t, a);
    if (grandeAberto()) fixa(a);
  });
  document.addEventListener("scroll", () => { if (!tip.hidden && Date.now() - tMostrou > 400) escondeTip(); }, true);   // rolar fecha o balão (menos o ajuste de rolagem logo depois de abrir)
  /* decora cada linha do checklist: "?" ao lado do rótulo e das opções que têm explicação */
  const fr = fieldRow;
  fieldRow = f => {
    const row = fr(f);
    try {
      const cab = row.querySelector(".flab > span:first-child");
      if (cab && ajudaAcha(cur, f.label, null)) cab.append(qEl(f.label, false));
      for (const b of row.querySelectorAll("button[data-o]")) if (ajudaAcha(cur, f.label, b.dataset.o)){ b.classList.add("com-ajuda"); b.append(qEl(b.dataset.o, true)); }
    } catch (e) { /* a ajuda nunca pode quebrar o checklist */ }
    return row;
  };
  if (cur && $("form").children.length) renderForm();
})();

/* Alertas de incoerência: o que a folha diz contradiz o checklist (ou o próprio checklist, ou o texto não combina com o caso).
   Tudo local, sem IA. O motor está em 25-conferencia-local.js; aqui ficam o sublinhado ondulado, os cartões, o aviso perto do campo e a trava na cópia. */
(() => {
  "use strict";
  const ui = window.tutuV2, form = $("form");
  const el = (tag, attrs = {}, ...kids) => { const n = ui.el(tag, attrs); n.append(...kids); return n; };
  const dispensadosPor = new Map();   // caso → ids de avisos que ela marcou "Está certo assim"
  let abertos = [], blocos = [];
  const chaveCaso = () => String((ui.activeId && ui.activeId()) || caseId || "caso");
  const dispensados = () => { const k = chaveCaso(); if (!dispensadosPor.has(k)) dispensadosPor.set(k, new Set()); return dispensadosPor.get(k); };
  const grandeAberto = () => !!(ui.checklistGrandeAberto && ui.checklistGrandeAberto());

  /* ---------- texto da folha com o mapa para o DOM (sublinhar o trecho certo) ---------- */
  function textoComMapa(raiz){
    let s = ""; const mapa = [];
    const anda = n => {
      if (n.nodeType === 3){ mapa.push({ n, ini: s.length, len: n.nodeValue.length }); s += n.nodeValue; return; }
      if (n.nodeType !== 1) return;
      if (n.classList.contains("gap")){ const t = n.firstChild; if (n.dataset.f && n.dataset.v !== "" && t && t.nodeType === 3){ mapa.push({ n: t, ini: s.length, len: t.nodeValue.length }); s += t.nodeValue; } return; }   // lacuna vazia não conta
      if (n.tagName === "BR"){ s += " "; return; }
      for (const c of n.childNodes) anda(c);
    };
    anda(raiz); return { s, mapa };
  }
  /* blocos da folha que são dela: tira os que o próprio checklist escreveu e ela não mexeu */
  const blocosDela = () => filhosDaFolha().filter(e => !/^(?:tit|br)$/.test(e.dataset.s || "") && !(e.dataset.a != null && ["syn", "nota", "refs", "diag", "cons"].includes(e.dataset.s) && textoDoBloco(e) === e.dataset.a)).map(e => ({ el: e, ...textoComMapa(e) })).filter(b => b.s.trim());
  function rangeDe(b, ini, fim){
    let a = null, z = null;
    for (const m of b.mapa){ if (!a && m.ini + m.len > ini) a = [m.n, Math.max(0, ini - m.ini)]; if (m.ini < fim) z = [m.n, Math.min(m.len, fim - m.ini)]; }
    if (!a || !z) return null;
    try { const r = document.createRange(); r.setStart(...a); r.setEnd(...z); return r.collapsed ? null : r; } catch (e) { return null; }
  }

  /* ---------- cálculo ---------- */
  const idDe = a => Math.abs(hash([a.tipo, a.assunto, a.campo || "", a.bloco ? a.bloco.s.slice(a.ini, a.fim) : a.m, a.campo ? JSON.stringify(vals[a.campo] ?? "") : ""].join("|"))).toString(36);
  function calcula(){
    if (!cur) return [];
    const campos = allFields(cur).filter(f => visivel(f) && temValor(f)).map(f => ({ label: f.label, val: vals[f.label], opts: f.opts })), grande = grandeAberto();
    blocos = grande ? [] : blocosDela();
    const proto = { id: cur.id, titulo: cur.titulo, topo: cur.topo || "", grupo: cur.grupo, incompativel: cur.incompativel || [] }, d = dadosDoChecklist();
    const al = incoerencias(blocos.map(b => b.s), campos, { proto, d, coerencia: typeof COERENCIA_DADOS !== "undefined" ? COERENCIA_DADOS : {} });
    for (const a of al) if (a.linha != null) a.bloco = blocos[a.linha];
    if (!grande){   // números (tamanho, linfonodos, grau, lateralidade): a conferência de sempre
      for (const x of conferencia(blocos.map(b => b.s).join("\n"), d)){
        if (al.some(a => a.assunto === x.t && a.m === x.m)) continue;
        const a = { tipo: "folha", assunto: x.t, m: x.m };
        if (x.k && x.k !== "tam") a.fixa = { num: { k: x.k, v: x.v } };
        if (x.frase){   // acha o trecho na folha: sublinhado, "Ver na folha" e os mesmos botões dos outros avisos
          const i = blocos.findIndex(b => b.s.replace(/\u00a0/g, " ").includes(x.frase));
          if (i >= 0){ const ini = blocos[i].s.replace(/\u00a0/g, " ").indexOf(x.frase); Object.assign(a, { linha: i, bloco: blocos[i], ini, fim: ini + x.frase.length }); }
        }
        al.push(a);
      }
    }
    for (const a of al) a.id = idDe(a);
    return al;
  }
  const lista = () => { const dis = dispensados(); return calcula().filter(a => !dis.has(a.id)); };

  /* ---------- sublinhado ondulado (CSS Highlight API: nada é gravado no texto nem vai ao copiar) ---------- */
  const temHL = typeof CSS !== "undefined" && CSS.highlights && typeof Highlight === "function";
  let faixas = [];
  function sublinha(){
    faixas = abertos.map(a => ({ a, r: a.bloco && a.bloco.el.isConnected ? rangeDe(a.bloco, a.ini, a.fim) : null })).filter(x => x.r);
    if (!temHL) return;
    if (faixas.length) CSS.highlights.set("incoerencia", new Highlight(...faixas.map(x => x.r))); else CSS.highlights.delete("incoerencia");
  }
  /* balão que explica, ao passar o mouse no trecho sublinhado */
  const balao = el("div", { id: "alertaBalao", class: "alerta-balao", role: "tooltip", hidden: "" }); document.body.append(balao);
  const pontoEm = (x, y) => { if (document.caretPositionFromPoint){ const p = document.caretPositionFromPoint(x, y); return p ? [p.offsetNode, p.offset] : null; } const r = document.caretRangeFromPoint && document.caretRangeFromPoint(x, y); return r ? [r.startContainer, r.startOffset] : null; };
  let tm = 0;
  sheet.addEventListener("mousemove", e => {
    if (tm || !faixas.length) return; tm = setTimeout(() => { tm = 0; }, 60);
    const p = pontoEm(e.clientX, e.clientY), achada = p && faixas.find(f => { try { return f.r.comparePoint(p[0], p[1]) === 0; } catch (x) { return false; } });
    if (!achada){ balao.hidden = true; return; }
    balao.replaceChildren(el("b", {}, achada.a.assunto), " " + achada.a.m); balao.hidden = false;
    const w = balao.offsetWidth, h = balao.offsetHeight; balao.style.left = Math.max(8, Math.min(e.clientX - 20, innerWidth - w - 8)) + "px"; balao.style.top = (e.clientY + 22 + h > innerHeight ? e.clientY - h - 12 : e.clientY + 22) + "px";
  });
  sheet.addEventListener("mouseleave", () => { balao.hidden = true; });

  /* ---------- correções ---------- */
  const campoDe = rotulo => allFields(cur).find(f => f.label === rotulo);
  const topoDe = id => (typeof CONF_TOP !== "undefined" ? CONF_TOP.find(t => t.id === id) : null) || null;
  /* opção do campo que diz o mesmo que o texto da folha (única, ou nenhuma) */
  function opcaoParaTexto(a){
    const f = a.fixa && campoDe(a.fixa.label); if (!f || f.type !== "opt") return null;
    if (a.fixa.opcao) return f.opts.includes(a.fixa.opcao) ? a.fixa.opcao : null;
    const top = topoDe(a.fixa.top), c = f.opts.filter(o => confValPol(o, top) === a.fixa.pol);
    return c.length === 1 ? c[0] : null;
  }
  /* lacuna da folha, dentro do trecho que contradiz, que tem uma opção com o sentido do checklist */
  function lacunaParaChecklist(a){
    if (!a.fixa || !a.fixa.pol || !a.bloco) return null;
    const querPol = a.fixa.pol === "neg" ? "pos" : "neg", top = topoDe(a.fixa.top);
    for (const m of a.bloco.mapa){
      const g = m.n.parentElement; if (!g || !g.classList.contains("gap") || !g.dataset.f || m.ini + m.len <= a.ini || m.ini >= a.fim) continue;
      const o = parseGap(g.dataset.g); if (o.type !== "one") continue;
      const c = o.opts.filter(x => confValPol(x, top) === querPol); if (c.length === 1) return { g, opt: c[0] };
    }
    return null;
  }
  /* número do checklist que diz outra coisa que a folha: só quando é um único campo numérico */
  function campoNumero(a){
    if (!a.fixa || !a.fixa.num || typeof CONF_CAMPOS === "undefined" || !CONF_CAMPOS[a.fixa.num.k]) return null;
    const fs = allFields(cur).filter(f => CONF_CAMPOS[a.fixa.num.k].test(f.label) && visivel(f));
    return fs.length === 1 && fs[0].type === "num" ? fs[0] : null;
  }
  function corrigeNumero(a){
    const f = campoNumero(a); if (!f) return;
    setVal(f, String(a.fixa.num.v)); redesenhaLinhas([f.label, ...recalcula()]); refreshState(); folhaViva("Checklist: " + f.label.replace(/\*$/, ""));
    setStatus(`"${f.label.replace(/\*$/, "")}" no checklist agora diz ${a.fixa.num.v}. Voltar (F9) desfaz.`, "ok");
  }
  function corrigeChecklist(a){
    if (a.fixa && a.fixa.num) return corrigeNumero(a);
    const f = campoDe(a.fixa.label), op = opcaoParaTexto(a); if (!f || !op) return;
    setVal(f, f.multi ? [op] : op); redesenhaLinhas([f.label, ...recalcula()]); refreshState(); folhaViva("Checklist: " + f.label.replace(/\*$/, ""));
    setStatus(`"${f.label.replace(/\*$/, "")}" no checklist agora diz "${op}". Voltar (F9) desfaz.`, "ok");
  }
  function corrigeFolha(a){
    const x = lacunaParaChecklist(a); if (!x) return;
    guardaEdicao(); setGap(x.g, x.opt); setStatus("O texto da folha agora diz o mesmo que o checklist. Voltar (F9) desfaz.", "ok");
  }
  function vaiNaFolha(a){
    if (!a.bloco || !a.bloco.el.isConnected) return;
    a.bloco.el.scrollIntoView({ block: "center" }); a.bloco.el.classList.add("v2-pisca"); setTimeout(() => a.bloco.el.classList.remove("v2-pisca"), 1400);
  }

  /* ---------- cartões no topo do checklist e no painel grande ---------- */
  ui.alertasCartoes = box => {
    for (const a of abertos){
      const c = el("div", { class: "alerta-card", "data-id": a.id, role: "alert" }), acoes = el("div", { class: "v2-check-acoes" });
      c.append(el("p", {}, el("b", {}, a.assunto), " " + a.m), acoes);
      if (a.bloco && !grandeAberto()) acoes.append(ui.button("Ver na folha", () => vaiNaFolha(a)));
      if (lacunaParaChecklist(a)) acoes.append(ui.button("Corrigir pelo checklist", () => corrigeFolha(a), { title: "Troca a lacuna da microscopia para dizer o mesmo que o checklist" }));
      if (opcaoParaTexto(a) || campoNumero(a)) acoes.append(ui.button("Corrigir o checklist", () => corrigeChecklist(a), { title: "Muda a resposta do checklist para o que a folha diz" }));
      acoes.append(ui.button("Está certo assim", () => { dispensados().add(a.id); mostraOfertas(); }, { title: "Não avisar de novo sobre isto, a menos que o texto ou a resposta mudem" }));
      box.append(c);
    }
  };
  /* aviso imediato, perto do campo */
  function avisosNosCampos(){
    for (const n of form.querySelectorAll(".aviso-campo")) n.remove();
    for (const a of abertos){
      if (!a.campo) continue; const row = [...form.querySelectorAll(".frow")].find(r => r.dataset.label === a.campo); if (!row || row.hidden) continue;
      row.append(el("div", { class: "aviso-campo", role: "alert" }, el("b", {}, a.assunto + ": "), a.m));
    }
    for (const r of form.querySelectorAll(".frow")) r.classList.toggle("com-aviso", !!r.querySelector(".aviso-campo"));
  }
  function atualiza(){
    abertos = lista(); sublinha(); avisosNosCampos();
    ui.alertas = abertos; ui.alertasAbertos = () => abertos.length;
  }
  const mo = mostraOfertas; mostraOfertas = () => { atualiza(); mo(); };
  ui.alertasAtualiza = () => mostraOfertas();
  mostraOfertas();

  /* ---------- trava: copiar (e concluir o painel grande) com contradição aberta ---------- */
  function janela({ titulo, texto, voltar, seguir }){
    return new Promise(res => {
      const dlg = el("dialog", { class: "alerta-trava", "aria-labelledby": "alertaTravaT", "aria-modal": "true" }), ul = el("ul", {});
      for (const a of abertos) ul.append(el("li", {}, el("b", {}, a.assunto), " " + a.m));
      const b1 = ui.button(voltar, () => fim(false), { class: "alerta-voltar" }), b2 = ui.button(seguir, () => fim(true), { class: "alerta-seguir" });
      const fim = ok => { dlg.close(); dlg.remove(); res(ok); };
      dlg.append(el("h2", { id: "alertaTravaT" }, titulo), el("p", {}, texto), ul, el("div", { class: "alerta-acoes" }, b1, b2));
      dlg.addEventListener("cancel", e => { e.preventDefault(); fim(false); });
      document.body.append(dlg); typeof dlg.showModal === "function" ? dlg.showModal() : dlg.setAttribute("open", ""); b1.focus();
    });
  }
  const cop = doCopy;
  let naJanela = false;   // só uma janela de trava por vez (atalho apertado duas vezes não empilha)
  const confirmaCom = async cfg => { if (naJanela) return false; naJanela = true; try { return await janela(cfg); } finally { naJanela = false; } };
  const voltarAoErro = () => { const c = $("checkConfere"); if (!c.hidden) c.scrollIntoView({ block: "nearest" }); const p = abertos[0]; if (p && p.bloco) vaiNaFolha(p); };
  doCopy = async (...a) => {
    if (naJanela) return;
    abertos = lista();
    if (abertos.length && !(await confirmaCom({ titulo: "Há pontos que não batem", texto: "Confira antes de copiar o laudo:", voltar: "Voltar e corrigir", seguir: "Copiar assim mesmo" }))){ voltarAoErro(); return; }
    return cop(...a);
  };
  /* Ctrl+C / Ctrl+A da folha: seleção grande (mais da metade do texto) com contradição aberta passa pela mesma janela; trecho pequeno copia livre */
  let liberaCopia = false;
  sheet.addEventListener("copy", e => {
    if (liberaCopia || !cur || grandeAberto()) return;
    const sel = getSelection(); if (!sel.rangeCount || sel.isCollapsed) return;
    const total = sheet.textContent.trim().length, parte = sel.toString().trim().length;
    if (!total || parte < total * 0.5) return;
    abertos = lista(); if (!abertos.length) return;
    e.preventDefault(); if (naJanela) return;
    const r = sel.getRangeAt(0).cloneRange();
    confirmaCom({ titulo: "Há pontos que não batem", texto: "Você selecionou quase todo o laudo. Confira antes de copiar:", voltar: "Voltar e corrigir", seguir: "Copiar assim mesmo" }).then(ok => {
      if (!ok){ voltarAoErro(); return; }
      sel.removeAllRanges(); sel.addRange(r); liberaCopia = true; try { document.execCommand("copy"); } finally { liberaCopia = false; }
      setStatus("Copiado assim mesmo, com pontos que não batem.", "ok");
    });
  });
  /* histórico: o laudo antigo não é conferido contra um checklist que já mudou; o aviso fica visível junto da mensagem */
  const hc = $("histCopy").onclick;
  $("histCopy").onclick = async () => { await hc(); if (/^Copiado/.test($("histMsg").textContent)) $("histMsg").textContent = "Copiado. Este laudo do histórico não foi conferido com o checklist: retome o caso para conferir."; };
  ui.aposConcluir = async () => {
    atualiza(); mo();
    if (!abertos.length) return;
    const volta = !(await janela({ titulo: "O laudo ficou com pontos que não batem", texto: "O checklist foi levado para o laudo. Confira:", voltar: "Voltar e corrigir", seguir: "Seguir assim mesmo" }));
    if (volta){ if (abertos.some(a => a.tipo === "checklist")) ui.checklistGrande && ui.checklistGrande(); else if (abertos[0] && abertos[0].bloco) vaiNaFolha(abertos[0]); }
  };
})();

/* ================= Corretor: lógica pura (diff por palavra e seções), sem DOM; testada no smoke (fase 2b) ================= */
// corretorDiff(a, b) -> [{ t:"eq"|"del"|"ins", s:"palavra" }]; LCS por palavra, com corte de prefixo/sufixo comuns.
// Acima do teto da tabela (n*m células de 4 bytes) compara por frase e, se ainda passar do teto, o miolo vira um bloco só; nesses casos o resultado traz .aproximado = true.
const COR_TETO = 4000000;
function corretorLcs(A, B){
  const n = A.length, m = B.length, out = [], L = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0;
  while (i < n || j < m){
    if (i < n && j < m && A[i] === B[j]){ out.push({ t:"eq", s:A[i] }); i++; j++; }
    else if (i < n && (j >= m || L[i + 1][j] >= L[i][j + 1])) out.push({ t:"del", s:A[i++] });
    else out.push({ t:"ins", s:B[j++] });
  }
  return out;
}
// Tira prefixo/sufixo iguais e diferencia o miolo; devolve { pre, meio:[A,B], suf }.
function corretorCortar(x, y){
  let i0 = 0; while (i0 < x.length && i0 < y.length && x[i0] === y[i0]) i0++;
  let fx = x.length, fy = y.length; while (fx > i0 && fy > i0 && x[fx - 1] === y[fy - 1]){ fx--; fy--; }
  return { pre: x.slice(0, i0), A: x.slice(i0, fx), B: y.slice(i0, fy), suf: x.slice(fx) };
}
function corretorDiff(a, b){
  const c = corretorCortar(String(a || "").split(/\s+/).filter(Boolean), String(b || "").split(/\s+/).filter(Boolean));
  const eq = s => ({ t:"eq", s }); let meio, aprox = false;
  if (c.A.length * c.B.length <= COR_TETO) meio = corretorLcs(c.A, c.B);
  else {
    aprox = true;
    const frases = ws => ws.join(" ").split(/(?<=[.!?;])\s+/).filter(Boolean), f = corretorCortar(frases(c.A), frases(c.B));
    const miolo = f.A.length * f.B.length <= COR_TETO ? corretorLcs(f.A, f.B) : [...(f.A.length ? [{ t:"del", s:f.A.join(" ") }] : []), ...(f.B.length ? [{ t:"ins", s:f.B.join(" ") }] : [])];
    meio = [...f.pre.map(eq), ...miolo, ...f.suf.map(eq)];
  }
  const out = [...c.pre.map(eq), ...meio, ...c.suf.map(eq)]; out.aproximado = aprox;
  return out;
}// Agrupa tokens vizinhos alterados em mudanças { de, para } (o que saiu e o que entrou no mesmo ponto).
function corretorMudancas(tokens){
  const res = []; let cur = null;
  for (const k of tokens){
    if (k.t === "eq"){ cur = null; continue; }
    if (!cur){ cur = { de:"", para:"" }; res.push(cur); }
    if (k.t === "del") cur.de += (cur.de ? " " : "") + k.s; else cur.para += (cur.para ? " " : "") + k.s;
  }
  return res;
}
const COR_SECOES = [["Macroscopia", /^(descri[cç][aã]o )?macrosc[oó]pi(a|ca)$/], ["Microscopia", /^(descri[cç][aã]o )?microsc[oó]pi(a|ca)$/], ["Diagnóstico", /^(diagn[oó]stico|conclus[aã]o)$/], ["Nota", /^(notas?|coment[aá]rios?)$/]];
// Divide o laudo em seções pelo cabeçalho (com ou sem ":" e com texto na mesma linha); o que vem antes é "Texto".
function corretorSecoes(texto){
  const out = {}; let nome = "Texto";
  for (const linha of String(texto || "").replace(/\r/g, "").split("\n")){
    const limpa = linha.replace(/<\/?[bui]>/gi, "").replace(/[*_#]/g, "").trim();
    const m = /^([^:]{3,40}?)\s*(?::\s*(.*))?$/.exec(limpa);
    const alvo = m ? COR_SECOES.find(([, re]) => re.test(fold(m[1]))) : null;
    if (alvo){ nome = alvo[0]; (out[nome] ||= []); if (m[2]) out[nome].push(m[2]); }
    else (out[nome] ||= []).push(linha);
  }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.join("\n").trim()]).filter(([, v]) => v));
}
// Análise completa: por seção, tokens do diff e mudanças; totais de palavras tiradas e postas.
function corretorAnalisar(antes, depois){
  const a = corretorSecoes(antes), b = corretorSecoes(depois), secoes = [];
  let rem = 0, add = 0, aprox = false;
  for (const nome of new Set([...Object.keys(a), ...Object.keys(b)])){
    const tokens = corretorDiff(a[nome] || "", b[nome] || ""), mud = corretorMudancas(tokens);
    if (tokens.aproximado) aprox = true;
    rem += tokens.filter(k => k.t === "del").length; add += tokens.filter(k => k.t === "ins").length;
    secoes.push({ nome, tokens, mudancas: mud });
  }
  const ordem = ["Texto", "Macroscopia", "Microscopia", "Diagnóstico", "Nota"];
  secoes.sort((p, q) => ordem.indexOf(p.nome) - ordem.indexOf(q.nome));
  return { secoes, aproximado: aprox, removidas: rem, adicionadas: add, mudancas: secoes.reduce((s, x) => s + x.mudancas.length, 0) };
}

/* ================= Sincronia: partes puras (caminho, base64, decisão de mesclagem); testadas no smoke (fase 2b) ================= */
// Cada documento vira um arquivo laudos-juju/<coleção>/<id>.json no repo privado de dados (pelo Worker pato-auth).
const sincNomeArquivo = id => [...String(id)].map(c => /[A-Za-z0-9_-]/.test(c) ? c : "~" + c.codePointAt(0).toString(16) + "~").join("");   // ~hex~ por caractere fora de [A-Za-z0-9_-]: seguro e sem colisão
const sincCaminho = (col, id) => "laudos-juju/" + col + "/" + sincNomeArquivo(id) + ".json";
function sincB64(txt){ const b = new TextEncoder().encode(txt); let s = ""; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); }
function sincDeB64(b64){ const s = atob(String(b64).replace(/\s+/g, "")), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return new TextDecoder().decode(b); }
// Mescla por documento: vale a versão de maior marca de tempo (empate fica com a local). metaLocal = { t, del } ou undefined.
// Documento local sem marca (nunca sincronizado) ou com t = 0 (sem data real) nunca vence a nuvem.
const sincDecidir = (metaLocal, tRemoto) => (!metaLocal || !Number(metaLocal.t) || Number(tRemoto) > Number(metaLocal.t)) ? "aplicar" : "manter";
// Só sobe o que está escrito aqui; coleção, chave de config ou origem de regra desconhecida nunca sai deste aparelho.
// "sempre": máscaras editadas, o modelo do laudo e as regras que ela digitou (valor null = regra apagada, sem texto).
// "texto" (pode trazer trecho de laudo, só com o interruptor ligado): casos, correções, exemplos, regras aprendidas e as palavras do dicionário, que vêm da folha.
const SINC_LISTA = {
  protocolos: () => "sempre",
  config: id => id === "modelo" ? "sempre" : id === "dicionario" ? "texto" : undefined,
  regras: (id, v) => !v || !v.origem ? "sempre" : v.origem === "aprendida" ? "texto" : undefined,
  casos: () => "texto", corretor: () => "texto", exemplos: () => "texto"
};
const sincClasse = (col, valor, id) => (Object.hasOwn(SINC_LISTA, col) && SINC_LISTA[col](id, valor)) || "nunca";
const sincPermitido = (col, valor, textoLigado, id) => { const c = sincClasse(col, valor, id); return c === "sempre" || (c === "texto" && !!textoLigado); };
// Filtro local (não pega tudo): CPF, datas, números após prontuário/registro/exame/atendimento/convênio e linhas Nome:/Paciente:/Mãe:.
function sincFiltrarTexto(s){
  return String(s)
    .replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, "{cpf}")
    .replace(/\b(?:\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4}|\d{4}-\d{2}-\d{2})\b/g, "{data}")
    .replace(/\b(prontu[aá]rio|registro|exame|atendimento|conv[eê]nio)(\s*(?:n[ºo°]\.?|n\.|n[uú]mero)?\s*[:\-]?\s*)\d[\d.\-\/]*/gi, "$1$2{num}")
    .replace(/((?:^|\n|<br\s*\/?>|<\/(?:div|p|li|h\d)>)\s*(?:<[^>]+>)*\s*)(nome(?: da m[aã]e| do paciente)?|paciente|m[aã]e)(\s*(?:<\/[^>]+>)*\s*:)(\s*(?:<\/[^>]+>)*)[^\n<]*/gi, "$1$2$3$4 {removido}");
}
const SINC_CHAVES_LIVRES = new Set(["atualizadoEm", "criadoEm", "id", "protocolo", "origem"]);
function sincFiltrarValor(v, chave){
  if (typeof v === "string") return SINC_CHAVES_LIVRES.has(chave) ? v : sincFiltrarTexto(v);
  if (Array.isArray(v)) return v.map(x => sincFiltrarValor(x, chave));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, sincFiltrarValor(x, k)]));
  return v;
}
// Conta: o e-mail dono dos dados locais já sincronizados é guardado; outro e-mail não envia nada.
const sincMesmaConta = (dono, email) => !dono || !email || String(dono).trim().toLowerCase() === String(email).trim().toLowerCase();
// Valida a URL do Worker (https com ponto no domínio; http só em localhost/127.0.0.1 quando a página também for local).
function sincUrlWorker(raw, hostPagina){
  try{
    const u = new URL(String(raw || "").trim());
    if (u.username || u.password || u.search || u.hash || u.pathname !== "/") return "";
    if (u.protocol === "https:" && u.hostname.includes(".")) return u.origin;
    if (u.protocol === "http:" && (hostPagina === "127.0.0.1" || hostPagina === "localhost") && (u.hostname === "127.0.0.1" || u.hostname === "localhost")) return u.origin;
  }catch(e){}
  return "";
}

/* ================= Sincronia + login Google (fase 2b) ================= */
// Reaproveita o Worker "pato-auth" do Pato e o repo privado de dados: pasta laudos-juju/ (um .json por documento).
// Sem login o site funciona 100% local. As escritas locais já entram numa fila durável (IndexedDB, chaves "_fila/...") em plataforma.js;
// aqui só se envia a fila, puxa o que mudou na nuvem e mescla por documento (maior marca de tempo vence). Nunca registra conteúdo em log.
const SINC_SESSAO = "laudos_juju_sessao", SINC_SESSAO_PATO = "pato_google_sessao";
const sincPlat = window.laudosPlat;
const SINC_TEXTO_CHAVE = "laudos_juju_sinc_texto", SINC_PARADO = "laudos_juju_parado_ms";
let sincEst = { estado: "local", rodando: false, denovo: false, timer: 0, semeado: false, recusado: "", hora: "", soltos: new Set(), conta: "" };
// Interruptor (desligado por padrão): casos, correções, exemplos e regras aprendidas só vão para a nuvem se ele estiver ligado.
const sincTextoLigado = () => { try{ return localStorage.getItem(SINC_TEXTO_CHAVE) === "1"; }catch(e){ return false; } };
const sincParado = () => Number(localStorage.getItem(SINC_PARADO)) || 300000;   // 5 min parado
// Fechou a aba do caso (ou salvou o par do Corretor): o documento já pode seguir sem esperar os 5 min.
function sincSoltar(path){ sincEst.soltos.add(path); if (sincTextoLigado() && sincSessao()) sincAgendar(500); }
function sincSessao(){
  for (const k of [SINC_SESSAO, SINC_SESSAO_PATO]){   // se ela já entrou no Pato (mesmo endereço), o login vale aqui também
    try{
      const j = JSON.parse(localStorage.getItem(k) || "null"), u = j && sincUrlWorker(j.url, location.hostname);
      if (j && typeof j.sessionToken === "string" && j.sessionToken && u && j.sessionToken !== sincEst.recusado && j.sessionToken !== localStorage.getItem("laudos_juju_ignorar") && !(j.exp && Number(j.exp) <= Date.now() / 1000 + 30)) return { ...j, url: u };
    }catch(e){}
  }
  return null;
}
const SINC_ROTULO = { local: "Local", ok: "Sincronizado", enviando: "Sincronizando", offline: "Offline", erro: "Falhou", expirou: "Entrar de novo", conta: "Outra conta" };
function sincMarcar(estado){
  sincEst.estado = estado;
  const b = $("syncState"); if (!b) return;
  b.dataset.estado = estado; b.querySelector(".sync-txt").textContent = SINC_ROTULO[estado] || estado;
  b.title = estado === "local" ? "Sem login: tudo fica só neste navegador. Clique para entrar com Google e sincronizar." : "Sincronia com a nuvem (clique para detalhes)";
  const info = $("syncInfo"), sess = sincSessao();
  if (info) info.textContent = !sess ? "Você não entrou: o site funciona normalmente, só neste navegador." :
    `Conectada como ${sess.email || "sua conta Google"}. ${estado === "ok" && sincEst.hora ? "Última sincronia às " + sincEst.hora + "." : SINC_ROTULO[estado] + "."}`;
  const bloq = estado === "conta";
  $("syncEntrar").hidden = !!sess; $("syncAgora").hidden = !sess || bloq; $("syncSair").hidden = !sess || bloq; $("syncConta").hidden = !bloq;
  $("syncTexto").checked = sincTextoLigado();
  if (bloq) $("syncContaMsg").textContent = `Esta conta (${sincEst.conta}) é diferente da que sincronizou os dados deste aparelho. Nada foi enviado.`;
}
async function sincApi(sess, caminho, opt = {}){
  const r = await fetch(sess.url + "/gh/pato/contents/" + caminho, {
    ...opt, cache: "no-store", signal: AbortSignal.timeout(60000),
    headers: { Authorization: "Bearer " + sess.sessionToken, Accept: "application/vnd.github+json", ...(opt.body ? { "Content-Type": "application/json" } : {}) }
  });
  if (r.status === 404) return null;
  if (!r.ok) throw Object.assign(new Error("HTTP " + r.status), { status: r.status });
  return r.json();
}
async function sincLer(sess, arq){
  let txt = "";
  if (arq.content) txt = sincDeB64(arq.content);
  else { const r = await fetch(sess.url + "/gh-raw/pato/" + arq.path, { headers: { Authorization: "Bearer " + sess.sessionToken }, cache: "no-store" }); if (!r.ok) throw Object.assign(new Error("HTTP " + r.status), { status: r.status }); txt = await r.text(); }
  try{ const d = JSON.parse(txt); return d && typeof d.id === "string" && Number.isFinite(Number(d.t)) ? d : null; }catch(e){ return null; }
}
async function sincPuxar(sess){
  for (const col of sincPlat.colecoes){
    if (col !== "config" && !sincPermitido(col, null, sincTextoLigado())) continue;   // abas nunca; texto clínico só com o interruptor
    const lista = await sincApi(sess, "laudos-juju/" + col);
    if (!Array.isArray(lista)) continue;
    for (const f of lista){
      if (!f.name.endsWith(".json") || !sincPermitido(col, null, sincTextoLigado(), f.name.slice(0, -5))) continue;
      const caminho = "laudos-juju/" + col + "/" + f.name;
      if (await sincPlat.kv.get("_sha/" + caminho) === f.sha) continue;
      const arq = await sincApi(sess, caminho); if (!arq) continue;
      const doc = await sincLer(sess, arq); if (!doc) continue;
      if (sincDecidir(await sincPlat.kv.get("_meta/" + col + "/" + doc.id), doc.t) === "aplicar") await sincPlat.aplicar(col, doc.id, doc.valor, Number(doc.t), doc.del);
      await sincPlat.kv.set("_sha/" + caminho, arq.sha || f.sha);
    }
  }
}
// Ponto único de saída: toda gravação na nuvem passa por aqui. Barra o que a política não permite e filtra o texto clínico (só na cópia enviada).
async function sincPut(sess, col, id, meta, valor, sha){
  if (!sincPermitido(col, valor, sincTextoLigado(), id)) return null;
  const seguro = sincClasse(col, valor, id) === "texto" ? sincFiltrarValor(valor) : valor;
  const corpo = JSON.stringify({ id, t: meta.t, del: !!meta.del, valor: seguro });
  return sincApi(sess, sincCaminho(col, id), { method: "PUT", body: JSON.stringify({ message: "laudos-juju: " + col, content: sincB64(corpo), branch: "main", ...(sha ? { sha } : {}) }) });
}
async function sincEmpurrar(sess){
  const base = await window.claude.use("db");
  for (const [k] of await sincPlat.kv.lista("_fila/")){
    const path = k.slice(6), col = path.slice(0, path.indexOf("/")), id = path.slice(col.length + 1);
    const meta = await sincPlat.kv.get("_meta/" + path); if (!meta){ await sincPlat.kv.del(k); continue; }
    const snap = meta.del ? null : await base.doc(path).get(), valor = snap && snap.exists ? snap.data() : null, caminho = sincCaminho(col, id);
    const classe = sincClasse(col, valor, id); if (classe === "nunca"){ await sincPlat.kv.del(k); continue; }   // rascunho das abas e tudo que não está na lista
    if (classe === "texto" && !(sincEst.soltos.has(path) || Date.now() - meta.t >= sincParado())) continue;   // agrupa: um envio por caso (aba fechada ou 5 min parado)
    for (let tent = 0; tent < 4; tent++){
      const sha = await sincPlat.kv.get("_sha/" + caminho);
      try{
        const r = await sincPut(sess, col, id, meta, valor, sha);
        if (r === null) break;   // barrado pela política: continua na fila, sem sair
        await sincPlat.kv.set("_sha/" + caminho, r.content.sha); sincEst.soltos.delete(path);
        const atual = await sincPlat.kv.get("_meta/" + path); if (atual && atual.t === meta.t) await sincPlat.kv.del(k);   // mudou durante o envio? fica na fila
        break;
      }catch(e){
        if (e.status !== 409 && e.status !== 422) throw e;   // conflito de sha: pega a versão da nuvem e decide pela marca de tempo
        const arq = await sincApi(sess, caminho);
        if (!arq){ await sincPlat.kv.del("_sha/" + caminho); continue; }
        await sincPlat.kv.set("_sha/" + caminho, arq.sha);
        const doc = await sincLer(sess, arq);
        if (doc && sincDecidir(meta, doc.t) === "aplicar"){ await sincPlat.aplicar(col, id, doc.valor, Number(doc.t), doc.del); break; }
      }
    }
  }
}
async function sincronizar(){
  if (sincEst.rodando){ sincEst.denovo = true; return; }
  const sess = sincSessao(); if (!sess){ sincMarcar("local"); return; }
  if (navigator.onLine === false){ sincMarcar("offline"); return; }
  sincEst.rodando = true; sincMarcar("enviando");
  try{
    const dono = await sincPlat.kv.get("_dono");   // e-mail dono dos dados locais sincronizados
    if (!dono && sess.email) await sincPlat.kv.set("_dono", String(sess.email).trim().toLowerCase());
    else if (!sincMesmaConta(dono, sess.email)){
      const novo = sincEst.estado !== "conta" || sincEst.conta !== sess.email; sincEst.conta = sess.email; sincMarcar("conta");
      if (novo) openModal("syncModal");
      return;   // nada é puxado nem enviado até ela decidir
    }
    if (!sincEst.semeado){ await sincPlat.semear(); sincEst.semeado = true; }
    await sincPuxar(sess); await sincEmpurrar(sess);
    const d = new Date(); sincEst.hora = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); sincMarcar("ok");
  }catch(e){
    if (e && e.status === 401){ sincEst.recusado = sess.sessionToken; try{ localStorage.removeItem(SINC_SESSAO); }catch(_){} sincMarcar("expirou"); }
    else sincMarcar(navigator.onLine === false || e instanceof TypeError ? "offline" : "erro");
  }finally{
    sincEst.rodando = false;
    if (sincEst.denovo){ sincEst.denovo = false; sincAgendar(1500); }
  }
}
function sincAgendar(ms){ clearTimeout(sincEst.timer); sincEst.timer = setTimeout(sincronizar, ms); }
const sincMsg = (t, k) => { const s = $("syncMsg"); s.textContent = t || ""; s.className = "status" + (k ? " " + k : ""); };
const sincLimparSin = () => { if (window.tutuV2) window.tutuV2.semGravar = true; try{ for (const k of Object.keys(localStorage)) if (k.startsWith("sin.")) localStorage.removeItem(k); }catch(e){} };   // rascunhos e preferências locais do app
function sincEncerrar(){
  try{
    localStorage.removeItem(SINC_SESSAO); localStorage.removeItem("laudos_juju_acesso");
    const resto = sincSessao(); if (resto) localStorage.setItem("laudos_juju_ignorar", resto.sessionToken);   // sessão do Pato: não é apagada, só ignorada aqui
  }catch(e){}
  sincEst.conta = ""; sincMsg(""); sincMarcar("local");
  location.reload();   // volta à tela de entrada
}
async function sincApagarTudo(){
  await sincPlat.apagarLocal(); sincLimparSin();
  try{ localStorage.removeItem(SINC_SESSAO); localStorage.removeItem("laudos_juju_acesso"); const resto = sincSessao(); if (resto) localStorage.setItem("laudos_juju_ignorar", resto.sessionToken); }catch(e){}
  location.reload();
}
const sincCaixas = (conta, sair) => { $("syncContaBox").hidden = !conta; $("syncContaBtns").hidden = !!conta; $("syncSairBox").hidden = !sair; };
async function sincBackup(){
  const d = await window.claude.use("downloads");
  await d.save({ filename: "laudos-juju-backup-" + new Date().toISOString().slice(0, 10) + ".json", data: await sincPlat.exportar() });
}
async function sincSubstituir(comBackup){
  const email = sincEst.conta;
  try{
    if (comBackup) await sincBackup();
    await sincPlat.apagarLocal(); sincLimparSin();
    if (email) await sincPlat.kv.set("_dono", String(email).trim().toLowerCase());
    location.reload();   // recomeça já com a conta nova; a sincronia puxa os dados da nuvem
  }catch(e){ sincMsg("Não foi possível substituir os dados. Nada foi apagado se o backup falhou.", "err"); }
}
$("syncSair").onclick = () => { $("syncSairBox").hidden = false; };
$("syncSairManter").onclick = () => { $("syncSairBox").hidden = true; sincEncerrar(); };
$("syncSairApagar").onclick = async () => {
  if (!confirm("Apagar deste aparelho todos os casos, regras, máscaras editadas e configurações (inclusive o que ainda não foi enviado)? Não dá para desfazer.")) return;
  await sincApagarTudo();   // apaga antes de sair; o recarregamento leva à tela de entrada
};
$("syncSairVoltar").onclick = () => { $("syncSairBox").hidden = true; };
$("syncUsarNuvem").onclick = () => sincCaixas(true, false);
$("syncContaVoltar").onclick = () => sincCaixas(false, false);
$("syncSubBackup").onclick = () => sincSubstituir(true);
$("syncSubSem").onclick = () => sincSubstituir(false);
$("syncContaCancelar").onclick = () => { sincCaixas(false, false); sincEncerrar(); closeModal("syncModal"); };
$("syncTexto").onchange = e => { try{ localStorage.setItem(SINC_TEXTO_CHAVE, e.target.checked ? "1" : "0"); }catch(_){} if (sincSessao()) sincAgendar(300); };$("syncState").onclick = () => { sincCaixas(false, false); sincMarcar(sincEst.estado); openModal("syncModal"); };
$("syncEntrar").onclick = () => location.reload();   // o login é feito na tela de entrada (entrada.js)
$("syncAgora").onclick = () => { sincMsg(""); sincronizar(); };
sincPlat.aoMudar(() => { if (sincSessao()) sincAgendar(2000); });
setInterval(() => { if (document.visibilityState === "visible" && sincSessao()) sincronizar(); }, 60000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && sincSessao()) sincronizar(); });
addEventListener("online", () => sincAgendar(500));
addEventListener("offline", () => { if (sincSessao()) sincMarcar("offline"); });
sincMarcar("local");
sincAgendar(1500);
