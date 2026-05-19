// ==================================================================================
// CONFIGURATION & CONSTANTS — TUAI Kids Cartoon Master
// ==================================================================================

export const MODELS = {
  text: "gemini-2.5-flash",
  image: "imagen-3.0-generate-002",
  openrouter_default: "google/gemini-2.0-flash-exp:free",
};

export const GOOGLE_LABS_URLS = {
  video: "https://aitestkitchen.withgoogle.com/tools/video-fx",
  image: "https://aitestkitchen.withgoogle.com/tools/image-fx",
};

export interface BuddhismContext {
  id: string;
  name: string;
  flag: string;
  voice_lang: string;
  currency: string;
  culture: string;
  tradition: string;
  key_practices: string;
  philosophy: string;
  writing_style: string;
  human_element: string;
}

// Keep name BUDDHISM_CONTEXTS for backend backward compatibility, but content is Kids Cartoon Contexts!
export const BUDDHISM_CONTEXTS: Record<string, BuddhismContext> = {
  vn_fairy_tales: {
    id: 'vn_fairy_tales', name: 'Cổ Tích & Đồng Dao VN', flag: '🇻🇳',
    voice_lang: 'Vietnamese', currency: 'VND',
    culture: 'Truyện cổ tích và truyền thuyết dân gian Việt Nam, giáo dục hiếu đạo, yêu nước, nhân hậu, văn hóa làng quê xưa.',
    tradition: 'Dân Gian & Truyền Thống',
    key_practices: 'Kể chuyện cổ tích, bài học làm người, thơ ca đồng dao.',
    philosophy: 'Ở hiền gặp lành, nhân quả thiện ác, hiếu thảo với cha mẹ, dũng cảm.',
    writing_style: 'Trìu mến, giàu cảm xúc, kể chuyện hồi hộp và ấm áp.',
    human_element: 'Người kể chuyện bà ngoại, ông đồ, các nhân vật hoạt hình dễ thương.'
  },
  preschool_edu: {
    id: 'preschool_edu', name: 'Mầm Non Khám Phá (2-5t)', flag: '👶',
    voice_lang: 'Vietnamese', currency: 'VND',
    culture: 'Giáo dục sớm cho trẻ mầm non học đếm số, nhận biết màu sắc, động vật, hình thành thói quen sinh hoạt tốt.',
    tradition: 'Giáo Dục Sớm (Early Learning)',
    key_practices: 'Câu đố vui, bài hát thiếu nhi, tương tác trực quan.',
    philosophy: 'Học mà chơi, chơi mà học, khám phá thế giới tự nhiên kỳ thú.',
    writing_style: 'Vui tươi, chậm rãi, phát âm rõ ràng, lặp đi lặp lại nhịp điệu dễ nhớ.',
    human_element: 'Hổ vàng TUAI tinh nghịch, thỏ con thông thái, gấu ú thân thiện.'
  },
  life_skills: {
    id: 'life_skills', name: 'Kỹ Năng Sống & EQ', flag: '🌟',
    voice_lang: 'Vietnamese', currency: 'VND',
    culture: 'Phát triển trí tuệ cảm xúc EQ cho trẻ, biết chia sẻ, đồng cảm, giải quyết xung đột nhẹ nhàng và bảo vệ môi trường.',
    tradition: 'Giáo Dục Nhân Cách & Kỹ Năng',
    key_practices: 'Nhận diện cảm xúc (vui, buồn, giận), ứng xử lễ phép, yêu thương loài vật.',
    philosophy: 'Biết ơn cha mẹ, trân trọng đồ chơi, trung thực và sẻ chia.',
    writing_style: 'Nhẹ nhàng, tâm tình, giáo dục sâu sắc nhưng gần gũi không giáo điều.',
    human_element: 'Gia đình nhỏ ấm áp, các bạn động vật trong xóm nhỏ handmade.'
  },
  english_kids: {
    id: 'english_kids', name: 'Song Ngữ Anh-Việt Vui Nhộn', flag: '🇬🇧',
    voice_lang: 'Bilingual (EN-VI)', currency: 'VND',
    culture: 'Học tiếng Anh cơ bản thông qua hoạt cảnh hoạt hình thủ công ngộ nghĩnh, bài hát thiếu nhi kết hợp dịch nghĩa và phát âm.',
    tradition: 'Học Tập Song Ngữ',
    key_practices: 'Luyện nghe, nhắc lại từ vựng qua thẻ hình ảnh trực quan sinh động.',
    philosophy: 'Tiếp cận ngôn ngữ tự nhiên từ sớm thông qua hình ảnh trực quan vui nhộn.',
    writing_style: 'Năng động, hào hứng, kết hợp âm nhạc rộn rã và phát âm chuẩn xác.',
    human_element: 'MC vui vẻ, các bạn nhỏ đất sét nói tiếng Anh siêu đáng yêu.'
  },
};

export const CONTEXT_LIST = Object.values(BUDDHISM_CONTEXTS);

