import { TECHNOLOGY_POINTS, VISIT_STEPS } from '../data/clinicData';

export function TechnologySection() {
  return (
    <section
      id="technology"
      className="w-full border-t border-[#EDD7E0] bg-[#FDF6F4] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#B81D38] sm:text-sm">
            لماذا تختارين <span dir="ltr">NOOR Clinic</span>؟
          </p>
          <h2 className="text-balance mt-2 font-display text-[clamp(1.65rem,3.1vw,2.45rem)] font-bold leading-[1.25] tracking-tight text-[#340E1F]">
            تكنولوجيا حديثة وتعقيم يحميكِ في كل جلسة
          </h2>
          <p className="mt-3 text-sm leading-[1.75] text-[#6E4A59] sm:text-base">
            نركز على أدق تفاصيل الراحة والأمان: من اختيار الجهاز والإعدادات المناسبة لبشرتكِ، حتى فتح الأدوات الفردية المعقّمة أمامكِ.
          </p>
        </div>

        {/* Clean 2x2 asymmetric calm bento points */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 md:grid-cols-2 lg:gap-5">
          {TECHNOLOGY_POINTS.map((point) => (
            <article
              key={point.index}
              className="rounded-2xl border border-[#EDD7E0] bg-white p-6 transition-colors hover:border-[#D85582] sm:p-7"
            >
              <p className="font-mono-tabular text-sm font-bold text-[#D85582]">
                {point.index}
              </p>
              <h3 className="mt-2.5 font-display text-lg font-bold text-[#340E1F] sm:text-xl">
                {point.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.75] text-[#6E4A59]">
                {point.description}
              </p>
            </article>
          ))}
        </div>

        {/* Comfortable 3-step patient journey */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#E8CFD9] bg-[#570E2E] p-6 text-white sm:mt-12 sm:p-9">
          <p className="text-xs font-semibold text-[#F4A6C1] sm:text-sm">
            خطوات زيارتكِ
          </p>
          <h3 className="mt-1.5 font-display text-xl font-bold sm:text-2xl">
            تجربة سهلة ومريحة من أول رسالة
          </h3>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {VISIT_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-t border-white/15 pt-4 md:border-r md:border-t-0 md:pr-6 md:pt-0 first:md:border-r-0 first:md:pr-0"
              >
                <p className="font-mono-tabular text-sm font-bold text-[#F4A6C1]">
                  {item.step}
                </p>
                <h4 className="mt-2 font-display text-base font-bold text-white sm:text-lg">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-[1.7] text-white/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
