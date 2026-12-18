import type { ItemMessages } from "./items.schema";

export default {
  /* ===== Vũ khí: Trượng ===== */
  "staff-novice": {
    name: "Trượng sơ cấp",
    desc: "Cây trượng đầu tiên của mọi pháp sư, đủ để khai mở những phép thuật cơ bản.",
  },
  "staff-adept": {
    name: "Trượng trung cấp",
    desc: "Trượng sơ cấp được truyền thêm sức mạnh từ gỗ sống và nhiên liệu ác mộng.",
  },
  "staff-light-greater": {
    name: "Trượng cao cấp Ánh sáng",
    desc: "Rèn từ tinh hoa ánh sáng, trượng tăng mạnh sát thương, xuyên giáp và tốc độ di chuyển.",
  },
  "staff-shadow-greater": {
    name: "Trượng cao cấp Bóng tối",
    desc: "Rèn từ tinh hoa bóng tối, trượng tăng mạnh sát thương, xuyên giáp và tốc độ di chuyển.",
  },
  "staff-light-supreme": {
    name: "Trượng siêu cấp Ánh sáng",
    desc: "Trượng cao cấp Ánh sáng được khảm Enlightened Shard, khai mở phép thuật cao cấp.",
  },
  "staff-shadow-supreme": {
    name: "Trượng siêu cấp Bóng tối",
    desc: "Trượng cao cấp Bóng tối được khảm Possessed Shadow Atrium, khai mở phép thuật cao cấp.",
  },
  "staff-divine": {
    name: "Trượng thần cấp",
    desc: "Trượng dung hòa giữa ánh sáng và bóng tối, kết tinh từ hai quyền năng đối lập, đại diện cho đỉnh cao của ma pháp.",
  },

  /* ===== Vũ khí: Mật Điển Hắc Ám ===== */
  "codex-dark": {
    name: "Mật Điển Hắc Ám",
    desc: "Cuốn sách phép riêng của Maxwell. Maxwell dùng được cả sách lẫn trượng.",
    notes: ["Chế tạo tốn 50 máu"],
  },
  "codex-ancient": {
    name: "Mật Điển Hắc Ám Cổ Ngữ",
    desc: "Mật Điển Hắc Ám được nâng cấp bằng cách bỏ nguyên liệu vào tủ sách Magician's Chest.",
  },
  "codex-abyss": {
    name: "Mật Điển Hắc Ám Thâm Uyên",
    desc: "Phiên bản thâm uyên của Mật Điển, sức mạnh ngang Trượng siêu cấp.",
  },
  "codex-eternal-night": {
    name: "Mật Điển Hắc Ám Vĩnh Dạ",
    desc: "Đỉnh cao của Mật Điển Hắc Ám, sức mạnh ngang Trượng thần cấp.",
  },

  /* ===== Giáp ===== */
  "quartz-armor": {
    name: "Giáp thạch anh",
    desc: "Được tôi luyện bởi ma thạch, độ bền cao hơn và không làm chậm người mặc.",
    notes: ["Chống hất tung"],
  },
  "mage-hat": {
    name: "Mũ pháp sư",
    desc: "Chiếc mũ dành cho pháp sư, độ bền cao.",
  },
  "mage-robe": {
    name: "Áo giáp pháp sư",
    desc: "Bộ giáp dành cho pháp sư, độ bền cao.",
  },

  /* ===== Phương tiện ===== */
  "broom-orb": {
    name: "Ngọc chổi",
    desc: "Dùng để cưỡi chổi bay.",
    notes: [
      "Liên tục giảm độ bền khi cưỡi, cần ma thạch để sạc lại",
      "Chỉ bay được trên mặt đất, nước nông và vực thẳm không quá 3 ô",
    ],
  },

  /* ===== Dược phẩm ===== */
  "mana-potion": {
    name: "Thuốc hồi phục mana",
    desc: "Hồi ngay một lượng mana và tăng tốc độ hồi mana trong 240 giây.",
    notes: ["Chế tạo trong tab Tinh chế của Alchemy Engine"],
  },
  "health-potion": {
    name: "Thuốc hồi máu",
    desc: "Hồi ngay 40 máu, sau đó hồi thêm 1 máu mỗi giây trong 20 giây.",
  },
  "arcane-elixir": {
    name: "Ma Lực Dược",
    desc: "Tăng 20% sát thương phép trong 120 giây.",
  },
  "warding-elixir": {
    name: "Hộ Thể Dược",
    desc: "Giảm 15% sát thương nhận vào trong 120 giây.",
  },
  "swiftness-elixir": {
    name: "Linh Tốc Dược",
    desc: "Tăng 15% tốc độ chạy trong 120 giây.",
  },
  "sanity-elixir": {
    name: "Tâm Trí Dược",
    desc: "Hồi ngay 50 tinh thần.",
  },
  "greater-health-potion": {
    name: "Đại Huyết Dược",
    desc: "Hồi ngay 80 máu, sau đó hồi thêm 2 máu mỗi giây trong 60 giây.",
  },
  "greater-arcane-elixir": {
    name: "Đại Ma Lực Dược",
    desc: "Tăng 35% sát thương phép trong 180 giây.",
  },
  "greater-warding-elixir": {
    name: "Đại Hộ Thể Dược",
    desc: "Giảm 25% sát thương nhận vào trong 180 giây.",
  },
  "greater-sanity-elixir": {
    name: "Đại Tâm Trí Dược",
    desc: "Hồi ngay 100 tinh thần, sau đó hồi thêm 2 tinh thần mỗi giây trong 20 giây.",
  },

  /* ===== Tổng hợp ===== */
  "mana-stone": {
    name: "Ma thạch",
    desc: "Nguyên liệu ma thuật dùng để chế tạo trang bị, nấu thuốc và sạc Ngọc chổi.",
    source:
      "Rơi ra khi giết miniboss, boss, quái thường vào đêm trăng máu hoặc trong hầm ngục. Và có tỉ lệ 50% rơi ra khi giết quái đội mũ phép thuật",
  },
  "dark-mana-stone": {
    name: "Hắc ma thạch",
    desc: "Nguyên liệu ma thuật quý hiếm.",
    notes: ["Đưa 1 viên cho Merlinth để hoàn thành ngay việc nấu lọ mực"],
    source:
      "Mở Vết nứt vực thẳm, đi xuống 3 đảo được liên kết với đảo đầu lâu rồi tiêu diệt quái dưới đó.",
  },
  "magic-cauldron": {
    name: "Vạc ma thuật",
    desc: "Nơi nấu các dược phẩm. Bỏ nguyên liệu đúng công thức vào vạc để nấu thuốc.",
    notes: [
      "Chỉ nấu được thuốc đã mở khóa bằng nhiệm vụ của Dược sư Merlinth",
      "Sai công thức hoặc thuốc chưa mở khóa: vạc nổ, gây -10 máu trong bán kính 4, không phá công trình",
    ],
  },
  "ink-bucket": {
    name: "Xô lấy mực",
    desc: "Gắn lên Ink Tree để hứng mực.",
    source: "Mua từ Thợ rèn ở Làng heo.",
  },
  "filled-ink-bucket": {
    name: "Xô mực",
    desc: "Xô đã được lấy đầy mực từ Ink Tree. Mang nó đến Merlinth để bà chế lọ mực.",
    notes: [
      "Merlinth cần 2 xô mực để nấu 1 lọ mực, mỗi lọ mất 1 phút",
      "Có thể đưa tới 10 xô mực để bà nấu liên tục, không cần đưa từng 2 xô một",
      "Đưa bà 1 Hắc ma thạch để hoàn thành việc nấu ngay lập tức",
    ],
    source: "Gắn Xô lấy mực lên Ink Tree và chờ đầy mực.",
  },
  "ink-bottle": {
    name: "Lọ mực",
    desc: "Mang tới đe rèn trong Blacksmith House để khảm ngọc trang bị.",
    source: "Mang Xô mực đến Dược sư Merlinth ở Làng heo để bà chế.",
  },
  "potion-bag": {
    name: "Túi ma pháp",
    desc: "Dùng để đựng ma thạch, hắc ma thạch, các loại dược phẩm và bình hồi mana.",
    source: "Mua từ Dược sư Merlinth ở Làng heo.",
  },
  "arcane-chest": {
    name: "Arcane Chest",
    desc: "Rương có 12 slot đồ. Mỗi người mở ra là một kho chứa đồ riêng của người đó, không ai lấy được đồ của ai. Công thức chế tạo được mở bán tại Thợ rèn.",
    notes: [
      "Có thể xây nhiều Arcane Chest, nhưng các rương thông với nhau nên mỗi người chỉ có tối đa 12 slot đồ riêng",
    ],
  },
  "arcane-chest-blueprint": {
    name: "Bản thảo Arcane Chest",
    desc: "Dùng để học công thức chế tạo Arcane Chest.",
    source: "Mua từ Thợ rèn ở Làng heo.",
  },
  "ancient-seed": {
    name: "Hạt giống cổ ngữ",
    desc: "Đem trồng sẽ mọc thành Cây cổ ngữ.",
    source: "Có tỉ lệ rơi ra khi đập hòm kho báu trục vớt được dưới biển.",
  },
  "ancient-tree": {
    name: "Cây cổ ngữ",
    desc: "Liên tục truyền mana vào cây để thu được Đá cổ ngữ.",
    source: "Trồng từ Hạt giống cổ ngữ.",
  },
  "ancient-stone": {
    name: "Đá cổ ngữ",
    desc: "Viên đá chứa sức mạnh hồi phục của cổ ngữ.",
    notes: [
      "Dùng lên Ice Box, Salt Box, Polar Bearger Bin: hồi 100% độ tươi của đồ ăn bên trong",
      "Dùng lên trang bị giáp: hồi 33% độ bền",
    ],
    source: "Thu được từ Cây cổ ngữ.",
  },
  "cursed-heart": {
    name: "Trái tim bị lời nguyền",
    desc: "Tác dụng chưa rõ.",
    source: "Đánh bại Ancient Fuelweaver.",
  },
  "cursed-mask": {
    name: "Mặt nạ bị lời nguyền",
    desc: "Tác dụng chưa rõ.",
    source: "Đánh bại Celestial Champion.",
  },
  "cursed-book": {
    name: "Sách bị lời nguyền",
    desc: "Tác dụng chưa rõ.",
    source: "Hoàn thành Sanctum Maze.",
  },
} satisfies ItemMessages;
