import type { ListeningSet } from '../../types/index.ts';

/** Listening sets for „zakupy” (Spec - Egzamin i luki §9, stage 5.7). Texts written for this course, not taken from CKE papers. */
export const sets: ListeningSet[] = [
  {
    id: 'zak-sl-1',
    level: 'P',
    format: 'multiple-choice',
    title: 'W sklepie i w sieci',
    instructionPl:
      'Usłyszysz dwukrotnie trzy teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania. Zaznacz literę A, B albo C.',
    requirements: ['II.3', 'II.5', 'II.7'],
    readingSeconds: 60,
    recordings: [
      {
        id: 'zak-sl-1-r1',
        label: 'Tekst 1',
        lines: [
          { speaker: 'Customer', voice: 'gb-m-1', text: 'Hi, I bought these headphones here a few weeks ago, but the left side has stopped working.' },
          { speaker: 'Shop assistant', voice: 'gb-f-3', text: 'Oh, sorry to hear that. Have you got the receipt?' },
          { speaker: 'Customer', voice: 'gb-m-1', text: 'Yes, here it is. I’d like my money back, please.' },
          {
            speaker: 'Shop assistant',
            voice: 'gb-f-3',
            text: 'I’m afraid we can only give refunds within thirty days, and you bought them six weeks ago. But they’re still under guarantee, so I can exchange them for a new pair.',
          },
          { speaker: 'Customer', voice: 'gb-m-1', text: 'Hmm. Have you got the same ones in black? These are white, and they get dirty really quickly.' },
          { speaker: 'Shop assistant', voice: 'gb-f-3', text: 'Let me check… Yes, we’ve got one black pair left.' },
          { speaker: 'Customer', voice: 'gb-m-1', text: 'Great, I’ll take those, then.' },
        ],
      },
      {
        id: 'zak-sl-1-r2',
        label: 'Tekst 2',
        lines: [
          {
            speaker: 'Announcer',
            voice: 'gb-f-2',
            text: 'Attention, shoppers! Welcome to Riverside Shopping Centre. This weekend only, our Back to School sale is on, with up to forty per cent off school bags, stationery and sports shoes on the first floor. And if you spend more than fifty pounds in any shop, you can collect a free cinema ticket from the information desk next to the main entrance. Just show your receipt. Please note that the car park on level minus one is closed today for cleaning, so please use the car park behind the supermarket. Thank you, and happy shopping!',
          },
        ],
      },
      {
        id: 'zak-sl-1-r3',
        label: 'Tekst 3',
        lines: [
          { speaker: 'Mia', voice: 'gb-f-1', text: 'Josh, you look upset. What’s wrong?' },
          { speaker: 'Josh', voice: 'gb-m-2', text: 'Remember the trainers I ordered online? They were seventy per cent cheaper than in the shops.' },
          { speaker: 'Mia', voice: 'gb-f-1', text: 'Yes, you were so excited. Did they arrive?' },
          { speaker: 'Josh', voice: 'gb-m-2', text: 'Well, something arrived. A cheap pair of flip-flops in the wrong size! And now the website has disappeared. I can’t contact anyone.' },
          { speaker: 'Mia', voice: 'gb-f-1', text: 'Oh no. Did you pay by card?' },
          { speaker: 'Josh', voice: 'gb-m-2', text: 'Yes, why?' },
          {
            speaker: 'Mia',
            voice: 'gb-f-1',
            text: 'Then call your bank today. My dad had the same problem last year, and the bank gave him his money back. They can sometimes stop a payment if the shop was a scam.',
          },
          {
            speaker: 'Josh',
            voice: 'gb-m-2',
            text: 'Really? I thought the money was gone forever. I’ll ring them as soon as I get home. And next time I’ll read the reviews before I buy anything.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        recordingId: 'zak-sl-1-r1',
        prompt: 'Why can’t the customer get a refund?',
        options: ['He hasn’t got the receipt.', 'He bought the headphones too long ago.', 'The guarantee has already ended.'],
        answer: 'B',
        evidence: 'we can only give refunds within thirty days, and you bought them six weeks ago',
        explanation: {
          pl: 'Zwrot pieniędzy jest możliwy tylko przez trzydzieści dni, a minęło sześć tygodni. Paragon klient ma (A), a gwarancja wciąż obowiązuje (C).',
          ru: 'Деньги возвращают только в течение тридцати дней, а прошло шесть недель. Чек у покупателя есть (A), гарантия ещё действует (C).',
        },
      },
      {
        id: '2',
        recordingId: 'zak-sl-1-r1',
        prompt: 'In the end, the customer',
        options: ['gets his money back.', 'gets the same model in a different colour.', 'decides to buy a more expensive pair.'],
        answer: 'B',
        evidence: 'Yes, we’ve got one black pair left. Great, I’ll take those, then.',
        explanation: {
          pl: 'Klient wymienia białe słuchawki na takie same czarne (II.7, wnioskowanie). Pieniędzy nie odzyskuje, bo minął termin zwrotu.',
          ru: 'Покупатель меняет белые наушники на такие же чёрные. Деньги не возвращают, срок прошёл.',
        },
      },
      {
        id: '3',
        recordingId: 'zak-sl-1-r2',
        prompt: 'What do shoppers have to do to get a free cinema ticket?',
        options: ['Buy something on the first floor this weekend.', 'Prove that they have spent a certain amount of money.', 'Go to the cinema next to the main entrance.'],
        answer: 'B',
        evidence: 'if you spend more than fifty pounds in any shop, you can collect a free cinema ticket from the information desk next to the main entrance. Just show your receipt.',
        explanation: {
          pl: 'Trzeba wydać ponad 50 funtów w dowolnym sklepie i pokazać paragon. Pierwsze piętro dotyczy wyprzedaży (A), a przy głównym wejściu jest punkt informacyjny, nie kino (C).',
          ru: 'Нужно потратить больше 50 фунтов в любом магазине и показать чек. Первый этаж касается распродажи (A), а у входа стойка информации, а не кино (C).',
        },
      },
      {
        id: '4',
        recordingId: 'zak-sl-1-r2',
        prompt: 'The announcer says that today',
        options: ['one part of the car park cannot be used.', 'the information desk is closed.', 'the supermarket is closed for cleaning.'],
        answer: 'A',
        evidence: 'the car park on level minus one is closed today for cleaning',
        explanation: {
          pl: 'Zamknięty jest parking na poziomie –1. Supermarket jest tylko punktem orientacyjnym: za nim jest otwarty parking.',
          ru: 'Закрыта парковка на уровне −1. Супермаркет только ориентир: за ним открытая парковка.',
        },
      },
      {
        id: '5',
        recordingId: 'zak-sl-1-r3',
        prompt: 'What happened to Josh?',
        options: ['He received a different product from the one he ordered.', 'His trainers arrived in the wrong size.', 'His parcel never arrived.'],
        answer: 'A',
        evidence: 'Well, something arrived. A cheap pair of flip-flops in the wrong size!',
        explanation: {
          pl: 'Josh zamówił buty sportowe, a dostał klapki. W złym rozmiarze były klapki, nie buty (B), a paczka przyszła (C).',
          ru: 'Джош заказал кроссовки, а получил шлёпанцы. Не того размера были шлёпанцы, а не кроссовки (B), посылка пришла (C).',
        },
      },
      {
        id: '6',
        recordingId: 'zak-sl-1-r3',
        prompt: 'Mia wants Josh to',
        options: ['write a review of the website.', 'contact his bank quickly.', 'ask her dad for help.'],
        answer: 'B',
        evidence: 'Then call your bank today.',
        explanation: {
          pl: 'Mia radzi zadzwonić do banku jeszcze dziś (II.3, intencja nadawcy). Tata Mii jest tylko przykładem, a recenzje Josh sam obiecuje czytać w przyszłości.',
          ru: 'Мия советует позвонить в банк сегодня же. Папа Мии — только пример, а отзывы Джош сам обещает читать в будущем.',
        },
      },
    ],
  },
  {
    id: 'zak-sl-2',
    level: 'R',
    format: 'speakers',
    title: 'Z drugiej ręki',
    instructionPl:
      'Usłyszysz dwukrotnie cztery wypowiedzi na temat kupowania rzeczy używanych. Do każdej wypowiedzi (1–4) dopasuj odpowiadające jej zdanie (A–E). Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.',
    requirements: ['II.3', 'II.5', 'II.9'],
    readingSeconds: 50,
    options: [
      { id: 'A', text: 'The speaker was misled by the way a seller described an item.' },
      { id: 'B', text: 'The speaker mentions how a way of saving money turned into a source of income.' },
      { id: 'C', text: 'The speaker suggests that buying second-hand is not always the cheaper option.' },
      { id: 'D', text: 'The speaker describes how a relative made them see used goods differently.' },
      { id: 'E', text: 'The speaker complains about the way an item was delivered.' },
    ],
    recordings: [
      {
        id: 'zak-sl-2-r1',
        label: 'Wypowiedzi 1–4',
        lines: [
          {
            speaker: 'Speaker 1',
            voice: 'gb-f-2',
            text: 'People assume that vintage automatically means a bargain. Well, I wish. In the trendy little shops round my way, a “retro” denim jacket costs more than a brand-new one on the high street, just because it’s got the right label and a bit of history. Don’t get me wrong, I love old clothes, and you can still find real treasures at car boot sales or in charity shops in small towns. But you have to put in the hours, get up at six on a Sunday and dig through a lot of rubbish first.',
          },
          {
            speaker: 'Speaker 2',
            voice: 'gb-m-1',
            text: 'I bought a second-hand mountain bike from a website last spring. The ad said “barely used, excellent condition”, and the photos looked great. The courier was brilliant, actually – it arrived a day early and the box was packed really carefully. But when I opened it, the frame was covered in scratches and the gears didn’t work at all. Excellent condition, my foot. When I wrote to the seller, he said the bike had been fine when he sent it. I’ve learnt my lesson: next time I’ll see it with my own eyes before I pay.',
          },
          {
            speaker: 'Speaker 3',
            voice: 'us-f-1',
            text: 'When I started college I was completely broke, so I began buying all my clothes at flea markets instead of the mall. I’d always been good with a sewing machine, so I’d fix a broken zip or shorten a skirt. Then my roommate offered to buy a jacket I’d repaired, and a lightbulb went on in my head. Now I buy things for a couple of dollars, mend them and sell them online. It pays my rent most months. It’s funny – I started out trying to spend less and ended up running a tiny business.',
          },
          {
            speaker: 'Speaker 4',
            voice: 'us-m-1',
            text: 'I used to turn my nose up at anything second-hand. I thought it was for people who couldn’t afford better, and honestly, the idea of wearing a stranger’s clothes made me feel a bit sick. Then last winter my grandmother dragged me into a thrift store to look for a coat. She found this beautiful wool coat, perfect fit, for a fraction of the price of a new one, and it was better made than anything I owned. That changed everything. These days I always check the thrift stores before I buy anything new.',
          },
        ],
      },
    ],
    items: [
      {
        id: '1',
        prompt: 'Wypowiedź 1',
        answer: 'C',
        evidence: 'a “retro” denim jacket costs more than a brand-new one on the high street',
        explanation: {
          pl: 'W modnych sklepach vintage używana kurtka kosztuje więcej niż nowa, więc rzeczy z drugiej ręki nie zawsze są tańsze.',
          ru: 'В модных винтажных магазинах поношенная куртка стоит дороже новой, так что вещи с рук не всегда дешевле.',
        },
      },
      {
        id: '2',
        prompt: 'Wypowiedź 2',
        answer: 'A',
        evidence: 'But when I opened it, the frame was covered in scratches and the gears didn’t work at all. Excellent condition, my foot.',
        explanation: {
          pl: '„My foot” to ironia: rower wcale nie był „w doskonałym stanie”, jak pisał sprzedawca (II.9). Zdanie E nie pasuje: dostawa była wzorowa, przyszła dzień wcześniej.',
          ru: '«My foot» — ирония: велосипед вовсе не был «в отличном состоянии», как писал продавец. E не подходит: доставка была отличной и пришла на день раньше.',
        },
      },
      {
        id: '3',
        prompt: 'Wypowiedź 3',
        answer: 'B',
        evidence: 'I started out trying to spend less and ended up running a tiny business.',
        explanation: {
          pl: 'Kupowanie na pchlich targach miało być oszczędnością, a stało się małą firmą, z której mówiąca opłaca czynsz.',
          ru: 'Покупки на блошиных рынках были способом сэкономить, а стали маленьким бизнесом, который оплачивает её аренду.',
        },
      },
      {
        id: '4',
        prompt: 'Wypowiedź 4',
        answer: 'D',
        evidence: 'Then last winter my grandmother dragged me into a thrift store to look for a coat. She found this beautiful wool coat, perfect fit, for a fraction of the price of a new one, and it was better made than anything I owned. That changed everything.',
        explanation: {
          pl: 'Mówiący gardził używanymi rzeczami („turn my nose up”), dopóki babcia nie zabrała go do sklepu z używaną odzieżą (II.3, zmiana postawy). Zdanie C nie pasuje: płaszcz był dużo tańszy od nowego.',
          ru: 'Он презирал подержанные вещи, пока бабушка не привела его в комиссионный магазин. C не подходит: пальто стоило гораздо дешевле нового.',
        },
      },
    ],
  },
];
