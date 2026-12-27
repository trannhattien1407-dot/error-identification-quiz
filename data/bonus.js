window.QUIZ_SETS = window.QUIZ_SETS || [];
window.QUIZ_SETS.push({
  id: "bonus",
  title: "Bonus Practice ✨",
  subtitle: "20 câu mở rộng tổng hợp các bẫy ngữ pháp & từ vựng từ đề gốc",
  questions: [
    {
      id: "B-1",
      parts: [
        { key: "A", text: "Little" },
        { key: "B", text: "he knew" },
        { key: "C", text: "had been" },
        { key: "D", text: "for months" }
      ],
      sentence: "{A} {B} that his secret plan {C} discovered {D}.",
      answer: "B",
      correction: "he knew → did he know",
      explanation: "Trạng từ phủ định 'Little' đứng đầu câu nên phải đảo trợ động từ lên trước chủ ngữ: 'Little did he know'."
    },
    {
      id: "B-2",
      parts: [
        { key: "A", text: "number of" },
        { key: "B", text: "students" },
        { key: "C", text: "have" },
        { key: "D", text: "to study abroad" }
      ],
      sentence: "The {A} {B} applying for this scholarship {C} risen sharply as more young people want {D}.",
      answer: "C",
      correction: "have → has",
      explanation: "Cấu trúc 'The number of + danh từ số nhiều' (số lượng...) luôn chia động từ số ít 'has'."
    },
    {
      id: "B-3",
      parts: [
        { key: "A", text: "Despite" },
        { key: "B", text: "of" },
        { key: "C", text: "heavy rain" },
        { key: "D", text: "on time" }
      ],
      sentence: "{A} {B} the {C}, the volunteers arrived at the village {D}.",
      answer: "B",
      correction: "of → (bỏ of)",
      explanation: "'Despite' không bao giờ đi với 'of' (chỉ có 'In spite of' hoặc 'Despite')."
    },
    {
      id: "B-4",
      parts: [
        { key: "A", text: "It is" },
        { key: "B", text: "vital" },
        { key: "C", text: "protects" },
        { key: "D", text: "endangered species" }
      ],
      sentence: "{A} {B} that the government {C} {D} from illegal hunting.",
      answer: "C",
      correction: "protects → (should) protect",
      explanation: "Cấu trúc thức giả định sau 'It is vital that + S + (should) + V-bare': dùng 'protect'."
    },
    {
      id: "B-5",
      parts: [
        { key: "A", text: "Having finished" },
        { key: "B", text: "the report" },
        { key: "C", text: "was sent" },
        { key: "D", text: "immediately" }
      ],
      sentence: "{A} {B}, the email {C} to the manager {D}.",
      answer: "C",
      correction: "the email was sent → she/he sent the email",
      explanation: "Lỗi rút gọn không đồng chủ ngữ: 'the email' (bức thư) không thể tự thực hiện hành động 'Having finished the report'."
    },
    {
      id: "B-6",
      parts: [
        { key: "A", text: "economic" },
        { key: "B", text: "economical" },
        { key: "C", text: "much" },
        { key: "D", text: "than" }
      ],
      sentence: "Using public transport is far more {A} and {B} than driving a private car, saving {C} money {D} ever before.",
      answer: "A",
      correction: "economic → eco-friendly / hoặc lưu ý cặp economic vs economical",
      explanation: "'economic' là thuộc về kinh tế; 'economical' là tiết kiệm. Ở đây 'more economic and economical' lặp ý hoặc sai nghĩa nếu muốn nói thân thiện môi trường, nhưng thực chất bẫy phổ biến nhất là nhầm lẫn giữa 'economic' và 'economical'."
    },
    {
      id: "B-7",
      parts: [
        { key: "A", text: "The teacher" },
        { key: "B", text: "as well as" },
        { key: "C", text: "her students" },
        { key: "D", text: "are" }
      ],
      sentence: "{A}, {B} {C}, {D} excited about the upcoming field trip.",
      answer: "D",
      correction: "are → is",
      explanation: "Khi hai chủ ngữ nối nhau bằng 'as well as', động từ chia theo chủ ngữ thứ nhất ('The teacher' - số ít) nên dùng 'is'."
    },
    {
      id: "B-8",
      parts: [
        { key: "A", text: "No sooner" },
        { key: "B", text: "had we" },
        { key: "C", text: "arrived" },
        { key: "D", text: "when" }
      ],
      sentence: "{A} {B} {C} at the station {D} the train left.",
      answer: "D",
      correction: "when → than",
      explanation: "Cấu trúc đảo ngữ cố định là 'No sooner ... than ...' (vừa mới... thì...), còn 'when' chỉ đi với 'Hardly/Scarcely'."
    },
    {
      id: "B-9",
      parts: [
        { key: "A", text: "complimentary" },
        { key: "B", text: "colors" },
        { key: "C", text: "create" },
        { key: "D", text: "a harmonious" }
      ],
      sentence: "In interior design, {A} {B} on the color wheel {C} {D} visual balance.",
      answer: "A",
      correction: "complimentary → complementary",
      explanation: "'complimentary' là khen ngợi hoặc miễn phí; còn 'complementary' là bổ sung cho nhau ('complementary colors': màu bổ túc)."
    },
    {
      id: "B-10",
      parts: [
        { key: "A", text: "would rather" },
        { key: "B", text: "you" },
        { key: "C", text: "don’t tell" },
        { key: "D", text: "anyone" }
      ],
      sentence: "I {A} {B} {C} {D} about what happened yesterday.",
      answer: "C",
      correction: "don’t tell → didn’t tell",
      explanation: "Cấu trúc 'S1 + would rather + S2 + V2/ed' (mong muốn ai đó làm/không làm gì ở hiện tại hoặc tương lai) phải lùi về quá khứ đơn: 'didn’t tell'."
    },
    {
      id: "B-11",
      parts: [
        { key: "A", text: "make" },
        { key: "B", text: "myself" },
        { key: "C", text: "hearing" },
        { key: "D", text: "above" }
      ],
      sentence: "The room was so noisy that I could hardly {A} {B} {C} {D} the crowd.",
      answer: "C",
      correction: "hearing → heard",
      explanation: "Cấu trúc 'make oneself heard' (làm cho người khác nghe thấy mình) dùng quá khứ phân từ (V3/ed) mang nghĩa bị động."
    },
    {
      id: "B-12",
      parts: [
        { key: "A", text: "a large amount" },
        { key: "B", text: "of" },
        { key: "C", text: "plastic bottles" },
        { key: "D", text: "recycled" }
      ],
      sentence: "Every year, {A} {B} {C} are collected and {D} to protect the environment.",
      answer: "A",
      correction: "a large amount → a large number",
      explanation: "'plastic bottles' là danh từ đếm được số nhiều nên phải dùng 'a large number of', không dùng 'amount'."
    },
    {
      id: "B-13",
      parts: [
        { key: "A", text: "Neither" },
        { key: "B", text: "the manager" },
        { key: "C", text: "nor his assistants" },
        { key: "D", text: "was" }
      ],
      sentence: "{A} {B} {C} {D} informed about the sudden change in schedule.",
      answer: "D",
      correction: "was → were",
      explanation: "Với cấu trúc 'Neither A nor B', động từ chia theo chủ ngữ gần nhất ('his assistants' - số nhiều) nên phải dùng 'were'."
    },
    {
      id: "B-14",
      parts: [
        { key: "A", text: "used to" },
        { key: "B", text: "waking up" },
        { key: "C", text: "early" },
        { key: "D", text: "used to" }
      ],
      sentence: "She {A} {B} {C} when she lived on the farm, though now she is {D} sleeping until 9 a.m.",
      answer: "B",
      correction: "waking up → wake up",
      explanation: "Vế đầu diễn tả thói quen trong quá khứ ('used to + V-bare'), không có 'to be' phía trước nên phải dùng 'wake up'."
    },
    {
      id: "B-15",
      parts: [
        { key: "A", text: "The more" },
        { key: "B", text: "you practice" },
        { key: "C", text: "the fluently" },
        { key: "D", text: "you speak" }
      ],
      sentence: "{A} {B} English, {C} {D} it.",
      answer: "C",
      correction: "the fluently → the more fluently",
      explanation: "Cấu trúc so sánh kép với trạng từ dài 'fluently': 'the more fluently'."
    },
    {
      id: "B-16",
      parts: [
        { key: "A", text: "worth" },
        { key: "B", text: "to visit" },
        { key: "C", text: "historic" },
        { key: "D", text: "architecture" }
      ],
      sentence: "The ancient town is well {A} {B} because of its {C} {D} and peaceful atmosphere.",
      answer: "B",
      correction: "to visit → visiting",
      explanation: "Cấu trúc cố định: 'be worth + V-ing' (đáng để làm gì)."
    },
    {
      id: "B-17",
      parts: [
        { key: "A", text: "were" },
        { key: "B", text: "all" },
        { key: "C", text: "in" },
        { key: "D", text: "advices" }
      ],
      sentence: "Those {A} {B} very helpful {C} {D} for young graduates looking for their first job.",
      answer: "D",
      correction: "advices → pieces of advice",
      explanation: "'advice' (lời khuyên) là danh từ không đếm được, không bao giờ thêm '-s'."
    },
    {
      id: "B-18",
      parts: [
        { key: "A", text: "prevent" },
        { key: "B", text: "the fire" },
        { key: "C", text: "to spread" },
        { key: "D", text: "nearby houses" }
      ],
      sentence: "Firefighters worked tirelessly to {A} {B} from {C} to {D}.",
      answer: "C",
      correction: "to spread → spreading",
      explanation: "Cấu trúc 'prevent sb/sth from + V-ing' (ngăn cản ai/cái gì làm gì)."
    },
    {
      id: "B-19",
      parts: [
        { key: "A", text: "such" },
        { key: "B", text: "a" },
        { key: "C", text: "weather" },
        { key: "D", text: "stayed indoors" }
      ],
      sentence: "It was {A} {B} terrible {C} that we {D} all weekend.",
      answer: "B",
      correction: "a → (bỏ a)",
      explanation: "'weather' (thời tiết) là danh từ không đếm được nên không dùng mạo từ 'a' trong cấu trúc 'such terrible weather'."
    },
    {
      id: "B-20",
      parts: [
        { key: "A", text: "In" },
        { key: "B", text: "my opinion" },
        { key: "C", text: "a" },
        { key: "D", text: "hour" }
      ],
      sentence: "{A} {B}, waiting for {C} {D} in heavy traffic is a complete waste of time.",
      answer: "C",
      correction: "a → an",
      explanation: "Chữ 'h' trong 'hour' là âm câm (/ˈaʊər/), bắt đầu bằng nguyên âm nên phải dùng mạo từ 'an'."
    }
  ]
});
