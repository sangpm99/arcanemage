"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Feature, FeatureQuest } from "@/data/features-view";
import type { ItemRef } from "@/data/items-view";
import ItemArt from "@/components/items/ItemArt";
import { CATEGORY_ICON } from "@/components/items/icons";
import { FeatureIcon, TONE_CLASS } from "./FeatureIcon";

type Section = Feature["sections"][number];

/* Lưới 2 cột chỉ bật từ xl: bảng nhiệm vụ cần đủ rộng để cột "Cần nộp" không bị bẻ dòng */
const SPAN: Record<NonNullable<Section["span"]>, string> = {
  tall: "xl:row-span-2",
  full: "md:col-span-full",
};

/** Ô ngăn đầu bảng, chỉ hiện trên màn rộng (mobile hiện dạng thẻ) */
const headCell =
  "text-[11px] font-semibold uppercase tracking-wider text-[#f5c46b]/80";

/** Các khối quy tắc ở cuối thẻ tính năng (khối `hero` nằm cạnh ảnh, không ở đây) */
export default function FeatureSections({ feature }: { feature: Feature }) {
  const sections = feature.sections.filter((s) => !s.hero);
  if (sections.length === 0) return null;

  return (
    <div
      className={`grid gap-3 px-2 pb-3 pt-5 sm:px-3 ${
        feature.sectionCols === 2 ? "xl:grid-cols-2" : "md:grid-cols-3"
      }`}
    >
      {sections.map((s) => (
        <SectionBox
          key={s.id}
          feature={feature}
          section={s}
          className={s.span ? SPAN[s.span] : ""}
        />
      ))}
    </div>
  );
}

