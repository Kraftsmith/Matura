import type { RolePlayTask, StimulusTask } from '../../types/index.ts';

export const rolePlay: RolePlayTask = {
  id: 'zakupy-rola',
  title: 'Reklamacja słuchawek',
  situationPl:
    'W czasie pobytu w Londynie kupiłeś/kupiłaś bezprzewodowe słuchawki, ale po kilku dniach przestały działać. Postanowiłeś/Postanowiłaś złożyć reklamację. Rozmawiasz na ten temat ze sprzedawcą/sprzedawczynią w sklepie.',
  elementsPl: ['Szczegóły zakupu', 'Opis usterki', 'Oczekiwane rozwiązanie', 'Termin powrotu do Polski'],
  examinerRolePl:
    'Jest Pan sprzedawcą/Pani sprzedawczynią w sklepie z elektroniką w Londynie. Zdający chce złożyć reklamację słuchawek kupionych w Pana/Pani sklepie. Rozmowę rozpoczyna zdający. W zależności od tego, jak potoczy się rozmowa, proszę włączyć do rozmowy wszystkie/wybrane punkty.' +
    '\n• Proszę poprosić zdającego o dokładniejsze objaśnienie jakiejś kwestii.' +
    '\n• Proszę grzecznie nie zgodzić się ze zdającym tak, aby musiał podać kolejne argumenty lub zaproponować inne rozwiązanie.' +
    '\n• Podejrzewa Pan/Pani, że słuchawki zostały uszkodzone z winy zdającego.' +
    '\n• Zgodnie z zasadami sklepu proponuje Pan/Pani naprawę, a nie zwrot pieniędzy.' +
    '\n• Naprawa potrwa około trzech tygodni.',
  examinerLines: [
    { element: 0, text: "I'm sorry to hear that. When exactly did you buy them? Have you got the receipt?" },
    { element: 1, text: "Thank you. And what exactly is wrong with them?" },
    { text: "Hmm. Did you drop them or get them wet? That would explain the problem." },
    { element: 2, text: "I see. So what would you like us to do?" },
    { text: "I'm afraid we don't usually give refunds. Our policy is to send faulty items for repair." },
    { element: 3, text: "I can ask, but a repair usually takes about three weeks. Is that a problem for you?" },
    { text: "Well, in that case I could exchange them for a different model at the same price. Would that be OK?" },
    { text: "All right. Let's go over to the display, and I'll show you a few models." },
  ],
  modelDialogue: [
    { speaker: 'candidate', text: "Good morning. I bought a pair of wireless headphones here last week, but they've stopped working. I'd like to make a complaint, please." },
    { speaker: 'examiner', text: "I'm sorry to hear that. When exactly did you buy them? Have you got the receipt?" },
    { speaker: 'candidate', text: "Yes, here it is. I bought them last Tuesday, so exactly a week ago. They were on special offer. I paid by card, so the payment is also in my banking app if you need it." },
    { speaker: 'examiner', text: "Thank you. And what exactly is wrong with them?" },
    { speaker: 'candidate', text: "At first everything was fine, but on Sunday the left earphone suddenly stopped working. Now I can only hear music in the right one. I've charged them several times and connected them to two different phones, but it didn't help." },
    { speaker: 'examiner', text: "Hmm. Did you drop them or get them wet? That would explain the problem." },
    { speaker: 'candidate', text: "No, definitely not. I've been really careful with them, because they weren't cheap. I always keep them in their case, and as you can see, there isn't a single scratch on them." },
    { speaker: 'examiner', text: "I see. So what would you like us to do?" },
    { speaker: 'candidate', text: "I'd like to get my money back, please. To be honest, I'm quite disappointed with this model, so I don't want the same headphones again." },
    { speaker: 'examiner', text: "I'm afraid we don't usually give refunds. Our policy is to send faulty items for repair." },
    { speaker: 'candidate', text: "I understand, but the headphones are only a week old. I don't think it's fair to wait for a repair when the product was faulty from the start. Could you ask your manager, please?" },
    { speaker: 'examiner', text: "I can ask, but a repair usually takes about three weeks. Is that a problem for you?" },
    { speaker: 'candidate', text: "Unfortunately, yes. I'm only in London for a language course, and I'm flying back to Poland in ten days. If you send them for repair, I won't be here to collect them." },
    { speaker: 'examiner', text: "Well, in that case I could exchange them for a different model at the same price. Would that be OK?" },
    { speaker: 'candidate', text: "Yes, that sounds fair. Could you show me what you've got? I'd like something with a long battery life, because I listen to podcasts on the bus every day." },
    { speaker: 'examiner', text: "Of course. Come with me and I'll show you a few models." },
  ],
  usefulPhrases: [
    "I'd like to make a complaint about …",
    "I bought it here on … Here's the receipt.",
    "It doesn't work properly. / It's stopped working.",
    "I've been really careful with it.",
    "I'd like a refund / an exchange, please.",
    "I understand, but …",
    "I don't think it's fair to …",
    "Could I speak to the manager, please?",
    "Would it be possible to …?",
    "That sounds fair.",
  ],
  requirements: ['VI.3', 'VI.4', 'VI.8', 'VI.12', 'VI.14'],
};