export interface VisualStyle {
  id: string;
  name: string;
  desc: string;
  prompt_enforce: string;
}

export const VISUAL_STYLES: VisualStyle[] = [
  { id: 'auto', name: '✨ AI Director Auto', desc: 'AI tự chọn phong cách hoạt hình thủ công phù hợp nhất.', prompt_enforce: '' },
  { id: 'claymation_felt', name: '🧸 Đất Sét & Vải Nỉ', desc: 'Tạo hình từ đất sét sắc màu kết hợp vải nỉ ấm áp, ánh sáng stop-motion sâu sắc.', prompt_enforce: ', Visual Style: Premium handcrafted Claymation and colorful Felt stop-motion animation, soft polymer clay models, textured felt fabrics with cozy visible stitches, vibrant kid-friendly color palette, playful studio clay setting, detailed miniature warm lighting, realistic macro details with slight physical imperfections, beautiful shadow depth, extremely cute and cozy, high-quality stop-motion movie aesthetic. Under dynamic warm studio illumination, high detail. NEGATIVE: no text, no watermark, no logo, no subtitles, no plastic CGI, no waxy rendering, no modern screens, no creepy elements, no deformities, no bad anatomy.' },
  { id: 'paper_cutout', name: '✂️ Rối Giấy & Cắt Dán', desc: 'Giấy xếp tầng đổ bóng nhẹ nhàng, bề mặt vân giấy màu nước sống động.', prompt_enforce: ', Visual Style: Multilayered paper-cutout shadow box style, vibrant layered cardstock sheets, delicate paper textures painted with cute watercolors, visible soft shadows cast between physical paper layers, artistic depth, charming miniature theater setup, gentle warm ambient light, handmade folklore children illustration aesthetic. Colorful paper dioramas, adorable characters made of cut paper with clean edges. NEGATIVE: no text, no watermark, no logo, no subtitles, no CGI, no 3D digital model, no dark scary elements, no low quality.' },
  { id: 'wooden_toys', name: '🪵 Đồ Chơi Gỗ Thủ Công', desc: 'Nhân vật tượng gỗ bóng nhẵn, thấy vân gỗ tự nhiên, khớp nối tinh xảo.', prompt_enforce: ', Visual Style: Charming handcrafted wooden toy models, smooth polished wood surfaces showing organic natural wood grain, exquisite carved details, cute articulated joints, miniature toy workshop backdrop with warm ambient lights, nostalgic cozy fairy tale atmosphere, clean craftsmanship, soft direct highlight reflections on polished wood. Adorable blocky and rounded figures, vibrant non-toxic toy paints. NEGATIVE: no text, no watermark, no logo, no subtitles, no plastic, no cheap waxy finish, no scary elements.' },
  { id: 'felt_crochet', name: '🧶 Len Móc & Sợi Dệt', desc: 'Nhân vật len móc Amigurumi đáng yêu, bối cảnh len sợi mềm mại.', prompt_enforce: ', Visual Style: Adorable Amigurumi crochet yarn style, high-detail knitted wool yarn characters, fuzzy soft cotton textures under macro studio lighting, cozy knitted environment, colorful wool ball decorations, warm physical craft feeling, soft focus background, cute plushie aesthetic with cute beaded black eyes. Rich texture, intricate stitching details visible. NEGATIVE: no text, no watermark, no logo, no subtitles, no digital vector flat look, no shiny plastic, no creepy looks.' },
  { id: 'watercolor_storybook', name: '🎨 Màu Nước Đồng Dao', desc: 'Nét mực vẽ tay thanh mảnh kết hợp mảng màu loang nhẹ nhàng Việt Nam.', prompt_enforce: ', Visual Style: Classic watercolor children storybook illustration, hand-drawn fine ink outlines, soft pastel paint washes, organic bleeding pigments on textured high-quality watercolor paper, peaceful rural Vietnamese village landscapes, gentle dreamy sunset lighting, heartwarming nostalgic atmosphere. Adorable soft-featured characters with innocent expressive faces. NEGATIVE: no text, no watermark, no logo, no subtitles, no dark shadows, no scary monsters, no computer CGI, no plastic rendering.' },
  { id: 'toy_miniatures', name: '🚗 Đồ Chơi Mô Hình', desc: 'Mô hình mô phỏng đồ chơi thực tế đời thường kết hợp vật liệu thật.', prompt_enforce: ', Visual Style: Adorable plastic and rubber toy miniatures in a real-world sandbox setup, Toy Story-inspired perspective, bright colorful toys, macro photography with shallow depth of field, natural outdoor daylight, highly-detailed realistic textures of miniature houses and cars, joyful playful atmosphere. Colorful friendly toy characters with dynamic expressions. NEGATIVE: no text, no watermark, no logo, no subtitles, no dark themes, no scary imagery.' },
  { id: 'animated_2d', name: '✨ Hoạt Họa 2D Cổ Điển', desc: 'Vẽ tay truyền thống Ghibli, chuyển động mượt mà, rực rỡ.', prompt_enforce: ', Visual Style: Classic 2D hand-drawn animation style, Ghibli-inspired beautiful watercolor backgrounds, clean vibrant line art, whimsical dreamlike scenery, lush green foliage, sunny skies with fluffy clouds, high-budget emotional animation movie frame, charming expressive characters, warm glowing lighting. Beautiful colorful artwork. NEGATIVE: no text, no watermark, no logo, no subtitles, no 3D models, no CGI look, no dull colors.' },
];