/** Một khối: tiêu đề (+ nhãn), gạch đầu dòng, nội dung đặc biệt, ảnh nhỏ bên phải */
export function SectionBox({
  feature,
  section: s,
  className = "",
}: {
  feature: Feature;
  section: Section;
  className?: string;
}) {
  return (
    <section
      className={`rounded-xl border border-white/10 bg-black/25 p-4 ${className}`}
    >
      <h3 className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-bold text-[#f8cf6a]">
        <span className="flex min-w-0 items-center gap-2.5">
          <FeatureIcon
            name={s.icon}
            className={`size-6 shrink-0 drop-shadow-[0_0_6px_currentColor] ${TONE_CLASS[s.tone]}`}
          />
          <span className="min-w-0">{s.title}</span>
        </span>
        {s.badge && (
          <span className="rounded-lg border border-violet-400/40 bg-violet-500/10 px-2.5 py-0.5 text-xs font-medium text-violet-100">
            {s.badge}
          </span>
        )}
      </h3>

      {/* Có cả thẻ nội dung lẫn ảnh → mobile xếp ảnh xuống dưới cho đỡ chật */}
      <div
        className={`flex items-start gap-4 ${s.block && s.image ? "max-sm:flex-col" : ""}`}
      >
        <div className="min-w-0 flex-1 max-sm:w-full">
          {s.points.length > 0 && (
            <ul className="mt-3 grid gap-2 text-[13px] leading-relaxed text-slate-300">
              {s.points.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span aria-hidden className="text-[#f5c46b]">
                    ✦
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          )}

          {s.block === "quests" && <QuestTables quests={feature.quests} />}
          {s.block === "shop" && <Shop shop={feature.shop} />}
          {s.block === "potions" && <PotionTable potions={feature.potions} />}
          {s.block === "wares" && <Wares wares={feature.wares} />}
          {s.block === "wareInfo" && <WareInfo wares={feature.wares} />}
          {s.block === "places" && <Places places={feature.places} />}
        </div>

        {s.image && (
          <figure className="mt-3 w-24 shrink-0 sm:w-32">
            <ItemArt
              src={s.image}
              alt={s.caption ?? s.title}
              fallbackIcon="sparkle"
              className="w-full"
            />
            {s.caption && (
              <figcaption className="mt-2 rounded-md border border-[#d9a441]/40 bg-black/40 px-1.5 py-0.5 text-center text-[11px] font-semibold text-[#f8cf6a]">
                {s.caption}
              </figcaption>
            )}
          </figure>
        )}
      </div>
    </section>
  );
}

/** Thẻ món hàng: ảnh lớn, tên, giá dạng icon nguyên liệu + số lượng */
function Wares({ wares }: { wares: Feature["wares"] }) {
  const t = useTranslations("Features");
  return (
    <ul className="mt-3 grid gap-3">
      {wares.map((w) => (
        <li
          key={w.id}
          className="flex flex-wrap items-center gap-4 rounded-xl border border-[#d9a441]/25 bg-black/25 p-3"
        >
          <Link
            href={`/items#${w.id}`}
            title={t("viewItem")}
            className="group/ware flex min-w-0 flex-1 basis-40 items-center gap-3"
          >
            <ItemArt
              src={w.image}
              alt={w.name}
              fallbackIcon="general"
              className="w-20 shrink-0"
            />
            <span className="text-lg font-bold leading-snug text-[#f8cf6a] group-hover/ware:underline">
              {w.name}
            </span>
          </Link>

          <ul
            aria-label={t("price")}
            className="flex flex-wrap items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2"
          >
            {w.cost.map((c) => {
              const body = (
                <>
                  <span className="relative block">
                    <ItemArt
                      src={c.image}
                      alt={c.name}
                      fallbackIcon="sparkle"
                      className="w-11"
                    />
                    <span className="absolute -bottom-1.5 -right-1.5 z-10 rounded-md border border-[#d9a441]/70 bg-[#160e2a] px-1.5 text-[11px] font-bold leading-5 text-amber-100 shadow">
                      ×{c.qty}
                    </span>
                  </span>
                  <span className="mt-1.5 w-16 text-center text-[11px] leading-tight text-slate-300">
                    {c.name}
                  </span>
                </>
              );
              return (
                <li key={c.id}>
                  {/* Vật phẩm trong wiki (có category) → bấm vào được */}
                  {c.category ? (
                    <Link
                      href={`/items#${c.id}`}
                      title={t("viewItem")}
                      className="flex flex-col items-center transition-transform hover:-translate-y-0.5"
                    >
                      {body}
                    </Link>
                  ) : (
                    <div className="flex flex-col items-center">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ul>
  );
}

/** Các địa điểm dạng ô: icon + tên */
function Places({ places }: { places: Feature["places"] }) {
  return (
    <ul className="mt-4 grid grid-cols-3 gap-2.5">
      {places.map((p) => (
        <li key={p.id} className="perk-tile group/perk">
          <FeatureIcon
            name={p.icon}
            className={`mx-auto size-9 drop-shadow-[0_0_8px_currentColor] transition-transform duration-300 group-hover/perk:-translate-y-0.5 group-hover/perk:scale-110 ${TONE_CLASS[p.tone]}`}
          />
          <span className="mt-2 block text-[13px] font-bold leading-snug text-[#f8cf6a]">
            {p.name}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Mô tả công dụng từng món hàng */
function WareInfo({ wares }: { wares: Feature["wares"] }) {
  return (
    <ul className="mt-3 grid gap-3">
      {wares.map((w) => (
        <li
          key={w.id}
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/25 p-3"
        >
          <ItemArt
            src={w.image}
            alt=""
            fallbackIcon="general"
            className="w-14 shrink-0"
          />
          <div className="min-w-0">
            <p className="font-bold text-[#f8cf6a]">{w.name}</p>
            <p className="mt-1 text-[13px] italic leading-relaxed text-slate-300">
              “{w.desc}”
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Ảnh nhỏ + tên thuốc, bấm vào mở trang Vật phẩm */
function PotionLink({
  item,
  className = "",
  children,
}: {
  item: ItemRef;
  className?: string;
  children?: React.ReactNode;
}) {
  const t = useTranslations("Features");
  return (
    <Link
      href={`/items#${item.id}`}
      title={t("viewItem")}
      className={`group/link flex min-w-0 items-center gap-2 ${className}`}
    >
      <ItemArt
        src={item.image}
        alt=""
        fallbackIcon={item.category ? CATEGORY_ICON[item.category] : "potion"}
        className="w-8 shrink-0"
      />
      <span className="min-w-0 underline-offset-2 group-hover/link:underline">
        {item.name}
      </span>
      {children}
    </Link>
  );
}

function QuestTables({ quests }: { quests: FeatureQuest[] }) {
  const t = useTranslations("Features");
  const tiers = (["minor", "major"] as const)
    .map((tier) => ({ tier, list: quests.filter((q) => q.tier === tier) }))
    .filter((g) => g.list.length > 0);

  return tiers.map(({ tier, list }) => (
    <div key={tier} className="mt-5">
      <h4 className="flex items-center gap-2 text-sm font-bold text-[#f8cf6a]">
        <span aria-hidden className="size-2 rotate-45 bg-[#f5c46b]" />
        {t(tier === "minor" ? "questMinor" : "questMajor")}
      </h4>
      {/* subgrid: cột tên + cột thuốc co theo nội dung, cột "Cần nộp" lấy phần còn lại */}
      <ul className="mt-2 overflow-hidden rounded-lg border border-[#d9a441]/25 bg-black/20 sm:grid sm:grid-cols-[auto_1fr_auto]">
        <li
          aria-hidden
          className={`hidden bg-[#d9a441]/10 px-3 py-1.5 sm:col-span-3 sm:grid sm:grid-cols-subgrid sm:gap-x-4 ${headCell}`}
        >
          <span>{t("colQuest")}</span>
          <span>{t("colNeeds")}</span>
          <span>{t("colUnlocks")}</span>
        </li>
        {list.map((q) => (
          <li
            key={q.id}
            className="grid gap-1.5 border-t border-white/5 px-3 py-2.5 text-[13px] max-sm:[&:nth-child(2)]:border-t-0 sm:col-span-3 sm:grid-cols-subgrid sm:items-center sm:gap-x-4 sm:py-2"
          >
            <span className="flex items-center gap-2 whitespace-nowrap font-bold text-[#f8cf6a]">
              <FeatureIcon
                name={q.icon}
                className={`size-5 shrink-0 ${TONE_CLASS[q.tone]}`}
              />
              {q.name}
            </span>
            <span className="leading-snug text-slate-300">
              <span className="sr-only">{t("colNeeds")}: </span>
              {q.needs.join("; ")}
            </span>
            <span className="flex items-center gap-2 text-slate-200">
              {/* Mobile: nhãn hiện ra · màn rộng: đã có đầu bảng, chỉ để trình đọc màn hình */}
              <span className="shrink-0 text-xs text-violet-200/60 sm:sr-only">
                {t("colUnlocks")}:
              </span>
              <PotionLink item={q.reward} className="text-[13px]" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  ));
}

function Shop({ shop }: { shop: Feature["shop"] }) {
  const t = useTranslations("Features");
  return (
    <ul className="mt-3 grid gap-2 pl-5 text-[13px]">
      {shop.map((s) => (
        <li key={s.item.id} className="flex flex-wrap items-center gap-x-2">
          <PotionLink item={s.item} className="font-bold text-[#f8cf6a]" />
          <span className="text-slate-300">
            {/* Thuốc tính theo bình, món khác (ví dụ túi) tính theo cái */}—{" "}
            {t(
              s.item.category === "potion" ? "pricePerBottle" : "pricePerPiece",
              {
                n: s.price,
              }
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

function PotionTable({ potions }: { potions: Feature["potions"] }) {
  const t = useTranslations("Features");
  const cols = "lg:grid-cols-[13rem_1fr_3rem_minmax(0,17rem)]";

  return (
    <ul className="mt-3 overflow-hidden rounded-lg border border-[#d9a441]/25 bg-black/20">
      <li
        aria-hidden
        className={`hidden bg-[#d9a441]/10 px-3 py-2 lg:grid lg:gap-4 ${cols} ${headCell}`}
      >
        <span>{t("colPotion")}</span>
        <span>{t("colRecipe")}</span>
        <span className="text-center">{t("colYield")}</span>
        <span>{t("colEffect")}</span>
      </li>
      {potions.map((p) => (
        <li
          key={p.id}
          className={`grid gap-1.5 border-t border-white/5 px-3 py-2.5 text-[13px] max-lg:[&:nth-child(2)]:border-t-0 lg:items-center lg:gap-4 lg:py-1.5 ${cols}`}
        >
          <PotionLink item={p} className="font-bold text-[#f8cf6a]">
            {/* Mobile: số lượng thu được nằm cạnh tên */}
            <span className="ml-auto shrink-0 rounded-md border border-[#d9a441]/50 bg-[#160e2a] px-1.5 text-[11px] font-bold leading-5 text-amber-100 lg:hidden">
              ×{p.yield}
            </span>
          </PotionLink>
          <span className="leading-snug text-slate-300">
            <span className="sr-only">{t("colRecipe")}: </span>
            {p.recipe}
          </span>
          <span className="hidden text-center font-bold text-amber-100 lg:block">
            <span className="sr-only">{t("colYield")}: </span>
            {p.yield}
          </span>
          <span className="leading-snug text-slate-400 lg:text-slate-300">
            <span className="sr-only">{t("colEffect")}: </span>
            {p.effect}
          </span>
        </li>
      ))}
    </ul>
  );
}