export const stimulus: StimulusTask = {
  id: 'zakupy-material',
  title: 'Prezent dla babci',
  instructionPl:
    'Twoja babcia obchodzi siedemdziesiąte urodziny. Masz za zadanie wybrać dla niej prezent.',
  bulletsPl: [
    'Wybierz tę propozycję, która Twoim zdaniem najbardziej ucieszy babcię, i uzasadnij swój wybór.',
    'Wyjaśnij, dlaczego odrzucasz pozostałe propozycje.',
  ],
  options: [
    { image: '/images/stimulus/zakupy-a.webp', alt: 'Wnuk wręcza babci w drzwiach duży bukiet kwiatów i pudełko czekoladek.' },
    { image: '/images/stimulus/zakupy-b.webp', alt: 'Wnuczka siedzi z babcią na kanapie i pokazuje jej, jak korzystać z nowego tabletu.' },
    { image: '/images/stimulus/zakupy-c.webp', alt: 'Babcia w ogrodzie otwiera kosz z nowymi narzędziami ogrodniczymi i nasionami.' },
  ],
  questions: [
    "Is it better to give someone money or a present you have chosen yourself? (Why?)",
    "Is it a good idea to buy presents online? (Why? / Why not?)",
    "Why do some people spend too much money on presents?",
    "Do you think that older people should learn to use new technology? (Why? / Why not?)",
  ],
  modelAnswer: {
    chosen: 1,
    choice:
      "I'd choose the tablet. First of all, my grandma lives in a small town far away from us, and with a tablet she could have video calls with the whole family, not just phone calls. She would see her grandchildren every week, and I'm sure that would make her really happy. Secondly, she loves photos, and on a tablet she could look at pictures of our family, read the news in big letters and even watch her favourite series. Finally, I could spend an afternoon with her and show her how to use it, so it would be a present and time together at the same time.",
    rejection:
      "Flowers and chocolates are a nice gesture, but it's a typical present that anybody could give. The flowers die after a week, and my grandma has to be careful with sugar, so chocolates aren't a good idea. The gardening tools would be useful for someone with a big garden, but my grandma lives in a flat and only has a few plants on her balcony, so she wouldn't really use them.",
    answers: [
      "In my opinion, a present you've chosen yourself is usually better, because it shows that you've thought about the person and what they like. Money is practical, of course, especially for teenagers who are saving for something bigger, like a laptop or driving lessons. But when I open a present, I feel more special than when I get an envelope with cash.",
      "It can be. Shopping online saves time, there's a huge choice and you can easily compare prices, so you often find something cheaper. You can also send a present straight to someone who lives far away. On the other hand, you can't see or touch the product before you buy it, and sometimes the parcel arrives late or damaged, which is a real problem when the birthday is the next day.",
      "I think some people feel they have to buy expensive things to show that they love someone. Others want to impress their friends or family, especially at Christmas. Adverts and special offers also make people buy more than they need. Unfortunately, some of them then have problems paying their bills in January.",
      "Yes, I think they should, because a lot of things are done online now, for example booking a visit to the doctor or paying bills. If older people can use a smartphone, they're more independent and can stay in touch with their families. However, they need patient teachers, so young people should help them instead of laughing at their mistakes.",
    ],
  },
  usefulPhrases: [
    "I'd go for … because …",
    "The main reason is that …",
    "I'm sure that would make her happy.",
    "Another advantage is that …",
    "What's more, …",
    "… is a nice gesture, but …",
    "… would be useful for someone who …, but …",
    "That's why I've rejected …",
    "I don't think … would be a good idea, because …",
    "To sum up, …",
  ],
  requirements: ['IV.1', 'IV.6', 'IV.8', 'VIII.1'],
};