export const SEO_CHECKLIST_DATA: Record<string, { id: string; label: string }[]> = {
  "Phần 1: An Toàn & Giáo Dục Trẻ Em (BẮT BUỘC)": [
    { id: "child_1", label: "Không chứa yếu tố bạo lực, dọa dẫm, đáng sợ" },
    { id: "child_2", label: "Nhân vật hành xử tích cực, lễ phép, biết chia sẻ" },
    { id: "child_3", label: "Không bắt chước hành vi nguy hiểm (leo trèo, nghịch lửa, nước)" },
    { id: "child_4", label: "Thông điệp giáo dục rõ ràng, hữu ích cho sự phát triển của bé" },
  ],
  "Phần 2: Tối Ưu SEO Kênh Thiếu Nhi (TUAI SEO)": [
    { id: "seo_1", label: "Tiêu đề chứa từ khóa đích + yếu tố kích thích trí tò mò" },
    { id: "seo_2", label: "Mô tả có gắn mác phân khúc độ tuổi trẻ em thích hợp" },
    { id: "seo_3", label: "Hashtags ngách: #hoathinhthudang #claymation #e4kids #tuai" },
    { id: "seo_4", label: "Thumbnail sinh động, biểu cảm nhân vật cực kỳ cuốn hút" },
  ],
  "Phần 3: Giữ Chân Khán Giả Nhí (Retention)": [
    { id: "ret_1", label: "Hook hình ảnh và âm thanh bùng nổ trong 5 giây đầu tiên" },
    { id: "ret_2", label: "Chuyển cảnh vui nhộn kết hợp tiếng động sinh động (sfx)" },
  ],
};

export const SECONDS_PER_SCENE = 8;

export type TabId = 'spy' | 'script' | 'studio' | 'seo' | 'admin';

export const TAB_COLORS: Record<TabId, { bg: string; border: string; text: string; shadow: string }> = {
  spy: { bg: 'bg-emerald-950/40', border: 'border-emerald-500/50', text: 'text-emerald-300', shadow: 'shadow-[0_0_15px_rgba(16,185,129,0.15)]' },
  script: { bg: 'bg-amber-950/30', border: 'border-amber-500/50', text: 'text-amber-300', shadow: 'shadow-[0_0_15px_rgba(245,158,11,0.15)]' },
  studio: { bg: 'bg-violet-950/30', border: 'border-violet-500/50', text: 'text-violet-300', shadow: 'shadow-[0_0_15px_rgba(139,92,246,0.15)]' },
  seo: { bg: 'bg-orange-950/30', border: 'border-orange-500/50', text: 'text-orange-300', shadow: 'shadow-[0_0_15px_rgba(249,115,22,0.15)]' },
  admin: { bg: 'bg-red-950/30', border: 'border-red-500/50', text: 'text-red-300', shadow: 'shadow-[0_0_15px_rgba(239,68,68,0.15)]' },
};

export const TAB_NAMES: Record<TabId, { name: string; desc: string; icon: string }> = {
  spy:    { name: '1. KIDS SPY',   desc: 'Phân Tích Kênh Đối Thủ',       icon: 'fa-brands fa-youtube' },
  script: { name: '2. KỊCH BẢN',   desc: 'Tạo Kịch Bản Hoạt Hình',       icon: 'fa-solid fa-wand-magic-sparkles' },
  studio: { name: '3. STUDIO',      desc: 'Tạo Ảnh & Prompt Hoạt Cảnh',    icon: 'fa-solid fa-palette' },
  seo:    { name: '4. SEO VIRAL',   desc: 'Tối Ưu Phân Phối Video',       icon: 'fa-solid fa-chart-line' },
  admin:  { name: '⚙️ ADMIN',       desc: 'Quản Lý License',             icon: 'fa-solid fa-shield-halved' },
};

export const MODE_OPTIONS = [
  { id: 'quick', name: '🟢 HOẠT HÌNH NGẮN',  desc: '<60s — Hook nhanh, trọng tâm 1 ý',     scenes: 3, wpm: 130, icon: '⚡', color: 'emerald' },
  { id: 'story', name: '🔵 CHUYỆN CỔ TÍCH',  desc: '1-3m — Cốt truyện & bài học nhân văn',  scenes: 5, wpm: 140, icon: '📖', color: 'cyan' },
  { id: 'deep',  name: '🟣 ĐẠI KỊCH BẢN',   desc: '>3m — Phân cảnh chi tiết, trường cảnh', scenes: 8, wpm: 120, icon: '🎬', color: 'violet' },
];
